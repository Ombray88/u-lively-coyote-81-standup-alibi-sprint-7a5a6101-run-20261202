import fs from 'node:fs';
import path from 'node:path';

const ENTRY_TEXT = "My Roomba unionized and locked me in the guest bathroom, sliding ransom notes under the door written in espresso grounds.";

async function main() {
  const outputDirectory = path.join('/output');
  const targetFilePath = path.join(outputDirectory, 'entry.txt');

  await fs.promises.mkdir(outputDirectory, { recursive: true });
  await fs.promises.writeFile(targetFilePath, ENTRY_TEXT, 'utf-8');

  console.log(`Successfully generated entry (${ENTRY_TEXT.length} chars) at ${targetFilePath}`);
}

main().catch((error) => {
  console.error('Failed to write entry:', error);
  process.exit(1);
});
