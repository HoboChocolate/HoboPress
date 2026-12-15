#!/usr/bin/env bash
# HoboPress one-click launcher (Linux).
# Gets the newest version from GitHub, installs anything new, builds, and
# opens the app. Installed to ~/.local/bin/hobopress-launch by install.sh.
#
# Settings (optional, rarely needed):
#   HOBOPRESS_DIR     where the HoboPress folder is (default ~/HoboPress)
#   HOBOPRESS_BRANCH  which version to follow (default main)

APP_DIR="${HOBOPRESS_DIR:-$HOME/HoboPress}"
BRANCH="${HOBOPRESS_BRANCH:-main}"
LOG="${XDG_CACHE_HOME:-$HOME/.cache}/hobopress-launcher.log"
STAMP_DIR="${XDG_CACHE_HOME:-$HOME/.cache}/hobopress"
mkdir -p "$(dirname "$LOG")" "$STAMP_DIR"
: > "$LOG"

have() { command -v "$1" >/dev/null 2>&1; }
log() { echo "[$(date '+%H:%M:%S')] $*" >> "$LOG"; }

# A small "please wait" window while we work (zenity ships with Linux Mint).
PROGRESS_PID=""
progress_open() {
  if have zenity && [ -n "$DISPLAY$WAYLAND_DISPLAY" ]; then
    exec 3> >(zenity --progress --pulsate --no-cancel --auto-close \
      --title="HoboPress" --text="Starting HoboPress..." --width=380 2>/dev/null)
    PROGRESS_PID=$!
  else
    exec 3>/dev/null
  fi
}
say() { log "$*"; echo "# $*" >&3 2>/dev/null; }
progress_close() { echo "100" >&3 2>/dev/null; exec 3>&- 2>/dev/null; }

fail() {
  log "ERROR: $*"
  progress_close
  if have zenity && [ -n "$DISPLAY$WAYLAND_DISPLAY" ]; then
    zenity --error --title="HoboPress could not start" --width=420 \
      --text="$*\n\nDetails are saved in:\n$LOG" 2>/dev/null
  else
    echo "HoboPress could not start: $*" >&2
    echo "Details: $LOG" >&2
  fi
  exit 1
}

warn() {
  log "NOTE: $*"
  if have notify-send; then notify-send -i "$APP_DIR/build/icon.png" "HoboPress" "$*" 2>/dev/null; fi
}

progress_open

# --- 1. Node.js 22 (through nvm) ------------------------------------------
say "Getting Node.js ready..."
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  # shellcheck disable=SC1091
  . "$NVM_DIR/nvm.sh" >> "$LOG" 2>&1
  nvm use 22 >> "$LOG" 2>&1 || nvm use default >> "$LOG" 2>&1
fi
have node || fail "Node.js is not installed."
NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null)"
log "Using node $(node -v) at $(command -v node)"
if [ "${NODE_MAJOR:-0}" -lt 20 ]; then
  fail "HoboPress needs Node.js 20 or newer, but found $(node -v).\nOpen a Terminal and run:  nvm install 22"
fi

# --- 2. Get the latest version --------------------------------------------
[ -d "$APP_DIR/.git" ] || fail "Could not find the HoboPress folder at $APP_DIR."
cd "$APP_DIR" || fail "Could not open $APP_DIR."

say "Checking for a newer version..."
if git fetch --quiet origin "$BRANCH" >> "$LOG" 2>&1; then
  # package-lock.json gets rewritten by npm install; that is not real work.
  git checkout -- package-lock.json >> "$LOG" 2>&1
  if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
    warn "You have unsaved code changes in $APP_DIR, so HoboPress was not updated this time."
  else
    CURRENT="$(git rev-parse --abbrev-ref HEAD)"
    if [ "$CURRENT" != "$BRANCH" ]; then
      log "Switching from $CURRENT to $BRANCH"
      git checkout --quiet "$BRANCH" >> "$LOG" 2>&1 \
        || git checkout --quiet -b "$BRANCH" "origin/$BRANCH" >> "$LOG" 2>&1 \
        || warn "Could not switch to the $BRANCH version."
    fi
    BEFORE="$(git rev-parse HEAD)"
    if git merge --quiet --ff-only "origin/$BRANCH" >> "$LOG" 2>&1; then
      [ "$BEFORE" != "$(git rev-parse HEAD)" ] && say "Downloaded a new version."
    else
      warn "Could not update HoboPress automatically. Opening the version you already have."
    fi
  fi
else
  log "Offline or GitHub unreachable; using the version on this computer."
fi
VERSION="$(git rev-parse HEAD)"
log "Version $VERSION"

# --- 3. Install add-ons when they changed ---------------------------------
LOCK_SUM="$(sha1sum package.json package-lock.json 2>/dev/null | sha1sum | cut -d' ' -f1)"
if [ ! -d node_modules ] || [ ! -x node_modules/.bin/electron ] \
   || [ "$LOCK_SUM" != "$(cat "$STAMP_DIR/deps" 2>/dev/null)" ]; then
  say "Installing updates (this can take a few minutes the first time)..."
  npm install --no-audit --no-fund >> "$LOG" 2>&1 || fail "Installing the app's add-ons failed. Are you connected to the internet?"
  git checkout -- package-lock.json >> "$LOG" 2>&1
  echo "$LOCK_SUM" > "$STAMP_DIR/deps"
fi

# --- 4. Build when the code changed ---------------------------------------
if [ ! -f dist/index.html ] || [ "$VERSION" != "$(cat "$STAMP_DIR/built" 2>/dev/null)" ]; then
  say "Preparing the new version..."
  npm run build >> "$LOG" 2>&1 || fail "Building HoboPress failed."
  echo "$VERSION" > "$STAMP_DIR/built"
fi

# --- 5. Open the app -------------------------------------------------------
say "Opening HoboPress..."
progress_close
log "Launching"
exec ./node_modules/.bin/electron . >> "$LOG" 2>&1
