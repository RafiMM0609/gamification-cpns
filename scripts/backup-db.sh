#!/usr/bin/env bash
set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DB_FILE="$APP_DIR/data/cpns.db"
BACKUP_DIR="$APP_DIR/backups"
KEEP_DAYS=14

if [[ ! -f "$DB_FILE" ]]; then
  echo "Database not found at $DB_FILE" >&2
  exit 1
fi

mkdir -p "$BACKUP_DIR"
chmod 700 "$BACKUP_DIR"

STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
TARGET="$BACKUP_DIR/cpns-$STAMP.db"

if command -v sqlite3 >/dev/null 2>&1; then
  sqlite3 "$DB_FILE" ".backup '$TARGET'"
else
  cp "$DB_FILE" "$TARGET"
fi

chmod 600 "$TARGET"
find "$BACKUP_DIR" -type f -name 'cpns-*.db' -mtime +"$KEEP_DAYS" -delete 2>/dev/null || true
echo "Backup created: $TARGET"
