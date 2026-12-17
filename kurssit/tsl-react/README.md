# React.js-kurssi

## Yleistä

[React.js](https://react.dev/) on alunperin Facebookin, josta sittemmin tuli Meta, kehitttämä verkkosivujen kehittämiskirjasto. Se perustuu sivujen hajautttamiseen *komponenteiksi*, jotka voivat olla sisäkkäisiä ja uudelleenkäytettäviä. Komponenteissa ei tarvitse olla pelkästään HTML- elementtejä vaan niissä voi olla myös dynaamista toiminnallisuutta, kuten lomakkeiden käsittelyä, ajastettuja toimintoja tai tiedon lataamista verkosta verkkosivulle AJAX-tekniikalla.

Tämän kurssin tarkoituksena *ei ole* pelkästään käsitellä React.js:n perusteita, vaan rakentaa alusta asti sovelluspalvelin, joka pystyy näyttämään React.js:llä kehitettyjä verkkosivuja. React.js:n oma sivusto tarjoaa tähän oikoteitä, kuten valmiin palvelimen käyttämisen, mutta ne voivat olla käyttäjälle vaikeatajuisia ymmärtää koko alla olevaa logiikkaa. Alla on lista teknologioista, joita kurssin eri vaiheissa hyödynnetään:

- [Markdown](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/quickstart-for-writing-on-github): Tekstinkäsittelykieli, jota käytetään esimerkiksi tässä dokumentissa
- [Marked](https://marked.js.org/): Javascript-kielinen kääntäjä Markdownille
- [Node.js](https://nodejs.org/): Javascript-kielen murre, jolla voi kirjoittaa palvelinohjelmia
- [Express.js](https://expressjs.com/): Javascript-kielinen suosittu verkkopalvelin
- [Gulp.js](https://expressjs.com/): Javascript-kielinen tehtävänhallintakirjasto
- [Rollup.js](https://rollupjs.org/): Javascript-kielinen kirjasto ohjelmakoodien koostamiseen yhteen paikkaan ja paketointiin
- [Typescript](https://www.typescriptlang.org/): Javascriptistä laajennettu kieli, joka kattaa muuttujien, rakenteiden ja funktioiden tyypit
- [JSX](https://react.dev/learn/writing-markup-with-jsx) Javascriptistä laajennetttu kieli, joka kattaa HTML-elementtejä muistuttavat *React-elementit*
- TSX: Typescriptin ja JSX:n yhdistelmä
- [Babel.js](https://babeljs.io/): Kääntäjä eri Javascript-pohjaisille korkeamman tason kielille Javascriptiksi
