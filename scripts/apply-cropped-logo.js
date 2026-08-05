import fs from 'fs';
import path from 'path';

const logFile = 'C:/Users/emanu/.gemini/antigravity/brain/28c08537-0a06-48b9-afe5-1d1999db0db2/.system_generated/steps/1368/output.txt';
let raw = fs.readFileSync(logFile, 'utf8');

const firstBrace = raw.indexOf('{');
const lastBrace = raw.lastIndexOf('}');
const jsonStr = raw.substring(firstBrace, lastBrace + 1);

const data = JSON.parse(jsonStr);

const targetPath = path.resolve('public/assets/original/logo.png');
const backupPath = path.resolve('public/assets/original/logo-uncropped.png');

if (!fs.existsSync(backupPath)) {
  fs.copyFileSync(targetPath, backupPath);
  console.log('Original backup saved to logo-uncropped.png');
}

fs.writeFileSync(targetPath, Buffer.from(data.base64, 'base64'));
console.log(`Cropped logo written successfully! Size: ${data.width}x${data.height}`);
