using System.Diagnostics;
using System.Net.Http;
using System.Security.Cryptography;
using System.Text.Json;

namespace Aphelion;

/// <summary>
/// Built-in one-click self-updater for APHELION.exe.
/// Checks a JSON manifest (HTTPS or local file path for testing), compares semver,
/// downloads the new executable with live progress, verifies optional SHA-256,
/// and atomically swaps & relaunches the app so users never reinstall manually.
/// </summary>
internal sealed class AphelionUpdater
{
public const string CurrentVersion = "1.4.0";
    // Official GitHub Releases latest manifest URL — users update directly from GitHub inside the app!
    public const string DefaultManifestUrl = "https://github.com/DFroax/aphelion/releases/latest/download/update-manifest.json";

    private static readonly HttpClient Http = CreateHttpClient();

    private static HttpClient CreateHttpClient()
    {
        var client = new HttpClient { Timeout = TimeSpan.FromSeconds(60) };
        client.DefaultRequestHeaders.UserAgent.ParseAdd("AphelionUpdater/1.4.0");
        return client;
    }
    private readonly Action<object> _postToWeb;
    private readonly string _configPath;

    private UpdateManifest? _pendingManifest;

    public AphelionUpdater(Action<object> postToWeb)
    {
        _postToWeb = postToWeb;
        var dir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Aphelion");
        Directory.CreateDirectory(dir);
        _configPath = Path.Combine(dir, "updater-config.json");
    }

    public string GetManifestUrl()
    {
        try
        {
            if (File.Exists(_configPath))
            {
                var doc = JsonDocument.Parse(File.ReadAllText(_configPath));
                if (doc.RootElement.TryGetProperty("manifestUrl", out var p))
                {
                    var val = p.GetString();
                    if (!string.IsNullOrWhiteSpace(val)) return val.Trim();
                }
            }
        }
        catch { }
        return DefaultManifestUrl;
    }

    public void SaveManifestUrl(string url)
    {
        try
        {
            var json = JsonSerializer.Serialize(new { manifestUrl = url.Trim() }, new JsonSerializerOptions { WriteIndented = true });
            File.WriteAllText(_configPath, json);
            _postToWeb(new { type = "update_config", currentVersion = CurrentVersion, manifestUrl = url.Trim(), message = "Update feed URL saved." });
        }
        catch (Exception ex)
        {
            _postToWeb(new { type = "update_error", message = $"Could not save feed URL: {ex.Message}" });
        }
    }

    public void SendInitialState()
    {
        _postToWeb(new
        {
            type = "update_config",
            currentVersion = CurrentVersion,
            manifestUrl = GetManifestUrl()
        });
    }

    public async Task CheckForUpdatesAsync(string? overrideUrl = null)
    {
        var url = string.IsNullOrWhiteSpace(overrideUrl) ? GetManifestUrl() : overrideUrl.Trim();
        _postToWeb(new { type = "update_checking", currentVersion = CurrentVersion, manifestUrl = url });

        if (string.IsNullOrWhiteSpace(url))
        {
            _postToWeb(new
            {
                type = "update_status",
                status = "unconfigured",
                currentVersion = CurrentVersion,
                message = "Paste a GitHub update-manifest.json URL below to check for updates."
            });
            return;
        }

        try
        {
            string json;
            if (url.StartsWith("http://", StringComparison.OrdinalIgnoreCase) ||
                url.StartsWith("https://", StringComparison.OrdinalIgnoreCase))
            {
                json = await Http.GetStringAsync(url);
            }
            else if (File.Exists(url))
            {
                json = await File.ReadAllTextAsync(url);
            }
            else
            {
                throw new FileNotFoundException($"Update manifest not found: {url}");
            }

            json = json.TrimStart('\uFEFF').Trim();
            var manifest = JsonSerializer.Deserialize<UpdateManifest>(json, new JsonSerializerOptions { PropertyNameCaseInsensitive = true })
                ?? throw new InvalidDataException("Invalid update manifest JSON.");

            if (!Version.TryParse(NormalizeVer(manifest.Version), out var remoteVer))
                throw new InvalidDataException($"Invalid version string: {manifest.Version}");

            var curVer = Version.Parse(NormalizeVer(CurrentVersion));
            if (remoteVer > curVer && !string.IsNullOrWhiteSpace(manifest.ExeUrl))
            {
                _pendingManifest = manifest;
                _postToWeb(new
                {
                    type = "update_available",
                    currentVersion = CurrentVersion,
                    latestVersion = manifest.Version,
                    notes = manifest.Notes ?? "New features, animations, and fixes.",
                    sizeMb = manifest.SizeMb ?? "",
                    exeUrl = manifest.ExeUrl
                });
            }
            else
            {
                _pendingManifest = null;
                _postToWeb(new
                {
                    type = "update_status",
                    status = "current",
                    currentVersion = CurrentVersion,
                    message = $"You are already on the latest version (v{CurrentVersion})."
                });
            }
        }
        catch (Exception ex)
        {
            _postToWeb(new { type = "update_error", message = $"Update check failed: {ex.Message}" });
        }
    }

