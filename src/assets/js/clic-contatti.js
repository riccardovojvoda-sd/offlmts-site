// Clic sui contatti (24/12/2026, bilancio marketing con Riccardo): evento "contatto" in Analytics quando qualcuno
// preme un tasto mail o WhatsApp. Il messaggio non cambia: Riccardo non vuole frasi preimpostate. Da dove arriva
// la visita (Google, ChatGPT, Instagram) lo sa già Analytics (sessionSource); i totali per settimana finiscono
// nella pagina "📈 Traffico" del foglio Articoli (tool-personali/articoli-settimanali/traffico.py).
// Parte solo se il visitatore ha accettato i cookie (window.__gaCaricato, impostato da parti/analytics.njk).
(function () {
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || !window.__gaCaricato || !window.gtag) return;
    var h = a.getAttribute("href"), metodo = "";
    if (h.indexOf("mailto:") === 0) metodo = "mail";
    else if (h.indexOf("https://wa.me/") === 0) metodo = "whatsapp";
    else if (h.indexOf("https://t.me/") === 0) metodo = "telegram";
    else if (h.indexOf("tel:") === 0) metodo = "telefono";
    if (metodo) window.gtag("event", "contatto", { metodo: metodo, pagina: location.pathname });
  });
})();
