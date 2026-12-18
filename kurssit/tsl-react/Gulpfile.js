`use strict`;

import { rm } from "node:fs/promises";
import { Transform } from "node:stream";
import { src, dest, watch, series, parallel } from "gulp";
import { marked } from "marked";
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

function clean() {
  console.log("Cleaning files ...");
  return rm("README.html", { force: true });
}

function readme() {
  console.log("Building README.html ...");
  return src("README.md").pipe(transformMarkdownToHtml).pipe(dest("."));
}

function assets() {
  console.log("Copying assets ...");
  return src("src/public/{w3.css,favicon.ico}").pipe(dest("dist/public"));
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

export { clean, readme, server, dev };
export default series(clean, parallel(readme, server, assets));
