// Dil seçimi: önce elle seçilen, sonra telefonun dili, yoksa İngilizce. Uygulama dosyası dile göre yüklenir.
(() => { const L = ["tr", "en", "de", "es", "fr", "pt"]; let d; try { d = localStorage.getItem("iyiyim.dil") } catch { } if (!L.includes(d)) d = (navigator.languages || [navigator.language]).map(x => x.slice(0, 2).toLowerCase()).find(x => L.includes(x)) || "en";
  document.documentElement.lang = d; const s = document.createElement("script"); s.src = d === "tr" ? "app.js" : `app-${d}.js`; document.body.append(s) })();
