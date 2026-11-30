$(function () {
  gsap.registerPlugin(ScrollTrigger);

  /* ===== 1. 메인 비주얼 : 패럴랙스 =====
     스크롤하면 배경 이미지가 페이지보다 느리게 올라감
     (이미지를 아래로 밀어 상대 속도를 줄임 - 위쪽 빈 공간은 화면 밖이라 보이지 않음) */
  gsap.fromTo('.visual-img img',
    { yPercent: 0 },
    {
      yPercent: 40,
      ease: 'none',
      scrollTrigger: {
        trigger: '#visual',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    }
  );

  /* ===== 2. 프로필 : 스크롤 좌우 슬라이드 =====
     왼쪽 열은 왼쪽에서, 가운데·오른쪽 열은 오른쪽에서 들어옴 */
  var $profile = $('#profile');

  var tl = gsap.timeline({
    scrollTrigger: {
      trigger: $profile[0],
      start: 'top 70%',
      toggleActions: 'play none none reverse'
    }
  });

  tl.from($profile.find('.slide-left'), {
      x: -120,
      opacity: 0,
      duration: 0.9,
      stagger: 0.15,
      ease: 'power3.out'
    })
    .from($profile.find('.slide-right'), {
      x: 120,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out'
    }, '<0.1');

  /* 스킬 바 : data-level(%) 만큼 채우기 */
  $profile.find('.level').each(function () {
    var level = $(this).data('level');
    tl.to(this, {
      width: level + '%',
      duration: 1,
      ease: 'power2.out'
    }, '-=0.7');
  });
});
