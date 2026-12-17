# React.js-kurssi

## Yleistä

[React.js](https://react.dev/) on alunperin Facebookin, josta sittemmin tuli Meta, kehitttämä verkkosivujen kehittämiskirjasto. Se perustuu sivujen hajautttamiseen *komponenteiksi*, jotka voivat olla sisäkkäisiä ja uudelleenkäytettäviä. Komponenteissa ei tarvitse olla pelkästään HTML- elementtejä vaan niissä voi olla myös dynaamista toiminnallisuutta, kuten lomakkeiden käsittelyä, ajastettuja toimintoja tai tiedon lataamista verkosta verkkosivulle AJAX-tekniikalla.

Tämän kurssin tarkoituksena *ei ole* pelkästään käsitellä React.js:n perusteita, vaan rakentaa alusta asti sovelluspalvelin, joka pystyy näyttämään React.js:llä kehitettyjä verkkosivuja. React.js:n oma sivusto tarjoaa tähän oikoteitä, kuten valmiin palvelimen käyttämisen, mutta ne voivat olla käyttäjälle vaikeatajuisia ymmärtää koko alla olevaa logiikkaa. Alla on lista teknologioista, joita kurssin eri vaiheissa hyödynnetään:

- [Markdown](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/quickstart-for-writing-on-github): Tekstinkäsittelykieli, jota käytetään esimerkiksi tässä dokumentissa
- [Marked](https://marked.js.org/): Javascript-kielinen kääntäjä Markdownille
- [Sass](https://sass-lang.com/): CSS-tyylitiedostoista laajennettu kieli
- [Node.js](https://nodejs.org/): Javascript-kielen murre, jolla voi kirjoittaa palvelinohjelmia
- [Express.js](https://expressjs.com/): Javascript-kielinen suosittu verkkopalvelin
- [Gulp.js](https://expressjs.com/): Javascript-kielinen tehtävänhallintakirjasto
- [Rollup.js](https://rollupjs.org/): Javascript-kielinen kirjasto ohjelmakoodien koostamiseen yhteen paikkaan ja paketointiin
- [Typescript](https://www.typescriptlang.org/): Javascriptistä laajennettu kieli, joka kattaa muuttujien, rakenteiden ja funktioiden tyypit
- [JSX](https://react.dev/learn/writing-markup-with-jsx) Javascriptistä laajennetttu kieli, joka kattaa HTML-elementtejä muistuttavat *React-elementit*
- TSX: Typescriptin ja JSX:n yhdistelmä
- [Babel.js](https://babeljs.io/): Kääntäjä eri Javascript-pohjaisille korkeamman tason kielille Javascriptiksi

## Marked ja Gulp.js

Toteutetaan ensin esittelyn vuoksi ohjelma, joka kääntää tämän Markdown-kielisen dokumentin `README.md` HTML-sivuksi `README.html`. Asennetaan `marked` globaalisti:

```bash
npm i -g marked
```

Sen jälkeen suoritetaan käännös:

```bash
marked --gfm -i README.md -o README.html
```

Nyt selain voidaan osoittaa `README.html`-tiedostoon, jolloin se näkyy alkeellisena verkkosivuna. Parannellaan sen jälkeen `gulp.js`:n avulla mekanismi sellaiseksi, että sivu käännetään aina kun `README.md`:tä on muutettu. Luodaan `npm`-projekti ja asennetaan projektin kehitysriippuvuuksiksi `gulp` ja `marked`:

```bash
npm init -y
npm install --save-dev gulp marked
```

Tämän jälkeen `package.json` tulisi editoida tämän näköiseksi:

```json
{
  "name": "tsl-react",
  "version": "1.0.0",
  "description": "React-kurssi",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "type": "module",
  "author": "TSL",
  "license": "ISC",
  "devDependencies": {
    "gulp": "^5.0.1",
    "marked": "^18.4.1"
  }
}
```

Kohta `"type": "module"` on erittäin tärkeä. Se mahdollistaa ES6-tyyppisten moduulien lataamisen. Laaditaan seuraavaksi `Gulpfile.js`, jossa on kolme tehtävää: `clean`, `readme` ja `dev`:

```javascript
`use strict`;

import { rm } from "node:fs/promises";
import { Transform } from "node:stream";
import { src, dest, watch } from "gulp";
import { marked } from "marked";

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

function dev() {
  watch("README.md", readme);
}

export { clean, readme, dev };
```

Tässä on rakennettu `gulp`:in liitännäinen eli plugin, joka muuntaa annetun tiedoston Markdown-muodosta HTML:ksi.

## Typescript, Babel ja Express-palvelin

Laaditaan Typescript-kielellä Express-palvelin ja lisätään Gulpfileen tehtävä `server`, joka kääntää palvelimen lähdekoodin tiedostosta `src/server.ts` tiedostoon `dist/server.js`. Käännöksessä käytetään `babel`:ia esiasetuksella `@babel/preset-typescript`.

Asennetaan tarvittavat paketit:

```bash
npm install --save express @types/express
npm install --save-dev babel @babel/preset-typescript gulp-babel
```

Tämän jälkeen `package.json` tulisi editoida suunnilleen tällaiseksi:

```json
{
  "name": "tsl-react",
  "version": "1.0.0",
  "description": "React-kurssi",
  "main": "index.js",
  "scripts": {
    "start": "node dist/server.js",
    "dev": "gulp dev",
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "type": "module",
  "author": "TSL",
  "license": "ISC",
  "devDependencies": {
    "@babel/preset-typescript": "^8.1.5",
    "@types/express": "^5.0.6",
    "babel": "^5.8.38",
    "gulp": "^5.0.1",
    "gulp-babel": "^8.1.0",
    "marked": "^18.4.1"
  },
  "dependencies": {
    "express": "^5.3.0"
  }
}
```

Itse palvelimen koodi näyttää tältä `src/server.ts`:

```javascript
import express, { type Express, type Request, type Response } from 'express';

const app: Express = express()
const port: number = process.env.PORT ? parseInt(process.env.PORT) : 3000

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Server listening on port ${port}`)
})
```

Ja `Gulpfile.js`:ään tulee seuraavat muutokset tai lisäykset:

```javascript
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

export { clean, readme, server, dev };
```
