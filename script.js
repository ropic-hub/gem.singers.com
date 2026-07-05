// DIMA TV <원석매수> 콘텐츠 데이터
// 이미지와 영상은 assets 폴더에 파일을 추가한 뒤 아래 경로만 교체하면 됩니다.
// 이미지 예시: assets/images/artist-seonggeummo.jpg
// 영상 예시: assets/videos/hero-live.mp4

const artists = [
  {
    id: "seonggeummo",
    name: "성금모",
    episode: "EP.01",
    genre: ["SINGER-SONGWRITER", "BALLAD"],
    school_or_background: "싱어송라이터 / 기타 & 보컬",
    description: "담백하고 진정성 있는 보이스로 한 사람의 이야기를 선명하게 전하는 아티스트",
    status: "촬영 완료",
    image: "assets/images/artist-seonggeummo.jpg",
    instagram: "#",
    youtube: "#",
    discovery: "DISCOVERY LEVEL 01"
  },
  {
    id: "yoonsungmin",
    name: "윤승민",
    episode: "EP.02",
    genre: ["R&B", "POP"],
    school_or_background: "R&B POP",
    description: "트렌디한 팝과 R&B 사운드를 유연하게 오가는 감각적인 보컬",
    status: "촬영 완료",
    image: "assets/images/artist-yoonsungmin.jpg",
    instagram: "#",
    youtube: "#",
    discovery: "RISING VOICE"
  },
  {
    id: "kimeunhye",
    name: "김은혜",
    episode: "EP.03",
    genre: ["BALLAD", "POP"],
    school_or_background: "Folk Ballad / Pop Punk",
    description: "에너지 넘치는 퍼포먼스와 섬세한 감정선을 함께 지닌 보컬",
    status: "촬영 완료",
    image: "assets/images/artist-kimeunhye.jpg",
    instagram: "#",
    youtube: "#",
    discovery: "DISCOVERY LEVEL 02"
  },
  {
    id: "leejaeyeop",
    name: "이재엽",
    episode: "EP.04",
    genre: ["BAND", "POP"],
    school_or_background: "안락밴드 보컬 / 대학가요제 우승자",
    description: "강렬한 보컬과 폭발적인 무대로 세션의 밀도를 끌어올리는 아티스트",
    status: "예정",
    image: "assets/images/artist-leejaeyeop.jpg",
    instagram: "#",
    youtube: "#",
    discovery: "NEXT STAGE"
  },
  {
    id: "jungjuhyun",
    name: "정주현",
    episode: "EP.05",
    genre: ["BALLAD", "POP"],
    school_or_background: "보컬리스트",
    description: "차분한 호흡과 선명한 멜로디 해석이 돋보이는 목소리",
    status: "공개 예정",
    image: "assets/images/artist-jungjuhyun.jpg",
    instagram: "#",
    youtube: "#",
    discovery: "NEW GEM"
  },
  {
    id: "seongjia",
    name: "성지아",
    episode: "EP.06",
    genre: ["R&B", "POP"],
    school_or_background: "보컬 / 퍼포먼스",
    description: "부드러운 톤과 리듬감으로 장면을 오래 남기는 아티스트",
    status: "섭외 진행",
    image: "assets/images/artist-seongjia.jpg",
    instagram: "#",
    youtube: "#",
    discovery: "WATCH LIST"
  },
  {
    id: "shinyounghun",
    name: "신영훈",
    episode: "EP.07",
    genre: ["BAND", "SINGER-SONGWRITER"],
    school_or_background: "밴드 / 작곡",
    description: "곡의 구조와 라이브 에너지를 직접 설계하는 성장형 뮤지션",
    status: "섭외 진행",
    image: "assets/images/artist-shinyounghun.jpg",
    instagram: "#",
    youtube: "#",
    discovery: "RISING VOICE"
  },
  {
    id: "kimsoyeon",
    name: "김소연",
    episode: "EP.08",
    genre: ["BALLAD"],
    school_or_background: "발라드 보컬",
    description: "맑은 고음과 조용한 감정의 결로 노래의 여운을 만드는 보컬",
    status: "공개 예정",
    image: "assets/images/artist-kimsoyeon.jpg",
    instagram: "#",
    youtube: "#",
    discovery: "DISCOVERY LEVEL 03"
  },
  {
    id: "limjihyuk",
    name: "임지혁",
    episode: "EP.09",
    genre: ["POP", "SINGER-SONGWRITER"],
    school_or_background: "싱어송라이터",
    description: "친근한 멜로디와 솔직한 가사로 일상의 장면을 노래하는 아티스트",
    status: "섭외 진행",
    image: "assets/images/artist-limjihyuk.jpg",
    instagram: "#",
    youtube: "#",
    discovery: "WATCH LIST"
  }
];

