!function(e){"use strict";e(window).on("load",function(){e(".loader-inner").fadeOut(),e(".loader").delay(200).fadeOut("slow")});var a=e(".header"),i=a.offset();e(window).scroll(function(){e(this).scrollTop()>i.top+50&&a.hasClass("default")?a.fadeOut("fast",function(){e(this).removeClass("default").addClass("switched-header").fadeIn(200),e(".scroll-to-top").addClass("active")}):e(this).scrollTop()<=i.top+50&&a.hasClass("switched-header")&&a.fadeOut("fast",function(){e(this).removeClass("switched-header").addClass("default").fadeIn(100),e(".scroll-to-top").removeClass("active")})}),e("a.scroll").smoothScroll({speed:800,offset:-62}),e(".main-slider").flexslider({animation:"fade",slideshow:!0,directionNav:!1,controlNav:!0,pauseOnAction:!1,animationSpeed:700}),e(".review-slider").flexslider({animation:"slide",slideshow:!0,directionNav:!0,controlNav:!1,pauseOnAction:!1,animationSpeed:500}),e(".popup-image").magnificPopup({type:"image",fixedContentPos:!1,fixedBgPos:!1,mainClass:"mfp-no-margins mfp-with-zoom",image:{verticalFit:!0},zoom:{enabled:!0,duration:300}}),e(".popup-youtube, .popup-vimeo").magnificPopup({disableOn:700,type:"iframe",mainClass:"mfp-fade",removalDelay:160,preloader:!1,fixedContentPos:!1}),e(".background-img").each(function(){var a=e(this).children("img").attr("src");e(this).css("background-image",'url("'+a+'")').css("background-position","initial")}),e(".filter li a").on("click",function(){e(this).addClass("active"),e(this).parent().siblings().find("a").removeClass("active");var a=e(this).attr("data-filter");if(e(this).closest(".portfolio").find(".grid-item").removeClass("disable"),"all"!==a){for(var i=e(this).closest(".portfolio").find(".grid-item"),s=0;s<i.length;s++)i.eq(s).hasClass(a)||i.eq(s).addClass("disable");return!1}}),(function(){var feed=document.getElementById("instafeed");if(feed){var imgs=["/assets/img/gallery/1.jpg","/assets/img/gallery/2.jpg","/assets/img/gallery/3.jpg","/assets/img/gallery/4.jpg","/assets/img/gallery/5.jpg","/assets/img/gallery/6.jpg"];feed.innerHTML=imgs.map(function(src){return'<li><a class="hover-effect" href="gallery.html"><span class="hover-effect-container"><span class="hover-effect-icon hover-effect-icon-small"><span class="fa fa-plus hover-effect-icon-inner"></span></span></span><img class="mw-100" src="'+src+'" alt="Fahari Lounge Malindi" /></a></li>'}).join("")}})(),jarallax(document.querySelectorAll(".jarallax"),{speed:.5,disableParallax:/iPad|iPhone|iPod|Android/,disableVideo:/iPad|iPhone|iPod|Android/})}(jQuery);
(function () {
  var nav = document.getElementById('ek-mobnav-18');
  if (!nav) return;
  var pill = nav.querySelector('.ek18-pill');
  var btns = Array.prototype.slice.call(nav.querySelectorAll('.ek18-btn'));
  var currentIdx = 0;
  var lockUntil = 0;
  var ticking = false;
  var lastScrollY = Math.max(0, window.pageYOffset || document.documentElement.scrollTop || 0);
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setActive(idx) {
    if (idx < 0 || idx >= btns.length) return;
    currentIdx = idx;
    if (pill) pill.style.transform = 'translateX(' + (idx * 100) + '%)';
    for (var i = 0; i < btns.length; i++) {
      var active = i === idx;
      btns[i].classList.toggle('is-active', active);
      if (active) btns[i].setAttribute('aria-current', 'page');
      else btns[i].removeAttribute('aria-current');
    }
  }

  function setVisible(visible) {
    nav.classList.toggle('is-hidden', !visible);
    document.body.classList.toggle('mobnav-hidden', !visible);
  }

  requestAnimationFrame(function () {
    nav.classList.add('is-ready');
    setActive(0);
    setVisible(true);
  });

  btns.forEach(function (btn, idx) {
    btn.addEventListener('click', function () {
      setActive(idx);
      setVisible(true);
      lockUntil = Date.now() + 700;
      var modalSel = btn.getAttribute('data-modal');
      if (modalSel && window.jQuery && jQuery(modalSel).length && typeof jQuery(modalSel).modal === 'function') {
        jQuery(modalSel).modal('show');
        return;
      }
      var sel = btn.getAttribute('data-target');
      var behavior = reduced ? 'auto' : 'smooth';
      if (!sel || sel === 'top') {
        window.scrollTo({ top: 0, behavior: behavior });
        return;
      }
      if (sel.indexOf('index.html#') === 0 && !/(?:^|\/)(?:index\.html)?$/.test(window.location.pathname)) {
        window.location.href = sel;
        return;
      }
      var hash = sel.indexOf('#') !== -1 ? sel.slice(sel.indexOf('#')) : sel;
      var el = document.querySelector(hash);
      if (el) {
        var y = el.getBoundingClientRect().top + window.pageYOffset - 16;
        window.scrollTo({ top: Math.max(0, y), behavior: behavior });
      }
    });
  });

  function updateOnScroll() {
    ticking = false;
    var scrollPos = Math.max(0, window.pageYOffset || document.documentElement.scrollTop || 0);
    var delta = scrollPos - lastScrollY;
    var locked = Date.now() < lockUntil;

    if (scrollPos <= 48 || locked) {
      setVisible(true);
      lastScrollY = scrollPos;
    } else if (delta > 6 && scrollPos > 80) {
      setVisible(false);
      lastScrollY = scrollPos;
    } else if (delta < -6) {
      setVisible(true);
      lastScrollY = scrollPos;
    }

    if (locked) return;
    var docH = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    if (scrollPos + window.innerHeight >= docH - 80) {
      if (currentIdx !== btns.length - 1) setActive(btns.length - 1);
      return;
    }
    var probe = scrollPos + window.innerHeight * 0.35;
    var bestIdx = 0;
    for (var i = 1; i < btns.length; i++) {
      var sel = btns[i].getAttribute('data-target');
      var hash = sel && sel.indexOf('#') !== -1 ? sel.slice(sel.indexOf('#')) : null;
      var el = hash ? document.querySelector(hash) : null;
      if (el) {
        var top = el.getBoundingClientRect().top + scrollPos;
        if (probe >= top) bestIdx = i;
      }
    }
    if (bestIdx !== currentIdx) setActive(bestIdx);
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });
})();