    public async Task DownloadAndInstallAsync()
    {
        if (_pendingManifest == null || string.IsNullOrWhiteSpace(_pendingManifest.ExeUrl))
        {
            _postToWeb(new { type = "update_error", message = "No update is ready yet. Check for updates first." });
            return;
        }

        try
        {
            var updateDir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Aphelion", "updates");
            Directory.CreateDirectory(updateDir);
            var stagedExe = Path.Combine(updateDir, "APHELION-update.exe");
            var src = _pendingManifest.ExeUrl.Trim();

            _postToWeb(new { type = "update_progress", percent = 2, label = "Downloading update..." });

            if (src.StartsWith("http://", StringComparison.OrdinalIgnoreCase) ||
                src.StartsWith("https://", StringComparison.OrdinalIgnoreCase))
            {
                using var resp = await Http.GetAsync(src, HttpCompletionOption.ResponseHeadersRead);
                resp.EnsureSuccessStatusCode();
                var total = resp.Content.Headers.ContentLength ?? -1L;
                await using var input = await resp.Content.ReadAsStreamAsync();
                await using var output = File.Create(stagedExe);
                var buf = new byte[65536];
                long readTotal = 0;
                int lastPct = 0;
                int read;
                while ((read = await input.ReadAsync(buf)) > 0)
                {
                    await output.WriteAsync(buf.AsMemory(0, read));
                    readTotal += read;
                    if (total > 0)
                    {
                        var pct = (int)Math.Clamp((readTotal * 100L) / total, 2, 95);
                        if (pct >= lastPct + 2)
                        {
                            lastPct = pct;
                            _postToWeb(new { type = "update_progress", percent = pct, label = $"Downloading ({pct}%)..." });
                        }
                    }
                }
            }
            else if (File.Exists(src))
            {
                File.Copy(src, stagedExe, overwrite: true);
                _postToWeb(new { type = "update_progress", percent = 90, label = "Staged local update..." });
            }
            else
            {
                throw new FileNotFoundException($"Update executable not found: {src}");
            }

            // Optional SHA-256 verification
            if (!string.IsNullOrWhiteSpace(_pendingManifest.Sha256))
            {
                _postToWeb(new { type = "update_progress", percent = 97, label = "Verifying checksum..." });
                await using var fs = File.OpenRead(stagedExe);
                var hash = Convert.ToHexString(await SHA256.HashDataAsync(fs));
                if (!string.Equals(hash, _pendingManifest.Sha256.Trim(), StringComparison.OrdinalIgnoreCase))
                {
                    File.Delete(stagedExe);
                    throw new InvalidDataException("SHA-256 checksum mismatch! Update aborted for safety.");
                }
            }

            _postToWeb(new { type = "update_progress", percent = 100, label = "Applying update & restarting..." });

            var currentExe = Environment.ProcessPath ?? Application.ExecutablePath;
            var pid = Environment.ProcessId;
            var batPath = Path.Combine(updateDir, "apply-update.cmd");

            // Self-cleaning atomic swap & relaunch script
            var script = $"""
@echo off
setlocal
:waitloop
tasklist /FI "PID eq {pid}" 2>NUL | find /I "{pid}" >NUL
if "%ERRORLEVEL%"=="0" (
  timeout /t 1 /nobreak >NUL
  goto waitloop
)
copy /Y "{stagedExe}" "{currentExe}" >NUL
del /Q "{stagedExe}" >NUL 2>&1
start "" "{currentExe}"
del /Q "%~f0" >NUL 2>&1
""";
            File.WriteAllText(batPath, script);

            Process.Start(new ProcessStartInfo
            {
                FileName = "cmd.exe",
                Arguments = $"/c \"{batPath}\"",
                CreateNoWindow = true,
                UseShellExecute = false
            });

            Application.Exit();
        }
        catch (Exception ex)
        {
            _postToWeb(new { type = "update_error", message = $"Install failed: {ex.Message}" });
        }
    }

    private static string NormalizeVer(string v)
    {
        var clean = v.Trim().TrimStart('v', 'V');
        var parts = clean.Split('.');
        if (parts.Length == 2) return clean + ".0";
        return clean;
    }

    private sealed class UpdateManifest
    {
        public string Version { get; set; } = "1.0.0";
        public string? Notes { get; set; }
        public string? ExeUrl { get; set; }
        public string? Sha256 { get; set; }
        public string? SizeMb { get; set; }
    }
}
