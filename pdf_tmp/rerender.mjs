import { pdf } from "pdf-to-img";
import fs from "fs";
import path from "path";

const outDir = "./pages_hi";
fs.mkdirSync(outDir, { recursive: true });

const pdfPath = "../Phase 2- DDGRAB .pdf";
const targetPages = new Set([7]);

const doc = await pdf(pdfPath, { scale: 5.0 });
let pageNum = 0;
for await (const image of doc) {
  pageNum++;
  if (targetPages.has(pageNum)) {
    const outPath = path.join(outDir, `page-${pageNum}.png`);
    fs.writeFileSync(outPath, image);
    console.log("Saved", outPath);
  }
  if (pageNum > Math.max(...targetPages)) break;
}
console.log("Done");
