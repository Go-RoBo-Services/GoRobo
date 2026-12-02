import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const videosDir = path.join(rootDir, "public", "videos");

if (!fs.existsSync(videosDir)) {
  fs.mkdirSync(videosDir, { recursive: true });
}

const VIDEO_SOURCES = [
  {
    target: "drone-build.mp4",
    url: "https://upload.wikimedia.org/wikipedia/commons/5/5b/Photodrones_UAV_drone_Showreel.webm",
  },
  {
    target: "rover-build.mp4",
    url: "https://upload.wikimedia.org/wikipedia/commons/8/89/4n_robot.webm",
  },
  {
    target: "hardware-motion.mp4",
    url: "https://upload.wikimedia.org/wikipedia/commons/7/75/CGI_Robot_3D_Animation.webm",
  },
  {
    target: "slam-ugv.mp4",
    url: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Percepto_Autonomous_Drone_Landing_in_Strong_Winds.webm",
  },
  {
    target: "esd-packaging.mp4",
    url: "https://upload.wikimedia.org/wikipedia/commons/7/75/CGI_Robot_3D_Animation.webm",
  },
];

async function downloadFile(url, destPath) {
  console.log(`Downloading: ${url} -> ${path.basename(destPath)}...`);
  const res = await fetch(url, { headers: { "User-Agent": "GoRobo/1.0 (Educational robotics catalog)" } });
  if (!res.ok) {
    throw new Error(`Failed to download ${url}: status ${res.status}`);
  }
  const arrayBuffer = await res.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  fs.writeFileSync(destPath, buffer);
  console.log(`✅ Saved ${path.basename(destPath)}: ${(buffer.length / 1024 / 1024).toFixed(2)} MB`);
}

async function main() {
  console.log("🚀 Downloading and installing robotics & hardware video transitions into public/videos/...");
  for (const item of VIDEO_SOURCES) {
    const dest = path.join(videosDir, item.target);
    try {
      await downloadFile(item.url, dest);
    } catch (err) {
      console.error(`❌ Error downloading ${item.target}:`, err.message);
    }
  }
  console.log("🎉 All video assets downloaded successfully!");
}

main().catch(console.error);

