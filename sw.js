"use strict";
/* Ține pagina de teren în telefon, ca să pornească și fără semnal.
   La orice schimbare a paginii se schimbă VERSIUNE, aici și în index.html, apoi amprenta de mai jos.
   Testul pică până e pusă amprenta nouă (o spune el) și cere aceeași VERSIUNE în cele două fișiere;
   că VERSIUNE e alta decât cea dinainte nu are cum să vadă. Telefonul ia varianta nouă la prima
   deschidere cu semnal și o folosește de la deschiderea următoare. */
const VERSIUNE = "2026-12-28.1";
/* amprenta: 915a4997971c */
const PREFIX = "verificare-teren-";
const FISIERE = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

const tine = () => caches.open(PREFIX + VERSIUNE)
  .then(c => c.addAll(FISIERE.map(f => new Request(f, {cache: "reload"}))));

self.addEventListener("install", e => e.waitUntil(tine().then(() => self.skipWaiting())));

self.addEventListener("activate", e => e.waitUntil(
  caches.keys()
    .then(chei => Promise.all(chei.filter(n => n.startsWith(PREFIX) && n !== PREFIX + VERSIUNE).map(n => caches.delete(n))))
    .then(() => self.clients.claim())));

self.addEventListener("fetch", e => {
  if(e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});

/* pagina cere refacerea când fișierele ținute au dispărut din telefon */
self.addEventListener("message", e => { if(e.data === "tine") e.waitUntil(tine()); });
