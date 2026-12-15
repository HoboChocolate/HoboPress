#!/usr/bin/env bash
# Adds a HoboPress icon to the menu and the desktop.
# Run once from the HoboPress folder:  bash launcher/install.sh
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
APP_DIR="$(cd "$HERE/.." && pwd)"
BIN="$HOME/.local/bin/hobopress-launch"
ICON_DIR="$HOME/.local/share/icons/hicolor/512x512/apps"
APPS="$HOME/.local/share/applications"

mkdir -p "$(dirname "$BIN")" "$ICON_DIR" "$APPS"

# The launcher lives outside the HoboPress folder, so updates can't break it.
sed "s#^APP_DIR=.*#APP_DIR=\"\${HOBOPRESS_DIR:-$APP_DIR}\"#" "$HERE/hobopress-launch.sh" > "$BIN"
chmod +x "$BIN"
cp "$APP_DIR/build/icon.png" "$ICON_DIR/hobopress.png"

cat > "$APPS/hobopress.desktop" <<DESKTOP
[Desktop Entry]
Type=Application
Name=HoboPress
GenericName=Card and Newsletter Maker
Comment=Make holiday cards and family newsletters
Exec=$BIN
Icon=$ICON_DIR/hobopress.png
Terminal=false
Categories=Office;Graphics;
StartupWMClass=HoboPress
DESKTOP
chmod +x "$APPS/hobopress.desktop"

DESKTOP_DIR="$(xdg-user-dir DESKTOP 2>/dev/null || echo "$HOME/Desktop")"
if [ -d "$DESKTOP_DIR" ]; then
  cp "$APPS/hobopress.desktop" "$DESKTOP_DIR/HoboPress.desktop"
  chmod +x "$DESKTOP_DIR/HoboPress.desktop"
  # Tell the desktop the icon is safe to double-click.
  gio set "$DESKTOP_DIR/HoboPress.desktop" metadata::trusted true 2>/dev/null || true
fi
update-desktop-database "$APPS" 2>/dev/null || true

echo "Done. Look for HoboPress on your desktop and in the menu (Office)."
