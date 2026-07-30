import { createCanvas, loadImage } from "@napi-rs/canvas";
import fs from "fs";

const img = await loadImage("./pages_hi/page-7.png");
console.log("size", img.width, img.height);

const left = Math.round(img.width * 0.112);
const right = Math.round(img.width * 0.353);
const top = Math.round(img.height * 0.132);
const bottom = Math.round(img.height * 0.78);

const w = right - left;
const h = bottom - top;

const canvas = createCanvas(w, h);
const ctx = canvas.getContext("2d");
ctx.drawImage(img, left, top, w, h, 0, 0, w, h);

const buf = canvas.toBuffer("image/png");
fs.writeFileSync("./pages_hi/page-7-crop.png", buf);
console.log("cropped", w, h);
