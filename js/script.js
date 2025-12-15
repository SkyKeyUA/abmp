window.addEventListener('load', windowLoad);
const html = document.documentElement;

function windowLoad() {
  document.addEventListener('click', documentActions);
  html.classList.add('loaded');
}
function documentActions(e) {
  const targetElement = e.target;
  if (targetElement.closest('.icon-menu')) {
    html.classList.toggle('menu-open');
  } else if (!targetElement.closest('.menu') && html.classList.contains('menu-open')) {
    html.classList.remove('menu-open');
  }
}
if (document.querySelector('.issue-hero__swiper')) {
  var swiper = new Swiper('.issue-hero__swiper', {
    navigation: {
      nextEl: '.issue-hero__arrow--next',
      prevEl: '.issue-hero__arrow--prev',
    },
  });
}

if (document.querySelector('.advertise-swiper')) {
  var swiper = new Swiper('.advertise-swiper', {
    slidesPerView: 'auto',
    speed: 700,
    spaceBetween: 16,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    breakpoints: {
      1440: { spaceBetween: 134 },
    },
  });
}
