`use strict`;

import { rm } from "node:fs/promises";
import { Transform } from "node:stream";
import { src, dest, watch } from "gulp";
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
