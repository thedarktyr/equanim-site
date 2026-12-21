// Кнопки «Google Play» на всех страницах.
// Пока приложение не опубликовано, PLAY_LIVE = false и кнопки показывают «Coming soon to Google Play».
// В день публикации: поставить PLAY_LIVE = true — все кнопки станут ссылками на страницу в Google Play
// с меткой utm (видно в Play Console → Статистика → Источники трафика), отдельной для каждого места на сайте.
const PLAY_LIVE = false;
const PLAY_APP_ID = "com.equanim.app";

function playUrl(campaign) {
  // Google Play принимает utm-метки внутри параметра referrer (поэтому они закодированы).
  const referrer = "utm_source=equanim.io&utm_medium=website&utm_campaign=" + campaign;
  return "https://play.google.com/store/apps/details?id=" + PLAY_APP_ID +
    "&referrer=" + encodeURIComponent(referrer);
}

if (PLAY_LIVE) {
  document.querySelectorAll("[data-play]").forEach((el) => {
    const link = document.createElement("a");
    link.className = el.className.replace(/\bsoon\b/, "").trim();
    link.href = playUrl(el.dataset.play || "site");
    link.textContent = el.dataset.liveText || "Get it on Google Play";
    el.replaceWith(link);
  });
  document.querySelectorAll("[data-soon-only]").forEach((el) => el.remove());
}
