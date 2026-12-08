// Regole comuni agli articoli (Dritte / Tips):
// - `bozza: true` nel front matter: la pagina esiste solo come anteprima in /anteprima/<slug>/, noindex, fuori da elenchi e sitemap.
// - data nel futuro: la pagina NON viene costruita (permalink false). Conta il GIORNO della data e l'ora di uscita
//   italiana (19:00, Riccardo, 08/12/2026): la dritta esce alla stessa ora con l'ora solare e con l'ora legale.
//   Le build programmate su GitHub (06, 07, 17, 18 UTC) coprono le due stagioni.
// - altrimenti: pagina normale in <base><slug>/.
// Le pagine con un permalink scritto a mano (gli indici) non vengono toccate.
// Nota: eleventyExcludeFromCollections non si può calcolare qui (Eleventy lo legge prima), quindi elenchi, sitemap e
// filtro `traduzioni` usano `pubblicato()` per tenere fuori bozze e date future.
const ORA_USCITA = "19:00";   // ora italiana
const adessoInItalia = () => new Date().toLocaleString("sv-SE", { timeZone: "Europe/Rome" }).slice(0, 16);
// giorno della data (secca = mezzanotte UTC, oppure con ora UTC come 2026-09-24T17:00:00Z) + ora di uscita italiana
const futura = (d) => !!d && `${d.toISOString().slice(0, 10)} ${ORA_USCITA}` > adessoInItalia();
const nelFuturo = (data) => data.page && futura(data.page.date);

function pubblicato(p) {
  // `indice: true` = la pagina elenco, che eredita il tag della cartella ma non è un articolo
  return !!p.url && !p.data.indice && !p.data.bozza && !futura(p.date);
}

function datiArticoli(base, extra = {}) {
  return {
    layout: "layouts/post.njk",
    og_type: "article",
    ...extra,
    eleventyComputed: {
      permalink: (data) => {
        if (data.permalink) return data.permalink;   // permalink scritto a mano (gli indici); Eleventy passa "" quando manca
        if (data.bozza) return `/anteprima/${data.page.fileSlug}/`;
        if (nelFuturo(data)) return false;
        return `${base}${data.page.fileSlug}/`;
      },
      noindex: (data) => !!data.noindex || !!data.bozza,
      escludiDaSitemap: (data) => !!data.escludiDaSitemap || !!data.bozza,
    },
  };
}
module.exports = { datiArticoli, pubblicato };
