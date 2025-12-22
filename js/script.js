window.addEventListener('load', windowLoad);
const html = document.documentElement;

function windowLoad() {
  document.addEventListener('click', documentActions);
  html.classList.add('loaded');

  document.querySelector('.explore__image svg') && exploreMuscle();
}
function documentActions(e) {
  const targetElement = e.target;
  if (targetElement.closest('.icon-menu')) {
    html.classList.toggle('menu-open');
  } else if (!targetElement.closest('.menu') && html.classList.contains('menu-open')) {
    html.classList.remove('menu-open');
  }

  if (targetElement.closest('.video-list__body')) {
    const musclesVideo = targetElement.closest('.video-list__body');
    if (!musclesVideo) return;

    const article = musclesVideo.closest('article');
    if (!article) return;

    const currentVideo = article.querySelector('video');
    if (!currentVideo) return;

    document.querySelectorAll('.video-list video').forEach((v) => {
      if (v !== currentVideo) {
        v.pause();
        v.currentTime = 0;
        v.closest('article')?.classList.remove('is-playing');
      }
    });

    article.classList.add('is-playing');

    const playPromise = currentVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }

  if (targetElement.closest('.product-content__tabs button')) {
    const clickedBtn = targetElement.closest('.product-content__tabs button');
    const buttonList = Array.from(document.querySelectorAll('.product-content__tabs button'));
    const tabList = Array.from(document.querySelectorAll('.tab-content__block'));
    if (buttonList && buttonList.length && tabList && tabList.length) {
      buttonList.forEach((button) => button.classList.remove('active'));
      tabList.forEach((tab) => tab.classList.remove('active'));
      const index = buttonList.indexOf(clickedBtn);
      clickedBtn.classList.add('active');
      if (index > -1 && tabList[index]) {
        tabList[index].classList.add('active');
      }
    }
  }
}

function exploreMuscle() {
  const list = document.querySelector('.explore__list');
  const svg = document.querySelector('.explore__image svg');

  const polygons = Array.from(svg.querySelectorAll('polygon[data-id]'));
  const links = Array.from(list.querySelectorAll('a[href]'));

  const getIdFromLink = (a) => {
    try {
      const url = new URL(a.getAttribute('href'), window.location.origin);
      return url.pathname.split('/').filter(Boolean).pop();
    } catch {
      const href = a.getAttribute('href') || '';
      return href.split('/').filter(Boolean).pop();
    }
  };

  const polygonsById = new Map();
  polygons.forEach((p) => {
    const id = p.getAttribute('data-id');
    if (!polygonsById.has(id)) polygonsById.set(id, []);
    polygonsById.get(id).push(p);
  });

  const linkById = new Map();
  links.forEach((a) => {
    const id = getIdFromLink(a);
    if (!id) return;
    if (!linkById.has(id)) linkById.set(id, a);
    a.dataset.id = id;
  });

  const setActivePolygons = (id, isActive) => {
    const group = polygonsById.get(id);
    if (!group) return;
    group.forEach((p) => p.classList.toggle('active', isActive));
  };

  const setActiveLink = (id, isActive) => {
    const a = linkById.get(id);
    if (!a) return;
    a.classList.toggle('active', isActive);
    a.setAttribute('aria-current', isActive ? 'true' : 'false');
  };

  const runLink = (id) => {
    const a = linkById.get(id);
    if (!a) return;
    a.click();
  };

  list.addEventListener('mouseover', (e) => {
    const a = e.target.closest('a');
    if (!a || !list.contains(a)) return;
    const id = a.dataset.id || getIdFromLink(a);
    setActivePolygons(id, true);
    setActiveLink(id, true);
  });

  list.addEventListener('mouseout', (e) => {
    const a = e.target.closest('a');
    if (!a || !list.contains(a)) return;
    if (e.relatedTarget && a.contains(e.relatedTarget)) return;
    const id = a.dataset.id || getIdFromLink(a);
    setActivePolygons(id, false);
    setActiveLink(id, false);
  });

  list.addEventListener('focusin', (e) => {
    const a = e.target.closest('a');
    if (!a || !list.contains(a)) return;
    const id = a.dataset.id || getIdFromLink(a);
    setActivePolygons(id, true);
    setActiveLink(id, true);
  });

  list.addEventListener('focusout', (e) => {
    const a = e.target.closest('a');
    if (!a || !list.contains(a)) return;
    const id = a.dataset.id || getIdFromLink(a);
    setActivePolygons(id, false);
    setActiveLink(id, false);
  });

  polygons.forEach((p) => {
    if (!p.hasAttribute('tabindex')) p.setAttribute('tabindex', '0');
    const id = p.getAttribute('data-id');

    p.addEventListener('mouseenter', () => {
      setActivePolygons(id, true);
      setActiveLink(id, true);
    });

    p.addEventListener('mouseleave', () => {
      setActivePolygons(id, false);
      setActiveLink(id, false);
    });

    p.addEventListener('focus', () => {
      setActivePolygons(id, true);
      setActiveLink(id, true);
    });

    p.addEventListener('blur', () => {
      setActivePolygons(id, false);
      setActiveLink(id, false);
    });

    p.addEventListener('click', (e) => {
      e.preventDefault();
      runLink(id);
    });

    p.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        runLink(id);
      }
    });
  });
}

if (document.querySelector('.explore__swiper-muscles')) {
  var swiper = new Swiper('.explore__swiper-muscles', {
    slidesPerView: 1,
    loop: true,
    keyboard: {
      enabled: true,
    },
    breakpoints: {
      0: {
        autoHeight: true,
      },
      768: {
        autoHeight: false,
      },
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-muscles__button-next',
      prevEl: '.swiper-muscles__button-prev',
    },
  });

  const listLinks = document.querySelectorAll('.explore__list a');

  let rafId = null;
  const goTo = (index) => {
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      swiper.slideToLoop(index, 300);
    });
  };

  listLinks.forEach((link, index) => {
    link.addEventListener('mouseenter', () => goTo(index));
    link.addEventListener('focus', () => goTo(index));
  });

  const setActive = (realIndex) => {
    listLinks.forEach((a, i) => a.classList.toggle('is-active', i === realIndex));
  };

  setActive(swiper.realIndex);
  swiper.on('slideChange', () => setActive(swiper.realIndex));
}
