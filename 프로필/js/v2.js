/* 시안2 인터랙션 — jQuery + GSAP(ScrollTrigger) */
$(function () {
  gsap.registerPlugin(ScrollTrigger);

  var mm = gsap.matchMedia();

  mm.add({
    isDesktop: '(min-width: 1024px)',
    motionOK: '(prefers-reduced-motion: no-preference)'
  }, function (context) {
    var c = context.conditions;
    if (!c.motionOK) return;

    /* 1. 커버 등장 */
    gsap.from('.v2-cover__img', {
      autoAlpha: 0,
      scale: 1.06,
      duration: 1.4,
      ease: 'power3.out'
    });

    /* 2. 프로필 배경 구름 : 스크롤에 따라 천천히 흐름 */
    gsap.to('.v2-bg-cloud', {
      xPercent: -4,
      ease: 'none',
      scrollTrigger: {
        trigger: '.v2-profile',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });

    gsap.to('.v2-bg-pastel', {
      scale: 1.08,
      transformOrigin: '50% 50%',
      ease: 'none',
      scrollTrigger: {
        trigger: '.v2-profile',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });

    /* 3. 프로필 요소 순차 등장 */
    gsap.set('.js-reveal', { autoAlpha: 0, y: 40 });
    ScrollTrigger.batch('.js-reveal', {
      start: 'top 88%',
      once: true,
      onEnter: function (els) {
        gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1 });
      }
    });

    /* 4. 작업물 : 세로 스크롤 → 가로 슬라이드 (데스크톱) */
    if (c.isDesktop) {
      var $list = $('.v2-works__list');

      var getDistance = function () {
        var listLeft = $list.position().left;           // 왼쪽 여백 (1920 기준 260)
        var travel = $list[0].scrollWidth - (window.innerWidth - listLeft * 2);
        return Math.max(0, travel);
      };

      gsap.to($list[0], {
        x: function () { return -getDistance(); },
        ease: 'none',
        scrollTrigger: {
          trigger: '.v2-works',
          start: 'top top',
          end: function () { return '+=' + getDistance(); },
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true
        }
      });
    }

    /* 5. 마무리 문장 */
    gsap.from('.v2-footer__headline > span', {
      autoAlpha: 0,
      y: 24,
      duration: 0.8,
      ease: 'power2.out',
      stagger: 0.15,
      scrollTrigger: { trigger: '.v2-footer', start: 'top 85%', once: true }
    });
  });

  /* 이미지 로드 후 위치 재계산 */
  $(window).on('load', function () {
    ScrollTrigger.refresh();
  });
});
