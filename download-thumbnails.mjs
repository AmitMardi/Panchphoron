import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to menu data
const menuFilePath = path.join(__dirname, 'src', 'data', 'menu.ts');
const imageDir = path.join(__dirname, 'public', 'images', 'menu');

// Create directory if it doesn't exist
if (!fs.existsSync(imageDir)) {
  fs.mkdirSync(imageDir, { recursive: true });
}

// Read menu data
let menuContent = fs.readFileSync(menuFilePath, 'utf8');

// Simple regex to find item IDs and names
const itemRegex = /\{\s*id:\s*"([^"]+)",\s*name:\s*"([^"]+)"/g;
let match;
let count = 1;

async function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      // Follow redirects if any
      if (response.statusCode === 301 || response.statusCode === 302 || response.statusCode === 307 || response.statusCode === 308) {
        let redirectUrl = response.headers.location;
        if (redirectUrl.startsWith('/')) {
          redirectUrl = new URL(redirectUrl, 'https://loremflickr.com').toString();
        }
        https.get(redirectUrl, (redirectResponse) => {
          redirectResponse.pipe(file);
          file.on('finish', () => {
            file.close(resolve);
          });
        }).on('error', (err) => {
          fs.unlink(dest, () => {});
          reject(err);
        });
        return;
      }

      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function processItems() {
  const itemsToUpdate = [];

  while ((match = itemRegex.exec(menuContent)) !== null) {
    const id = match[1];
    const name = match[2];
    
    // Create a safe filename
    const filename = `${id}.jpg`;
    const destPath = path.join(imageDir, filename);
    const imageUrl = `/images/menu/${filename}`;

    // Keywords for placeholder service
    const keywords = name.toLowerCase().includes('chicken') ? 'chicken' 
                   : name.toLowerCase().includes('mutton') ? 'meat'
                   : name.toLowerCase().includes('fish') ? 'fish'
                   : name.toLowerCase().includes('paneer') ? 'paneer'
                   : name.toLowerCase().includes('thali') ? 'thali,indian'
                   : name.toLowerCase().includes('drink') || name.toLowerCase().includes('coffee') ? 'drink'
                   : 'indian,food';

    // Using placehold.co to avoid excessive external dependencies or rate limits, 
    // or loremflickr with a lock to get deterministic images
    const downloadUrl = `https://loremflickr.com/200/200/${keywords}?lock=${count}`;
    
    console.log(`Downloading thumbnail for ${name}...`);
    try {
      await downloadImage(downloadUrl, destPath);
      itemsToUpdate.push({ id, imageUrl });
    } catch (err) {
      console.error(`Failed to download for ${name}:`, err.message);
    }
    
    count++;
    
    // Add small delay to avoid hammering the service
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  // Update menu content
  console.log('Updating menu.ts...');
  for (const item of itemsToUpdate) {
    // Regex to insert image property right after name property
    const replaceRegex = new RegExp(`(\\{\\s*id:\\s*"${item.id}",\\s*name:\\s*"[^"]+")`, 'g');
    menuContent = menuContent.replace(replaceRegex, `$1, image: "${item.imageUrl}"`);
  }

  fs.writeFileSync(menuFilePath, menuContent);
  console.log('Done!');
}

processItems();