const filters = ["ALL", "BALLAD", "R&B", "POP", "SINGER-SONGWRITER", "BAND"];

const timelineItems = [
  ["00:15", "타이틀 삽입 및 아티스트 등장", "✦"],
  ["01:30", "첫 번째 커버곡", "MIC"],
  ["01:00", "자기소개 및 다음 곡 소개", "TALK"],
  ["01:30", "두 번째 커버곡", "LIVE"],
  ["00:30", "세 번째 곡 소개", "NOTE"],
  ["02:00", "세 번째 곡", "MIC"],
  ["00:30", "네 번째 곡 소개", "TALK"],
  ["01:30", "네 번째 곡", "LIVE"],
  ["00:30", "다음 곡 소개", "NOTE"],
  ["02:00", "마지막 곡", "MIC"],
  ["00:30", "마무리 멘트 및 아티스트 퇴장", "CLAP"],
  ["07:00", "비하인드 클립", "REC"]
];

const universeItems = [
  {
    title: "LIVE",
    text: "본편 라이브 영상",
    image: "assets/images/universe-live.jpg"
  },
  {
    title: "BEHIND",
    text: "리허설, 촬영 현장, 자연스러운 인터랙션",
    image: "assets/images/universe-behind.jpg"
  },
  {
    title: "SHORTS",
    text: "킬링파트 중심 숏폼 클립",
    image: "assets/images/universe-shorts.jpg"
  },
  {
    title: "MAGAZINE",
    text: "인터뷰, 음악 추천, 아티스트 스토리",
    image: "assets/images/universe-magazine.jpg"
  }
];

const magazineItems = [
  {
    category: "ARTIST INTERVIEW",
    title: "처음 들려주는 목소리의 방향",
    image: "assets/images/magazine-01.jpg"
  },
  {
    category: "BEHIND THE LIVE",
    title: "마이크 앞에 서기 전의 장면",
    image: "assets/images/magazine-02.jpg"
  },
  {
    category: "THIS WEEK'S GEM",
    title: "이번 주 먼저 발견할 이름",
    image: "assets/images/magazine-03.jpg"
  },
  {
    category: "PLAYLIST CURATION",
    title: "원석의 취향으로 이어 듣기",
    image: "assets/images/magazine-04.jpg"
  }
];

const state = {
  filter: "ALL",
  search: ""
};

const header = document.querySelector("#siteHeader");
const menuToggle = document.querySelector(".menu-toggle");
const mobileLinks = document.querySelectorAll("[data-mobile-link]");
const navLinks = document.querySelectorAll("[data-nav-link]");
const fullVideo = document.querySelector(".full-video-media");
const videoToggle = document.querySelector("[data-video-toggle]");
const videoToggleText = document.querySelector("[data-play-icon]");
const videoMute = document.querySelector("[data-video-mute]");
const videoProgress = document.querySelector("[data-video-progress]");
const currentTimeText = document.querySelector("[data-current-time]");
const durationText = document.querySelector("[data-duration]");
const featuredArtists = document.querySelector("#featuredArtists");
const artistGrid = document.querySelector("#artistGrid");
const filterGroup = document.querySelector("#filterGroup");
const artistSearch = document.querySelector("#artistSearch");
const episodeTimeline = document.querySelector("#episodeTimeline");
const universeGrid = document.querySelector("#universeGrid");
const magazineGrid = document.querySelector("#magazineGrid");
const modal = document.querySelector("#artistModal");
const modalPanel = modal.querySelector(".modal-panel");
let lastFocusedElement = null;

function imageMarkup(artist) {
  return `
    <img src="${artist.image}" alt="${artist.name} 아티스트 이미지" loading="lazy">
    <div class="image-placeholder" aria-hidden="true"><strong>${artist.name}<br>LIVE</strong></div>
  `;
}

