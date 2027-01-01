// Google Play adresi belli olunca yalnız bu satırı doldur:
// const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=...";
const PLAY_STORE_URL = "";

// Alt bölümdeki "İletişim" bağlantısının e-posta adresi. Boşsa bağlantı gizlilik sayfasını açar, adres orada yazar.
const ILETISIM_EPOSTA = "";

// Adres boşken sayfada "Google Play'de çok yakında" yazar. Dolunca yazılar çalışan bağlantıya döner.
if (/^https:\/\/play\.google\.com\/store\/apps\/details\?id=[\w.]+/.test(PLAY_STORE_URL)) {
  document.querySelectorAll("[data-play]").forEach((yazi) => {
    const bag = document.createElement("a");
    bag.href = PLAY_STORE_URL;
    bag.className = yazi.className;
    bag.textContent = yazi.dataset.play;
    yazi.replaceWith(bag);
  });
}

if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ILETISIM_EPOSTA)) {
  document.querySelectorAll("[data-iletisim]").forEach((bag) => {
    bag.href = "mailto:" + ILETISIM_EPOSTA;
  });
}
