/* 시안1 인터랙션 — jQuery + GSAP(ScrollTrigger) */
$(function () {
  gsap.registerPlugin(ScrollTrigger);

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 스킬 바 목표 폭 : data-level(%) → 바 내부 폭 기준 */
  var $skills = $('.v1-skill');

  function setLevel($skill, ratio) {
    var level = Number($skill.data('level')) || 0;
    var $level = $skill.find('.v1-skill__level');
    var full = $skill.find('.v1-skill__bar').innerWidth() + 1.5; // 테두리 겹침 보정
    $level.css('width', full * (level / 100) * ratio);
  }

  if (reduceMotion) {
    $skills.each(function () { setLevel($(this), 1); });
    $(window).on('resize', function () {
      $skills.each(function () { setLevel($(this), 1); });
    });
    return;
  }

  /* 1. 배너 : 로드 시 줌아웃 + 스크롤 패럴랙스 */
  gsap.from('.v1-banner__img', {
    scale: 1.12,
    autoAlpha: 0,
    duration: 1.6,
    ease: 'power3.out',
    transformOrigin: '50% 50%'
  });

  gsap.to('.v1-banner__img', {
    yPercent: 12,
    ease: 'none',
    scrollTrigger: {
      trigger: '.v1-banner',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  /* 2. 프로필 요소 순차 등장 */
  ScrollTrigger.batch('.js-reveal', {
    start: 'top 85%',
    once: true,
    onEnter: function (els) {
      gsap.fromTo(els,
        { autoAlpha: 0, y: 40 },
        { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12 }
      );
    }
  });
  gsap.set('.js-reveal', { autoAlpha: 0 });

  /* 3. 스킬 바 채우기 */
  ScrollTrigger.create({
    trigger: '.v1-skills',
    start: 'top 85%',
    once: true,
    onEnter: function () {
      $skills.each(function (i) {
        var $skill = $(this);
        var state = { r: 0 };
        gsap.to(state, {
          r: 1,
          duration: 1.2,
          delay: 0.3 + i * 0.15,
          ease: 'power2.out',
          onUpdate: function () { setLevel($skill, state.r); }
        });
      });
      $(window).on('resize', function () {
        $skills.each(function () { setLevel($(this), 1); });
      });
    }
  });
});
