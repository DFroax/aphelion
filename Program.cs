using System.Drawing;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Text.Json;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace Aphelion;

internal static class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();
        Application.Run(new MainForm());
    }
}

internal sealed class MainForm : Form
{
    private readonly WebView2 _webView;
    private readonly string _wwwDir;
    private readonly AphelionUpdater _updater;

    [DllImport("dwmapi.dll")]
    private static extern int DwmSetWindowAttribute(IntPtr hwnd, int attr, ref int attrValue, int attrSize);

    private const int DWMWA_USE_IMMERSIVE_DARK_MODE = 20;
    private const int DWMWA_CAPTION_COLOR = 35;
    private const int DWMWA_TEXT_COLOR = 36;

    public MainForm()
    {
        Text = "Aphelion — Atlas of Space";
        StartPosition = FormStartPosition.CenterScreen;
        Size = new Size(1400, 880);
        MinimumSize = new Size(1024, 680);
        BackColor = Color.FromArgb(7, 7, 8);
        ForeColor = Color.FromArgb(241, 237, 228);

        try
        {
            Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        }
        catch { }

        _wwwDir = ExtractEmbeddedAssets();
        _updater = new AphelionUpdater(PostJsonToWeb);

        _webView = new WebView2
        {
            Dock = DockStyle.Fill,
            DefaultBackgroundColor = Color.FromArgb(7, 7, 8),
            BackColor = Color.FromArgb(7, 7, 8)
        };
        Controls.Add(_webView);

        Load += async (_, _) => await InitWebViewAsync();
    }

    protected override void OnHandleCreated(EventArgs e)
    {
        base.OnHandleCreated(e);
        ApplyDarkTitleBar();
    }

    private void ApplyDarkTitleBar()
    {
        try
        {
            int useDark = 1;
            DwmSetWindowAttribute(Handle, DWMWA_USE_IMMERSIVE_DARK_MODE, ref useDark, sizeof(int));
            int captionColor = ColorTranslator.ToWin32(Color.FromArgb(7, 7, 8));
            DwmSetWindowAttribute(Handle, DWMWA_CAPTION_COLOR, ref captionColor, sizeof(int));
            int textColor = ColorTranslator.ToWin32(Color.FromArgb(241, 237, 228));
            DwmSetWindowAttribute(Handle, DWMWA_TEXT_COLOR, ref textColor, sizeof(int));
        }
        catch { }
    }

    private static string ExtractEmbeddedAssets()
    {
        var baseDir = Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "Aphelion",
            "www-v8"
        );
        Directory.CreateDirectory(baseDir);

        var asm = Assembly.GetExecutingAssembly();
        foreach (var name in asm.GetManifestResourceNames())
        {
            if (!name.StartsWith("www/", StringComparison.OrdinalIgnoreCase)) continue;
            var rel = name.Substring(4).Replace('\\', Path.DirectorySeparatorChar).Replace('/', Path.DirectorySeparatorChar);
            var outPath = Path.Combine(baseDir, rel);
            var parent = Path.GetDirectoryName(outPath);
            if (!string.IsNullOrEmpty(parent)) Directory.CreateDirectory(parent);

            using var stream = asm.GetManifestResourceStream(name);
            if (stream == null) continue;
            using var fs = File.Create(outPath);
            stream.CopyTo(fs);
        }

        return baseDir;
    }

    private async Task InitWebViewAsync()
    {
        try
        {
            var userDataDir = Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "Aphelion",
                "WebView2Data"
            );
            var env = await CoreWebView2Environment.CreateAsync(null, userDataDir);
            await _webView.EnsureCoreWebView2Async(env);

            var core = _webView.CoreWebView2;
            core.Settings.AreDefaultContextMenusEnabled = false;
            core.Settings.IsStatusBarEnabled = false;
            core.Settings.IsZoomControlEnabled = false;
            core.Settings.AreBrowserAcceleratorKeysEnabled = true;

            core.SetVirtualHostNameToFolderMapping(
                "aphelion.local",
                _wwwDir,
                CoreWebView2HostResourceAccessKind.Allow
            );

            core.WebMessageReceived += OnWebMessageReceived;
            core.Navigate("https://aphelion.local/index.html");
        }
        catch (Exception ex)
        {
            MessageBox.Show(
                $"Failed to initialize WebView2 runtime.\n\n{ex.Message}",
                "Aphelion — Startup Error",
                MessageBoxButtons.OK,
                MessageBoxIcon.Error
            );
        }
    }

    private void PostJsonToWeb(object payload)
    {
        try
        {
            var json = JsonSerializer.Serialize(payload);
            if (InvokeRequired)
            {
                BeginInvoke(() => _webView.CoreWebView2?.PostWebMessageAsJson(json));
            }
            else
            {
                _webView.CoreWebView2?.PostWebMessageAsJson(json);
            }
        }
        catch { }
    }

    private async void OnWebMessageReceived(object? sender, CoreWebView2WebMessageReceivedEventArgs e)
    {
        try
        {
            using var doc = JsonDocument.Parse(e.WebMessageAsJson);
            var root = doc.RootElement;
            if (!root.TryGetProperty("action", out var actionEl)) return;
            var action = actionEl.GetString();

            switch (action)
            {
                case "get_update_config":
                    _updater.SendInitialState();
                    break;
                case "save_update_url":
                    if (root.TryGetProperty("url", out var urlEl))
                        _updater.SaveManifestUrl(urlEl.GetString() ?? "");
                    break;
                case "check_update":
                    var overrideUrl = root.TryGetProperty("url", out var ovEl) ? ovEl.GetString() : null;
                    await _updater.CheckForUpdatesAsync(overrideUrl);
                    break;
                case "install_update":
                    await _updater.DownloadAndInstallAsync();
                    break;
            }
        }
        catch (Exception ex)
        {
            PostJsonToWeb(new { type = "update_error", message = ex.Message });
        }
    }
}
