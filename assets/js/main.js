/* 李彤邢 · 个人主页交互脚本 */
(function () {
  'use strict';

  /* 顶部滚动进度 */
  var progress = document.getElementById('progress');
  var toTop = document.getElementById('toTop');
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    if (progress) progress.style.width = pct + '%';
    if (toTop) toTop.classList.toggle('show', h.scrollTop > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* 移动端菜单 */
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.querySelector('.nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  /* Tab 切换（可跨组：data-tab-group） */
  document.querySelectorAll('.tab-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.getAttribute('data-tab-group') || 'default';
      var target = btn.getAttribute('data-tab');
      document.querySelectorAll('.tab-btn[data-tab-group="' + group + '"]').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      document.querySelectorAll('.tab-panel[data-tab-group="' + group + '"]').forEach(function (p) {
        p.classList.toggle('active', p.getAttribute('data-tab') === target);
      });
    });
  });

  /* 图片灯箱 */
  var lightbox = document.getElementById('lightbox');
  if (lightbox) {
    var lbImg = lightbox.querySelector('img');
    document.querySelectorAll('.gallery figure img').forEach(function (img) {
      img.addEventListener('click', function () {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lightbox.classList.add('show');
      });
    });
    lightbox.addEventListener('click', function () {
      lightbox.classList.remove('show');
      lbImg.src = '';
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') lightbox.classList.remove('show');
    });
  }

  /* 进入视口动效 */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* 条形图动画 */
  var bars = document.querySelectorAll('.bar-fill');
  if ('IntersectionObserver' in window) {
    var bio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.style.width = en.target.getAttribute('data-w') || en.target.style.width;
          bio.unobserve(en.target);
        }
      });
    }, { threshold: 0.3 });
    bars.forEach(function (b) {
      var w = b.style.width;
      b.style.width = '0';
      b.setAttribute('data-w', w);
      bio.observe(b);
    });
  }
})();
