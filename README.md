# Vectorheart — a Spicetify theme

A [Spicetify](https://spicetify.app) theme for the Spotify desktop client, based on the aesthetic Y2K Vectorheart.

Two colour schemes:

| scheme  | look |
|---------|------|
| `day`   | paper-white background with a dotted grid, black ink, blue accent |
| `night` | deep-blue background, light ink, the same blue accent |

> **Status:** early version. Screenshots coming soon. Spotify changes its markup often, so some elements may need tweaking.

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

3. Copy the theme and apply it:
   ```bash
   git clone https://github.com/iuer0/spicetify-iuer0.git
   cp -r spicetify-iuer0/Iuer0 ~/.config/spicetify/Themes/
   spicetify config current_theme Iuer0 color_scheme day
   spicetify config inject_css 1 replace_colors 1 overwrite_assets 1
   spicetify backup apply
   ```

Switch scheme at any time:

```bash
spicetify config color_scheme night   # or: day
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

- This is an unofficial modification of the Spotify client; it can break with updates.
- Fonts are loaded from Google Fonts (Inter, JetBrains Mono).

## License

MIT — see [LICENSE](LICENSE).
