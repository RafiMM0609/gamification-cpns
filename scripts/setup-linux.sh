#!/usr/bin/env bash
set -euo pipefail

if [[ ${1:-} == --help || ${1:-} == -h ]]; then
  cat <<'EOF'
Pemakaian: [PORT=3000] bash scripts/setup-linux.sh

Jalankan dari clone repo di server Linux dengan systemd, Node.js 20+,
npm, dan akses sudo. Gunakan akun biasa yang memiliki direktori repo.
Untuk Node.js yang dikelola nvm, aktifkan versi Node sebelum menjalankan skrip.

Skrip membangun aplikasi dan mengaktifkan layanan cpns-oyen.service
saat boot. Aplikasi melayani HTTP di 127.0.0.1:3000 secara default.
Arahkan Cloudflare Tunnel atau reverse proxy ke alamat lokal tersebut.

Atur DATABASE_URL atau Google OAuth di .env.local bila diperlukan. Untuk
domain HTTPS, isi NEXT_PUBLIC_APP_URL dan COOKIE_SECURE=true. Setelah
mengubah konfigurasi, jalankan ulang skrip untuk menerapkannya. Layanan
berhenti selama build ulang dan dijalankan kembali setelah build berhasil.
EOF
  exit 0
fi

fail() {
  printf '%s\n' "$*" >&2
  exit 1
}

[[ $# -eq 0 ]] || fail 'Argumen tidak dikenal. Gunakan --help.'
[[ $(uname -s) == Linux ]] || fail 'Skrip ini memerlukan Linux.'
[[ $EUID -ne 0 ]] || fail 'Jalankan sebagai akun pemilik repo tanpa awalan sudo.'

for dependency in node npm sudo systemctl; do
  command -v "$dependency" >/dev/null || fail "Perintah $dependency belum tersedia. Lihat --help."
done
node -e 'process.exit(Number(process.versions.node.split(".")[0]) < 20 ? 1 : 0)' \
  || fail 'Gunakan Node.js 20 atau lebih baru.'

APP_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd -P)"
APP_USER="$(id -un)"
NODE_BIN="$(command -v node)"
PORT="${PORT:-3000}"
SERVICE=cpns-oyen.service
UNIT_PATH="/etc/systemd/system/$SERVICE"

[[ $PORT =~ ^[0-9]{1,5}$ ]] && (( 10#$PORT >= 1024 && 10#$PORT <= 65535 )) \
  || fail 'PORT harus berupa angka antara 1024 dan 65535.'
PORT=$((10#$PORT))

unsupported_path='["\%$[:cntrl:]]'
[[ $NODE_BIN == /* && ! $NODE_BIN =~ $unsupported_path && ! $APP_DIR =~ $unsupported_path ]] \
  || fail 'Path Node.js dan repo harus dapat digunakan di unit systemd.'
[[ $APP_USER =~ ^[a-zA-Z_][a-zA-Z0-9_-]*$ ]] || fail 'Nama akun Linux tidak didukung.'

cd -- "$APP_DIR"
[[ -w . && -f package-lock.json && -f .env.example ]] \
  || fail 'Jalankan skrip dari clone Oyen CPNS yang dapat ditulis oleh akun ini.'
systemctl show --property=Version --value >/dev/null \
  || fail 'Systemd system manager tidak tersedia.'

existing_unit=$(systemctl show --property=FragmentPath --value "$SERVICE") || existing_unit=''
if [[ -n $existing_unit ]]; then
  [[ $existing_unit == "$UNIT_PATH" ]] && \
    grep -Fxq -- "WorkingDirectory=$APP_DIR" "$UNIT_PATH" && \
    grep -Fxq -- "User=$APP_USER" "$UNIT_PATH" \
    || fail "Layanan $SERVICE sudah dipakai oleh instalasi lain."
fi

if [[ -L .env.local ]]; then
  fail '.env.local harus berupa file biasa.'
elif [[ -f .env.local ]]; then
  chmod 600 .env.local
elif [[ -e .env.local ]]; then
  fail '.env.local harus berupa file biasa.'
else
  install -m 600 .env.example .env.local
fi

unit_file=$(mktemp)
trap 'rm -f -- "$unit_file"' EXIT
cat > "$unit_file" <<EOF
[Unit]
Description=Oyen CPNS
After=network.target

[Service]
Type=exec
User=$APP_USER
WorkingDirectory=$APP_DIR
Environment=NODE_ENV=production
ExecStart="$NODE_BIN" "$APP_DIR/node_modules/next/dist/bin/next" start --hostname 127.0.0.1 --port $PORT
Restart=on-failure
RestartSec=3
UMask=0077
NoNewPrivileges=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
EOF

sudo -n true 2>/dev/null || sudo -v
if [[ -n $existing_unit ]]; then
  sudo systemctl stop "$SERVICE"
fi

if ! npm ci --include=dev || ! npm run build; then
  fail 'Build gagal. Perbaiki error di atas dan jalankan kembali skrip sebelum menyalakan layanan.'
fi

sudo install -o root -g root -m 644 "$unit_file" "$UNIT_PATH"
sudo systemctl daemon-reload
sudo systemctl enable --now "$SERVICE"

APP_URL="http://127.0.0.1:$PORT"
if ! node --input-type=module - "$APP_URL" <<'EOF'
const url = process.argv[2];
const deadline = Date.now() + 30000;
while (Date.now() < deadline) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(2000) });
    await response.body?.cancel();
    if (response.ok) process.exit(0);
  } catch {
    // Next.js may still be starting.
  }
  await new Promise(resolve => setTimeout(resolve, 1000));
}
process.exit(1);
EOF
then
  fail "Aplikasi belum merespons di $APP_URL. Cek: sudo journalctl -u $SERVICE -n 50 --no-pager"
fi
systemctl is-active --quiet "$SERVICE" || fail "Cek status: systemctl status $SERVICE"

printf 'Oyen CPNS aktif di %s\n' "$APP_URL"
printf 'Log: sudo journalctl -u %s -f\n' "$SERVICE"
