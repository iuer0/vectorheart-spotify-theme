# Vectorheart — a Spicetify theme

A [Spicetify](https://spicetify.app) theme for the Spotify desktop client with a **Y2K / HUD sci-fi** look: chrome glass ribbons and crystal shards drifting behind the interface, thin technical frames, rulers and monospace labels on a deep-blue (or paper-white) canvas. It is the same aesthetic as my personal page, [iuer0.com](https://iuer0.com).

`y2k` · `cyber-y2k` · `hud` · `spicetify-theme` · `blue`

## What it looks like

- **Animated background.** A canvas behind the content draws slow, undulating chrome ribbons, hairlines, concentric rings and angular crystal shards. Everything in the foreground (covers, titles, tracks) sits on top of it, so it never hides information. It runs at ~30 fps, pauses when the window is hidden and stops entirely if your system asks for reduced motion.
- **HUD frame.** 1 px outlines, small corner squares, a ruler along the top bar and the player, and a tiny `v1.0 // vectorheart` tag.
- **Blue "sky".** A soft blue gradient and a dotted grid replace Spotify's dynamic album colours, also on album / playlist / artist banners and on the sticky top bar when you scroll.
- **Square everything.** Square play/pause buttons, filter chips, covers and scrollbar knobs; section titles get a small blue square; Spotify's green becomes the theme blue.
- **Two schemes.** `day` (paper white, black ink) and `night` (deep blue, light ink). The ribbons adapt to the scheme.

## Screenshots

**Night** — home with the animated background (ribbons, hairlines and crystal shards behind the content):

![Night home](screenshots/home-night.png)

**Playlist (night)** — banner with the theme's blue sky instead of the cover colour, framed cover, mono label, square play button and HUD ruler:

![Playlist, night](screenshots/playlist-night.png)

**Day** — same layout in the paper-white scheme:

![Day home](screenshots/home-day.png)

**Artist page (day)** — blue section squares, square chips, mono labels and the sticky top bar:

![Artist page, day](screenshots/artist-day.png)

## Install (Linux)

1. Install Spotify (`.deb`, Flatpak or Snap) and Spicetify:
   ```bash
   curl -fsSL https://raw.githubusercontent.com/spicetify/cli/main/install.sh | sh
   ```
   Add it to your `PATH` if needed (`export PATH=$PATH:~/.spicetify` in `~/.bashrc`).

2. Run `spicetify` once to generate `~/.config/spicetify/config-xpui.ini`. If it can't find Spotify, set the paths by hand in that file:

   | install | `spotify_path` | `prefs_path` |
   |---------|----------------|--------------|
   | `.deb`  | `/usr/share/spotify` | `~/.config/spotify/prefs` |
   | Flatpak | `/var/lib/flatpak/app/com.spotify.Client/x86_64/stable/active/files/extra/share/spotify` | `~/.var/app/com.spotify.Client/config/spotify/prefs` |

   Spicetify needs write access to the Spotify folder, e.g. `sudo chmod a+wr -R /usr/share/spotify`. Use full paths (no `~`) in `config-xpui.ini`.

3. Get the theme and apply it. The theme lives in the `theme/` folder (`color.ini`, `user.css`, `theme.js`); a symlink keeps it up to date with `git pull`:
   ```bash
   git clone https://github.com/iuer0/vectorheart-spotify-theme.git ~/vectorheart-spotify-theme
   ln -s ~/vectorheart-spotify-theme/theme ~/.config/spicetify/Themes/Vectorheart
   spicetify config current_theme Vectorheart color_scheme night
   spicetify config inject_css 1 inject_theme_js 1 replace_colors 1 overwrite_assets 1
   spicetify backup apply
   ```

Switch scheme at any time:

```bash
spicetify config color_scheme day   # or: night
spicetify apply
```

## After a Spotify update

Spotify updates reset the client. Re-run:

```bash
spicetify backup apply
```

## Uninstall

```bash
spicetify config current_theme ""
spicetify apply
```

## Notes

- Unofficial modification of the Spotify client; it can break with updates. Spotify changes its class names often, so if an element doesn't pick up the style, open an issue with its class name (`spicetify enable-devtools`, then Ctrl+Shift+I).
- Fonts are loaded from Google Fonts (Inter, JetBrains Mono).
- To tone the background down, lower the opacity in `theme/theme.js` (`cv.style.opacity`).

## License

MIT — see [LICENSE](LICENSE).
