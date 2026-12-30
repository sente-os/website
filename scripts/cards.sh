#!/bin/sh
# Shoots the pages of src/cards/ with headless Chrome: the share cards
# into src/assets/cards/, and the pictures set by hand on GitHub, Ko-fi, X,
# Mastodon and Reddit into src/assets/profiles/.
set -eu
cd "$(dirname "$0")/.."
chrome=${CHROME:-"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}
port=4329
out=$(mktemp -d)
CARDS=1 npx astro build --outDir "$out" > /dev/null
python3 -m http.server "$port" --directory "$out" > /dev/null 2>&1 &
server=$!
trap 'kill $server; wait $server 2> /dev/null || true; rm -rf "$out"' EXIT
until curl -sf "http://localhost:$port/" > /dev/null; do sleep 0.3; done

shoot() { # folder name width height [pixels a point]
	"$chrome" --headless=new --hide-scrollbars --force-device-scale-factor="${5:-1}" \
		--window-size="$3,$4" --virtual-time-budget=4000 \
		--screenshot="$PWD/src/assets/$1/$2.png" "http://localhost:$port/cards/$2/" 2> /dev/null
	echo "src/assets/$1/$2.png"
}
shoot profiles avatar 500 500
shoot profiles banner 1200 630 2
shoot profiles kofi 1200 400 2
shoot profiles header 1200 400 1.25 # 1500 by 500, as X and Mastodon keep it
shoot profiles reddit 2144 256 1.5 # 3216 by 384, three times what Reddit shows
for name in sente $(node -p 'require("./src/content/apps.ts").apps.map((a) => a.id).join(" ")'); do
	shoot cards "$name" 1280 640 2
done
# As JPEG: at two pixels a point a PNG is too heavy for some chats to show.
node -e '
const sharp = require("sharp"), { rmSync } = require("node:fs");
Promise.all(process.argv.slice(1).map(async (png) => {
	await sharp(png).jpeg({ quality: 85, chromaSubsampling: "4:4:4", mozjpeg: true }).toFile(png.replace(/png$/, "jpg"));
	rmSync(png);
}));' src/assets/cards/*.png
