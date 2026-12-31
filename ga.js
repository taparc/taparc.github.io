/* TapArc のアクセス解析（Google アナリティクス）
   番号を書く場所は、サイト全体でここ1か所だけ。届いたら G-XXXXXXXXXX を書きかえる。
   番号が入るまでは何もしない。taparcgames.com 以外（手元での確認など）でも数えない。 */
(function () {
  'use strict';
  var ID = 'G-2YMQPFZK2V';

  if (!/^G-[A-Z0-9]{8,12}$/.test(ID) || ID === 'G-XXXXXXXXXX') return;
  if (!/^(www\.)?taparcgames\.com$/.test(location.hostname)) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  /* ヨーロッパなど、事前の同意が必要な地域では Cookie を保存しない */
  gtag('consent', 'default', { analytics_storage: 'denied', region: ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH'] });
  gtag('js', new Date());
  /* 広告のための利用はしない */
  gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.appendChild(s);

  /* ゲームの「開始・結果・もう一度」と「ほかのゲーム」を、作品ごとの名前で数える（例 start_retsu） */
  var game = (location.pathname.match(/^\/(\w+)\//) || [])[1];
  if (!game) return;
  ['start', 'result', 'retry'].forEach(function (k) {
    document.addEventListener('manner-game:' + k, function (e) {
      var d = e.detail || {}, end = d.ending || d.reach || d.place, p = { game: game };
      if (k === 'result' && end !== undefined) p.ending = String(end);
      gtag('event', k + '_' + game, p);
    });
  });
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a[href="../#games"]')) gtag('event', 'others_' + game, { game: game }); }, true);
})();