function setImageFallback(container) {
  const images = container.querySelectorAll("img");
  images.forEach((image) => {
    image.addEventListener("load", () => {
      const fallback = image.nextElementSibling;
      if (fallback) fallback.style.display = "none";
    });

    image.addEventListener("error", () => {
      image.style.display = "none";
      const fallback = image.nextElementSibling;
      if (fallback) fallback.style.display = "grid";
    });
  });
}

function renderArtistCard(artist, featured = false) {
  return `
    <button class="artist-card" type="button" data-artist-id="${artist.id}">
      <div class="artist-image">
        ${imageMarkup(artist)}
        <span class="episode-badge">${artist.episode}</span>
        <span class="status-badge">${artist.status}</span>
      </div>
      <div class="artist-body">
        <h3>${artist.name}</h3>
        <div class="genre-tags">${artist.genre.map((item) => `<span>${item}</span>`).join("")}</div>
        <p>${artist.description}</p>
        <div class="artist-meta">
          <span>${artist.discovery}</span>
          <span>${featured ? "ARTIST DETAIL →" : "DETAIL →"}</span>
        </div>
      </div>
    </button>
  `;
}

function renderFeaturedArtists() {
  featuredArtists.innerHTML = artists.slice(0, 4).map((artist) => renderArtistCard(artist, true)).join("");
  setImageFallback(featuredArtists);
}

function renderFilters() {
  filterGroup.innerHTML = filters.map((filter) => `
    <button class="filter-btn ${filter === state.filter ? "active" : ""}" type="button" data-filter="${filter}">
      ${filter}
    </button>
  `).join("");
}

function getFilteredArtists() {
  const keyword = state.search.trim().toLowerCase();

  return artists.filter((artist) => {
    const matchesFilter = state.filter === "ALL" || artist.genre.includes(state.filter);
    const searchableText = [
      artist.name,
      artist.episode,
      artist.genre.join(" "),
      artist.school_or_background,
      artist.description,
      artist.status
    ].join(" ").toLowerCase();
    const matchesSearch = !keyword || searchableText.includes(keyword);

    return matchesFilter && matchesSearch;
  });
}

function renderArtists() {
  const filteredArtists = getFilteredArtists();

  if (!filteredArtists.length) {
    artistGrid.innerHTML = `<div class="empty-state">조건에 맞는 아티스트가 없습니다.</div>`;
    return;
  }

  artistGrid.innerHTML = filteredArtists.map((artist) => renderArtistCard(artist)).join("");
  setImageFallback(artistGrid);
}

function renderTimeline() {
  episodeTimeline.innerHTML = timelineItems.map(([time, title, icon]) => `
    <article class="timeline-item" title="${time} ${title}">
      <div class="timeline-icon" aria-hidden="true">${icon}</div>
      <span class="timeline-time">${time}</span>
      <p class="timeline-title">${title}</p>
    </article>
  `).join("");
}

function backgroundStyle(image, fallbackColor = "#50d485") {
  return `background-image: linear-gradient(180deg, rgba(17,17,17,0), rgba(17,17,17,0.68)), url('${image}'); background-color: ${fallbackColor};`;
}

function renderUniverse() {
  universeGrid.innerHTML = universeItems.map((item) => `
    <button class="universe-card" type="button" data-scroll-target="magazine">
      <div class="universe-thumb" style="${backgroundStyle(item.image)}"></div>
      <div class="universe-body">
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
    </button>
  `).join("");
}

function renderMagazine() {
  magazineGrid.innerHTML = magazineItems.map((item) => `
    <article class="magazine-card">
      <div class="magazine-thumb" style="${backgroundStyle(item.image, "#252525")}"></div>
      <div class="magazine-card-content">
        <span>${item.category}</span>
        <h3>${item.title}</h3>
      </div>
    </article>
  `).join("");
}

function openArtistModal(artistId) {
  const artist = artists.find((item) => item.id === artistId);
  if (!artist) return;

  lastFocusedElement = document.activeElement;
  document.querySelector("#modalEpisode").textContent = artist.episode;
  document.querySelector("#modalArtistName").textContent = artist.name;
  document.querySelector("#modalGenre").textContent = artist.genre.join(" / ");
  document.querySelector("#modalDescription").textContent = artist.description;
  document.querySelector("#modalBackground").textContent = artist.school_or_background;
  document.querySelector("#modalInstagram").href = artist.instagram;
  document.querySelector("#modalYoutube").href = artist.youtube;
  document.querySelector("#modalImage").style.cssText = backgroundStyle(artist.image);

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modalPanel.focus();
}

function closeArtistModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function updateVideoProgress() {
  if (!fullVideo || !videoProgress) return;

  const duration = fullVideo.duration || 0;
  const progress = duration ? (fullVideo.currentTime / duration) * 100 : 0;
  videoProgress.value = progress;
  videoProgress.style.setProperty("--progress", `${progress}%`);

  if (currentTimeText) currentTimeText.textContent = formatTime(fullVideo.currentTime);
  if (durationText) durationText.textContent = formatTime(duration);
}

function updateVideoButtons() {
  if (!fullVideo) return;

  if (videoToggle) {
    videoToggle.setAttribute("aria-label", fullVideo.paused ? "영상 재생" : "영상 일시정지");
  }

  if (videoToggleText) {
    videoToggleText.textContent = fullVideo.paused ? "PLAY" : "PAUSE";
  }

  if (videoMute) {
    videoMute.textContent = fullVideo.muted ? "MUTED" : "SOUND";
    videoMute.setAttribute("aria-label", fullVideo.muted ? "영상 음소거 해제" : "영상 음소거");
  }
}

function handleHeaderState() {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

function activateNavigation(sectionId) {
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${sectionId}`);
  });
}

function setupObservers() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sections = document.querySelectorAll(".section-observe");
  const trackedSections = document.querySelectorAll("main section[id]");

  if (prefersReducedMotion) {
    sections.forEach((section) => section.classList.add("is-visible"));
    document.querySelector(".growth").classList.add("is-visible");
    return;
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        if (entry.target.classList.contains("growth")) {
          entry.target.classList.add("is-visible");
        }
      }
    });
  }, { threshold: 0.16 });

  sections.forEach((section) => revealObserver.observe(section));

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        activateNavigation(entry.target.id);
      }
    });
  }, {
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0
  });

  trackedSections.forEach((section) => navObserver.observe(section));
}

function setupEvents() {
  window.addEventListener("scroll", handleHeaderState, { passive: true });

  menuToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      header.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "메뉴 열기");
    });
  });

  filterGroup.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    state.filter = button.dataset.filter;
    renderFilters();
    renderArtists();
  });

  artistSearch.addEventListener("input", (event) => {
    state.search = event.target.value;
    renderArtists();
  });

  document.addEventListener("click", (event) => {
    const artistButton = event.target.closest("[data-artist-id]");
    const closeButton = event.target.closest("[data-close-modal]");
    const scrollButton = event.target.closest("[data-scroll-target]");

    if (artistButton) {
      openArtistModal(artistButton.dataset.artistId);
    }

    if (closeButton) {
      closeArtistModal();
    }

    if (scrollButton) {
      document.querySelector(`#${scrollButton.dataset.scrollTarget}`).scrollIntoView({ behavior: "smooth" });
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeArtistModal();
    }

    if (event.key === "Tab" && modal.classList.contains("is-open")) {
      trapModalFocus(event);
    }
  });

  if (fullVideo) {
    fullVideo.addEventListener("loadedmetadata", updateVideoProgress);
    fullVideo.addEventListener("timeupdate", updateVideoProgress);
    fullVideo.addEventListener("play", updateVideoButtons);
    fullVideo.addEventListener("pause", updateVideoButtons);
    fullVideo.addEventListener("volumechange", updateVideoButtons);

    if (videoToggle) {
      videoToggle.addEventListener("click", () => {
        if (fullVideo.paused) {
          fullVideo.play();
        } else {
          fullVideo.pause();
        }
      });
    }

    if (videoMute) {
      videoMute.addEventListener("click", () => {
        fullVideo.muted = !fullVideo.muted;
      });
    }

    if (videoProgress) {
      videoProgress.addEventListener("input", () => {
        const duration = fullVideo.duration || 0;
        fullVideo.currentTime = (Number(videoProgress.value) / 100) * duration;
        updateVideoProgress();
      });
    }

    updateVideoButtons();
    updateVideoProgress();
  }
}

function trapModalFocus(event) {
  const focusableElements = modal.querySelectorAll(
    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (!firstElement || !lastElement) return;

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
}

function init() {
  renderFeaturedArtists();
  renderFilters();
  renderArtists();
  renderTimeline();
  renderUniverse();
  renderMagazine();
  setupEvents();
  setupObservers();
  handleHeaderState();
}

init();
