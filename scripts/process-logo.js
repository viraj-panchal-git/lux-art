const sharp = require("sharp");
const path = require("path");

const outDir = path.join(__dirname, "../public/images");
const src = path.join(outDir, "logo.png");

async function removeBlack(bufferOrPath) {
  const { data, info } = await sharp(bufferOrPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const threshold = 30;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i] <= threshold && data[i + 1] <= threshold && data[i + 2] <= threshold) {
      data[i + 3] = 0;
    }
  }

  return sharp(data, {
    raw: { width: info.width, height: info.height, channels: 4 },
  }).png().toBuffer();
}

async function saveVariant(name, pipeline) {
  const file = path.join(outDir, name);
  const buf = await pipeline.png().toBuffer();
  const transparent = await removeBlack(buf);
  await sharp(transparent).trim({ threshold: 12 }).png().toFile(file);
  const meta = await sharp(file).metadata();
  console.log(name, meta.width, meta.height);
}

async function run() {
  const { width, height } = await sharp(src).metadata();
  console.log("source", width, height);

  // Full transparent lockup
  await saveVariant("logo-lockup.png", sharp(src));

  // Monogram only (top portion of square)
  await saveVariant(
    "logo-mark.png",
    sharp(src).extract({
      left: Math.floor(width * 0.18),
      top: Math.floor(height * 0.08),
      width: Math.floor(width * 0.64),
      height: Math.floor(height * 0.34),
    })
  );

  // Wordmark only
  await saveVariant(
    "logo-wordmark.png",
    sharp(src).extract({
      left: Math.floor(width * 0.08),
      top: Math.floor(height * 0.42),
      width: Math.floor(width * 0.84),
      height: Math.floor(height * 0.36),
    })
  );
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
