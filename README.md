# Aphelion — Atlas of Space

An editorial, offline-ready Windows desktop atlas of space science built with **.NET 10 WinForms + WebView2** and zero bloat. All simulations, 3D planets, constellations, schematics, sound effects, and fonts run locally inside a single ~1.9 MB `APHELION.exe` executable.

## Download

Grab the latest standalone **`APHELION.exe`** from the [**Releases page**](https://github.com/DFroax/aphelion/releases/latest).

- Requires Windows 10/11 with **Edge WebView2** (built in) and **.NET 10 Desktop Runtime**.
- Optional one-time install: place `Install-Aphelion.ps1` beside `APHELION.exe` and run it to install into `%LocalAppData%\Programs\Aphelion\` with Desktop & Start Menu shortcuts.
- **One-Click GitHub Updates:** Future versions update right inside the app — click **`v1.3`** in the top bar → **Check for updates** → **Install update & restart**. It downloads the new `APHELION.exe` from GitHub Releases, verifies its SHA-256 checksum, swaps it in place, and relaunches automatically without losing your bookmarks.

## Highlights

- **6,500-Particle Interactive Hero Sculpture** — move your cursor through depth-sorted dust particles forming an **Accretion Disk**, **Solar System**, **Cosmic Web**, **White Hole**, **Magnetar**, or **Big Dipper**.
- **67 Curated Space Dossiers + Live Visual Plates** — organized across *Solar System*, *Planet Makeup*, *Black Holes*, *White Holes*, *Constellations*, *Whole Universe*, and *Stars & Time*. Every dossier opens with a live animated visual canvas tailored to the topic.
- **3D Exploded Planet Interiors** — Earth, Jupiter, Saturn (with Cassini rings), Neptune (with falling diamond rain), Mars, and The Sun split into rotating textured hemispheres revealing glowing cutaway shells.
- **3D Saturn & All 293 Confirmed Moons** — interactive 3D orbit swarm, Cassini Division & cast ring shadow, live rotating 3D close-ups for every moon (Titan, Enceladus geysers, Iapetus two-tone, Mimas crater, Hyperion sponge, Pan/Atlas saucers, and all Inuit, Gallic, and Norse irregulars), plus search, filters, and sorting.
- **Constellation Observatory** — Big Dipper (with Polaris sightline), Orion (with M42 Nebula), Cassiopeia, Scorpius, Cygnus, Crux, Lyra, and Leo with **3D light-year depth rotation** and **±100,000-year proper motion drift**.
- **Blueprint Reveal Optical Lens** — X-ray CAD schematics for Event Horizons, Saturn's ring plane, Penrose spacetime bridges, and Magnetars.
- **Black Hole Horizon Scale Comparator** — logarithmic zoom from **The Sun** up to **Phoenix A**.
- **Gravity Mode Physics Sandbox** — drop fact cards into a 2D physics simulation with Zero-G drift and an orbital black hole cursor well.
- **Procedural Web Audio SFX & Ambient Drone** — zero external audio files.

## Version History

| Version | Highlights |
| --- | --- |
| `v1.3.0` | Complete catalog of all **293 confirmed Saturn moons** (3D swarm, search, filter, sort) + **GitHub one-click auto-updater** |
| `v1.2.0` | 3D Saturn & 16 clickable moons, 12 new dossiers (67 total), live animated visual plates, built-in self-updater |
| `v1.1.0` | Constellation Observatory (3D depth, ±100k yr drift, Polaris ray), Big Dipper sculpture, shooting meteors (55 dossiers) |
| `v1.0.2` | Boosted procedural SFX & ambient drone volume levels |
| `v1.0.1` | Upgraded 3D split-hemisphere planets, Cassini rings, and full procedural Web Audio Foley engine |
| `v1.0.0` | Initial release: 49 dossiers, 6,500-particle sculpture, Exploded View, Blueprint Reveal, Black Hole Comparator, Gravity Mode |

## Building from Source

```powershell
dotnet publish Aphelion.csproj -c Release -r win-x64 --self-contained false -p:PublishSingleFile=true -p:DebugType=none -p:DebugSymbols=false -o dist
```
