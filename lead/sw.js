"use strict";
/* Pagina pornește și fără semnal; emailul rămâne în Gmail până revine rețeaua. La o schimbare a paginii se schimbă numele. */
const TINUTE = "lead-1";
const FISIERE = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(TINUTE)
  .then(c => c.addAll(FISIERE.map(f => new Request(f, {cache: "reload"})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(chei => Promise.all(chei.filter(n => n.startsWith("lead-") && n !== TINUTE).map(n => caches.delete(n))))
  .then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if(e.request.method !== "GET") return;
  e.respondWith(caches.open(TINUTE).then(c => c.match(e.request, {ignoreSearch: true})).then(r => r || fetch(e.request)));
});
