// 申し込みフォームのURL。決まったらここに入れると「オンライン面談に申し込む」ボタンの飛び先になる
var FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfKGMQ1d13XG0-JmoMRvqejwZngy9XaHybDoMi2TI-Z2aB3FQ/viewform';

(function () {
  // スクロールでふわっと表示
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  // 申し込みボタンの飛び先（すべてのCTAをフォームへ）
  if (FORM_URL) {
    document.querySelectorAll('a[data-cta]').forEach(function (a) {
      a.href = FORM_URL;
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  // スマホ追従ボタン：ヒーローを過ぎたら表示、入会セクションが見えている間は隠す
  var floatCta = document.getElementById('float-cta');
  var hero = document.querySelector('.hero');
  var join = document.getElementById('join');
  if (floatCta && hero && join && 'IntersectionObserver' in window) {
    var heroVisible = true, joinVisible = false;
    var update = function () { floatCta.classList.toggle('show', !heroVisible && !joinVisible); };
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; update(); }).observe(hero);
    new IntersectionObserver(function (e) { joinVisible = e[0].isIntersecting; update(); }, { threshold: 0.05 }).observe(join);
  }
})();

// 動画のサムネイルをクリックしたらYouTubeを読み込んで再生する
(function () {
  var btn = document.getElementById('yt-play');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + btn.dataset.id + '?autoplay=1';
    f.title = '無垢研鑽 紹介動画';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.allowFullscreen = true;
    var wrap = document.createElement('div');
    wrap.className = 'video-frame';
    wrap.appendChild(f);
    btn.replaceWith(wrap);
  });
})();

// スマホ用：ページの先頭に戻るボタン（少しスクロールしたら表示）
(function () {
  var btn = document.getElementById('to-top');
  if (!btn) return;
  var toggle = function () { btn.classList.toggle('show', window.scrollY > 400); };
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
