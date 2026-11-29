/* =========================================================
   시안2 애니메이션 — jQuery + GSAP + ScrollTrigger
   Figma 메모 기준
     · 커버   : 이미지 마스크 리빌
     · 프로필 : 순차등장
     · 작업물 : 가로스크롤
   ========================================================= */
(function () {
  var root = document.documentElement;

  // 라이브러리 로드 실패 시 숨김 상태 해제 후 종료
  if (!window.jQuery || !window.gsap || !window.ScrollTrigger) {
    root.classList.remove('js');
    return;
  }

  $(function () {
    gsap.registerPlugin(ScrollTrigger);

    var mm = gsap.matchMedia();

    /* 모션 줄이기 설정 : 애니메이션 없이 모두 보이게 */
    mm.add('(prefers-reduced-motion: reduce)', function () {
      root.classList.remove('js');
    });

    mm.add({
      isDesktop: '(min-width: 1024px)',
      motionOK: '(prefers-reduced-motion: no-preference)'
    }, function (context) {
      if (!context.conditions.motionOK) return;

      coverMaskReveal();
      profileSequence();
      if (context.conditions.isDesktop) worksSlide();
    });

    /* 이미지 로드 후 위치 재계산 */
    $(window).on('load', function () {
      ScrollTrigger.refresh();
    });
  });

  /* ---------------------------------------------------------
     1. 커버 — 이미지 마스크 리빌
        마스크가 왼쪽 → 오른쪽으로 열리고, 안쪽 이미지는 확대 → 원래 크기
     --------------------------------------------------------- */
  function coverMaskReveal() {
    var $mask = $('.v2-cover__mask');
    var $img = $mask.find('.v2-cover__img');

    var tl = gsap.timeline({ paused: true })
      .fromTo($mask[0],
        { clipPath: 'inset(0% 100% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power4.inOut' }
      )
      .fromTo($img[0],
        { scale: 1.25, transformOrigin: '50% 50%' },
        { scale: 1, duration: 2.2, ease: 'power3.out' },
        0
      );

    // 이미지가 준비된 뒤 리빌 시작
    if ($img[0].complete && $img[0].naturalWidth) {
      tl.play();
    } else {
      $img.one('load error', function () { tl.play(); });
    }
  }

  /* ---------------------------------------------------------
     2. 프로필 — 순차등장
        카드 배경 → 사진 → 이름 → 문장 → 연락처
        → EDUCATION → CERTIFICATION → EXTERNAL ACTIVITIES
        → SKILLS 제목 → 툴 로고 → 스킬 칩
     --------------------------------------------------------- */
  function profileSequence() {
    // 등장 순서 (DOM 순서가 아닌 이 목록 순서대로)
    var sequence = [
      '.v2-profile__card',
      '.v2-side__photo',
      '.v2-side__name',
      '.v2-slogan',
      '.v2-contact',
      '.v2-edu',
      '.v2-cert',
      '.v2-ext',
      '.v2-skills .v2-block__title',
      '.v2-skills__tools',
      '.v2-skills__chips li'
    ];

    var order = [];
    $.each(sequence, function (_, sel) {
      $(sel).each(function () { order.push(this); });
    });

    gsap.fromTo(order,
      { autoAlpha: 0, y: 40 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.v2-profile',
          start: 'top 65%',
          once: true
        }
      }
    );
  }

  /* ---------------------------------------------------------
     3. 작업물 — 가로스크롤
        섹션을 화면에 고정(pin)하고, 세로 스크롤 양만큼 리스트를 왼쪽으로 이동
        마지막 카드 오른쪽 끝이 왼쪽 여백(1920 기준 260)과 같은 위치에서 멈춤
        모바일은 CSS 가로 스크롤(scroll-snap)로 대체
     --------------------------------------------------------- */
  function worksSlide() {
    var $list = $('.v2-works__list');

    function getDistance() {
      var listLeft = $list.position().left; // 1920 기준 260
      return Math.max(0, $list[0].scrollWidth - (window.innerWidth - listLeft * 2));
    }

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
})();
