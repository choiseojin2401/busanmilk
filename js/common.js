$(function () {
AOS.init();
});

$(function () {

  $(document).ready(function() {
    // 메뉴 버튼을 클릭했을 때 고정/해제 토글
    $('.menu-btn').on('click', function(e) {
      e.stopPropagation(); // 클릭 이벤트가 상위(document)로 퍼지는 것을 방지
      
      // 1. active 클래스 토글
      $('.menu-wrap').toggleClass('active'); 
      
      // 2. 클래스가 붙었는지 확인해서 이미지 주소 바꾸기
      if ($('.menu-wrap').hasClass('active')) {
        // 메뉴바가 열렸을 때 -> 빨간색 이미지로 변경
        $('.menu-btn img').attr('src', '../img/main/close.svg'); 
      } else {
        // 메뉴바가 닫혔을 때 -> 원래 검은색 이미지로 복구
        $('.menu-btn img').attr('src', '../img/main/menubar.svg'); 
      }
    });

    // 메뉴바 안쪽을 클릭했을 때는 메뉴바가 닫히지 않도록 방지
    $('.all-menu').on('click', function(e) {
      e.stopPropagation();
    });

    // 메뉴바 바깥(화면 빈 곳)을 누르면 메뉴바가 자동으로 닫히며 이미지도 원래대로 복구
    $(document).on('click', function() {
      $('.menu-wrap').removeClass('active');
      $('.menu-btn img').attr('src', '../img/main/menubar.svg'); 
    });
  });

  // 제품 배너 Swiper
  if ($(".pd-banner").length) {
    const pdBanner = new Swiper(".pd-banner", {
      loop: true,
      speed: 1000,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".pd-banner .swiper-pagination",
        clickable: true,
      },
    });
  }

  // 라이프 레시피 hover
  $("#lf-recipe ul li").hover(function () {
    $(this).addClass("active").siblings().removeClass("active");
  });

  // 라이프 about 텍스트 슬라이드
  if ($(".lf-about-txt-list").length && $(".lf-about-img-list").length) {
    const lf_about_txt_list = new Swiper(".lf-about-txt-list", {
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },
      loop: true,
    });

    const lf_about_img_list = new Swiper(".lf-about-img-list", {
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      speed: 1000,
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },
      pagination: {
        el: ".lf-about-img-list .swiper-pagination",
        type: "progressbar",
      }
    });

    lf_about_txt_list.controller.control = lf_about_img_list;
    lf_about_img_list.controller.control = lf_about_txt_list;
  }

  // 라이프 인스타그램 슬라이드
  const lf_instagram_list = new Swiper(".lf-instagram-list", {
    loop: true,
    centeredSlides: true,
    speed: 1000,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    slidesPerView: "auto",
    spaceBetween: 10,
  });

  // 숫자만 입력
  document.querySelectorAll('.number-only').forEach(function (input) {
    input.addEventListener('input', function () {
      this.value = this.value.replace(/[^0-9]/g, '');
    });
  });

  // 공지사항 / 이벤트 탭
  $('.sub-container.community .board-tab button').on('click', function () {
    const tabName = $(this).data('tab');

    $('.sub-container.community .board-tab button').removeClass('active');
    $(this).addClass('active');

    $('.sub-container.community .board-wrap').removeClass('active');
    $('#' + tabName).addClass('active');
  });

  // FAQ 카드 열고 닫기
  $('.sub-container.community .faq-arrow').on('click', function (e) {
    e.preventDefault();

    const $li = $(this).closest('li');
    const faqId = $li.data('faq');
    const $target = $('#' + faqId);

    if ($li.hasClass('active')) {
      $li.removeClass('active');
      $(this).find('img').attr('src', '../img/community/community-support-img/open.svg');
      $target.removeClass('active');
      return;
    }

    $('.sub-container.community .faq-card-list li').removeClass('active');
    $('.sub-container.community .faq-arrow img').attr('src', '../img/community/community-support-img/open.svg');
    $('.sub-container.community .faq-answer').removeClass('active');

    $li.addClass('active');
    $(this).find('img').attr('src', '../img/community/community-support-img/close.svg');
    $target.addClass('active');
  });

  // 고객지원 탭
  $('.sub-container.community .support-tab button').on('click', function () {
    const supportName = $(this).data('support');

    $('.sub-container.community .support-tab button').removeClass('active');
    $(this).addClass('active');

    $('.sub-container.community .support-content').removeClass('active');
    $('#' + supportName).addClass('active');

    if (supportName === 'qna') {
      $('.sub-container.community .support-box > .more-btn').hide();
    } else {
      $('.sub-container.community .support-box > .more-btn').show();
    }
  });

  // 고객지원 FAQ 아코디언
  $('.sub-container.community .support-list .question').on('click', function () {
    const $li = $(this).closest('li');

    if ($li.hasClass('active')) {
      $li.removeClass('active');
      $(this).find('.support-arrow img')
        .attr('src', '../img/community/community-support-img/open2.svg')
        .attr('alt', '열기');
      return;
    }

    $('.sub-container.community .support-list li').removeClass('active');
    $('.sub-container.community .support-list .support-arrow img')
      .attr('src', '../img/community/community-support-img/open2.svg')
      .attr('alt', '열기');

    $li.addClass('active');
    $(this).find('.support-arrow img')
      .attr('src', '../img/community/community-support-img/close2.svg')
      .attr('alt', '닫기');
  });

  // 고객지원 검색
  $('.sub-container.community .support-search input').on('keyup', function () {
    const keyword = $(this).val().toLowerCase();

    $('.sub-container.community .support-list li').each(function () {
      const text = $(this).text().toLowerCase();

      if (text.indexOf(keyword) > -1) {
        $(this).show();
      } else {
        $(this).hide();
      }
    });
  });

  // 브랜드 히스토리 탭
  $('.history-tab li').click(function () {
    let idx = $(this).index();

    $('.history-tab li').removeClass('active');
    $(this).addClass('active');

    $('.history-panel').removeClass('active');
    $('.history-panel').eq(idx).addClass('active');
  });

  //브랜드 지역사회 탭
  $('.community_tab button').click(function(){
    let tab = $(this).data('tab');

    // 버튼 활성화
    $('.community_tab button').removeClass('active');
    $(this).addClass('active');

    // 내용 변경
    $('.community_panel').removeClass('active');
    $('#tab'+tab).addClass('active');
  });
});