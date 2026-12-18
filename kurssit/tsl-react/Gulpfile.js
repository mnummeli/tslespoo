`use strict`;

import { rm } from "node:fs/promises";
import { Transform } from "node:stream";
import { src, dest, watch, series, parallel } from "gulp";
import { marked } from "marked";
import * as sass from "sass";
import babel from "gulp-babel";

const transformMarkdownToHtml = new Transform({
  objectMode: true,
  transform(file, encoding, callback) {
    const html = marked.parse(file.contents.toString());
    file.contents = Buffer.from(html);
    file.path = file.path.replace(/\.md$/, ".html");
    callback(null, file);
  },
});

const transformSassToCss = new Transform({
  objectMode: true,
  transform(file, encoding, callback) {
    const css = sass.compileString(file.contents.toString()).css;
    file.contents = Buffer.from(css);
    file.path = file.path.replace(/\.scss$/, ".css");
    callback(null, file);
  },
});

function clean() {
  console.log("Cleaning files ...");
  return Promise.all([
    rm("README.html", { force: true }),
    rm("dist", { recursive: true, force: true }),
  ]);
}

function readme() {
  console.log("Building README.html ...");
  return src("README.md").pipe(transformMarkdownToHtml).pipe(dest("."));
}

function assets() {
  console.log("Copying assets ...");
  return src("src/public/{w3.css,favicon.ico}").pipe(dest("dist/public"));
}

function indexpage() {
  console.log("Copying index page asset ...");
  return src("src/views/index.ejs").pipe(dest("dist/views"));
}

function scss() {
  console.log("Building app.css ...");
  return src("src/public/app.scss")
    .pipe(transformSassToCss)
    .pipe(dest("dist/public"));
}

function server() {
  console.log("Building server ...");
  return src("src/server.ts")
    .pipe(
      babel({
        presets: ["@babel/preset-typescript"],
      }),
    )
    .pipe(dest("dist"));
}

function dev() {
  watch("README.md", readme);
}

export { clean, readme, server, dev, scss };
export default series(clean, parallel(readme, server, assets, indexpage, scss));
