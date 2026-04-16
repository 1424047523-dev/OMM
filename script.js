const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const filterPills = Array.from(document.querySelectorAll(".filter-pill"));
const featuredStage = document.querySelector("#featured-stage");
const featuredTrack = document.querySelector("#featured-track");
const featuredPagination = document.querySelector("#featured-pagination");
const featurePrev = document.querySelector("#feature-prev");
const featureNext = document.querySelector("#feature-next");
const featureStatusValue = document.querySelector("#feature-status-value");
const reviewList = document.querySelector("#review-list");
const bestNewMusicList = document.querySelector("#best-new-music-list");
let featuredIndex = 0;
let isFeatureAnimating = false;
let featureAnimationTimeoutId = 0;

if (typeof editorialFeed === "undefined") {
  throw new Error("content.js was not loaded before script.js");
}

const fallbackCover =
  "linear-gradient(160deg, rgba(200, 212, 223, 0.95), rgba(159, 176, 194, 0.95) 46%, rgba(112, 134, 157, 0.95) 100%)";
const artworkCache = new Map();

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function applyCoverArt(element, artworkUrl) {
  if (!element) {
    return;
  }

  if (artworkUrl) {
    const highResArt = artworkUrl.replace("100x100bb", "1200x1200bb");
    element.style.setProperty(
      "--cover-image",
      `linear-gradient(145deg, rgba(255, 255, 255, 0.12), rgba(167, 184, 203, 0.08)), radial-gradient(circle at top left, rgba(255, 255, 255, 0.32), transparent 28%), url("${highResArt}")`
    );
  } else {
    element.style.setProperty("--cover-image", fallbackCover);
  }
}

function fetchAlbumArtwork(albumTitle, artistName) {
  const cacheKey = `${albumTitle}__${artistName}`;

  if (artworkCache.has(cacheKey)) {
    return artworkCache.get(cacheKey);
  }

  const query = encodeURIComponent(`${albumTitle} ${artistName}`);
  const callbackName = `ommArtworkCallback_${Math.random().toString(36).slice(2)}`;
  const url = `https://itunes.apple.com/search?term=${query}&entity=album&limit=1&callback=${callbackName}`;

  const request = new Promise((resolve) => {
    const script = document.createElement("script");
    const cleanup = () => {
      delete window[callbackName];
      script.remove();
    };

    const timeoutId = window.setTimeout(() => {
      cleanup();
      resolve(null);
    }, 5000);

    window[callbackName] = (payload) => {
      window.clearTimeout(timeoutId);
      cleanup();
      resolve(payload?.results?.[0] ?? null);
    };

    script.src = url;
    script.async = true;
    script.onerror = () => {
      window.clearTimeout(timeoutId);
      cleanup();
      resolve(null);
    };

    document.body.append(script);
  });

  artworkCache.set(cacheKey, request);
  return request;
}

function renderFeaturedStream() {
  featuredTrack.innerHTML = editorialFeed.featuredStream
    .map(
      (story) => `
        <article class="featured-panel" aria-label="${escapeHtml(story.articleTitle)}">
          <div class="featured-card">
            <div class="featured-figure">
              <div class="featured-stack">
                <div class="featured-shadow-card"></div>
                <div class="featured-echo-card"></div>
                <div class="featured-main-card">
                  <div class="album-cover album-cover-lead" data-album="${escapeHtml(story.album.title)}" data-artist="${escapeHtml(story.album.artist)}">
                    <div class="album-cover-inner">
                      <span class="cover-kicker">${escapeHtml(story.album.note)}</span>
                      <strong>${escapeHtml(story.album.title)}</strong>
                      <small>${escapeHtml(story.album.artist)}</small>
                    </div>
                  </div>
                </div>
                <div class="featured-glass-card">
                  <div class="featured-card-top">
                    <div class="featured-meta">
                      ${story.meta.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
                    </div>
                    <span class="featured-pill">${escapeHtml(story.label)}</span>
                  </div>
                  <div class="featured-overlay">
                    <p class="card-tag">${escapeHtml(story.category)}</p>
                    <h3>${escapeHtml(story.articleTitle)}</h3>
                    <p>${escapeHtml(story.dek)}</p>
                    <div class="featured-statline">
                      ${story.overlayStats.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
                    </div>
                    <div class="featured-footer-note">
                      <span class="featured-footer-label">${escapeHtml(story.footerTitle)}</span>
                      <p>${escapeHtml(story.footerText)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  renderFeaturedPagination();
  updateFeaturedPosition(false);
}

function renderFeaturedPagination() {
  featuredPagination.innerHTML = editorialFeed.featuredStream
    .map(
      (_, index) => `
        <button
          class="featured-dot ${index === featuredIndex ? "is-active" : ""}"
          type="button"
          data-index="${index}"
          aria-label="Go to featured screen ${index + 1}"
        ></button>
      `
    )
    .join("");
}

function updateFeaturedPosition(animate = true, direction = "next") {
  featuredTrack.style.transform = `translateX(-${featuredIndex * 100}%)`;

  const panels = Array.from(featuredTrack.querySelectorAll(".featured-panel"));
  for (const [index, panel] of panels.entries()) {
    panel.classList.toggle("is-active", index === featuredIndex);
  }

  const dots = Array.from(featuredPagination.querySelectorAll(".featured-dot"));
  for (const [index, dot] of dots.entries()) {
    dot.classList.toggle("is-active", index === featuredIndex);
  }

  if (featureStatusValue) {
    const current = String(featuredIndex + 1).padStart(2, "0");
    const total = String(editorialFeed.featuredStream.length).padStart(2, "0");
    featureStatusValue.textContent = `${current} / ${total}`;
  }

  if (animate && featuredStage) {
    isFeatureAnimating = true;
    featuredStage.classList.remove("is-animating-next", "is-animating-prev");
    featuredStage.classList.add(direction === "prev" ? "is-animating-prev" : "is-animating-next");
    window.clearTimeout(featureAnimationTimeoutId);
    featureAnimationTimeoutId = window.setTimeout(() => {
      isFeatureAnimating = false;
      featuredStage.classList.remove("is-animating-next", "is-animating-prev");
    }, 780);
  } else {
    isFeatureAnimating = false;
  }
}

function goToFeatured(index, direction = "next") {
  if (isFeatureAnimating) {
    return;
  }

  const total = editorialFeed.featuredStream.length;
  featuredIndex = (index + total) % total;
  updateFeaturedPosition(true, direction);
}

function renderReviews(selectedFilter = "全部") {
  const visibleReviews =
    selectedFilter === "全部"
      ? editorialFeed.reviews
      : editorialFeed.reviews.filter((review) => review.filter === selectedFilter);

  reviewList.innerHTML = visibleReviews
    .map(
      (review) => `
        <article class="review-card">
          <div class="album-cover album-cover-review ${escapeHtml(review.accentClass)}" data-album="${escapeHtml(review.album.title)}" data-artist="${escapeHtml(review.album.artist)}">
            <div class="album-cover-inner">
              <span class="cover-kicker">${escapeHtml(review.score)}</span>
              <strong>${escapeHtml(review.album.title)}</strong>
              <small>${escapeHtml(review.album.artist)}</small>
            </div>
          </div>
          <div class="review-copy">
            <p class="card-tag">${escapeHtml(review.category)}</p>
            <h3>${escapeHtml(review.headline)}</h3>
            <p>${escapeHtml(review.dek)}</p>
          </div>
        </article>
      `
    )
    .join("");

  hydrateArtwork();
}

function renderBestNewMusic() {
  bestNewMusicList.innerHTML = editorialFeed.bestNewMusic
    .map((item) => `<li>${escapeHtml(item.artist)} - ${escapeHtml(item.title)}</li>`)
    .join("");
}

async function hydrateArtwork() {
  const coverNodes = Array.from(document.querySelectorAll("[data-album][data-artist]"));

  await Promise.all(
    coverNodes.map(async (node) => {
      const album = node.getAttribute("data-album");
      const artist = node.getAttribute("data-artist");
      const payload = await fetchAlbumArtwork(album, artist);

      applyCoverArt(node, payload?.artworkUrl100 ?? null);
    })
  );
}

function bindInteractions() {
  const sectionMap = new Map(
    navLinks
      .map((link) => {
        const targetId = link.getAttribute("href")?.replace("#", "");
        if (!targetId) {
          return null;
        }

        const section = document.getElementById(targetId);
        return section ? [section, link] : null;
      })
      .filter(Boolean)
  );

  const setActiveNavLink = (targetLink) => {
    for (const item of navLinks) {
      item.classList.toggle("active", item === targetLink);
    }
  };

  for (const link of navLinks) {
    link.addEventListener("click", () => {
      setActiveNavLink(link);
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visibleEntry) {
          return;
        }

        const activeLink = sectionMap.get(visibleEntry.target);
        if (activeLink) {
          setActiveNavLink(activeLink);
        }
      },
      {
        rootMargin: "-24% 0px -48% 0px",
        threshold: [0.2, 0.35, 0.5, 0.7],
      }
    );

    for (const section of sectionMap.keys()) {
      observer.observe(section);
    }
  }

  for (const pill of filterPills) {
    pill.addEventListener("click", () => {
      for (const item of filterPills) {
        item.classList.remove("active");
      }
      pill.classList.add("active");
      renderReviews(pill.textContent.trim());
    });
  }

  if (featurePrev && featureNext && featuredTrack) {
    featurePrev.addEventListener("click", () => {
      goToFeatured(featuredIndex - 1, "prev");
    });

    featureNext.addEventListener("click", () => {
      goToFeatured(featuredIndex + 1, "next");
    });
  }

  if (featuredPagination) {
    featuredPagination.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) {
        return;
      }

      const { index } = target.dataset;
      if (typeof index === "undefined") {
        return;
      }

      const nextIndex = Number(index);
      const direction = nextIndex < featuredIndex ? "prev" : "next";
      goToFeatured(nextIndex, direction);
    });
  }

  if (featuredStage) {
    featuredStage.setAttribute("tabindex", "0");

    featuredStage.addEventListener(
      "wheel",
      (event) => {
        if (isFeatureAnimating) {
          event.preventDefault();
          return;
        }

        if (Math.abs(event.deltaX) < 15 && Math.abs(event.deltaY) < 15) {
          return;
        }

        event.preventDefault();
        if (event.deltaY > 0 || event.deltaX > 0) {
          goToFeatured(featuredIndex + 1, "next");
        } else {
          goToFeatured(featuredIndex - 1, "prev");
        }
      },
      { passive: false }
    );

    let touchStartX = 0;
    let touchDeltaX = 0;

    featuredStage.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.touches[0]?.clientX ?? 0;
        touchDeltaX = 0;
      },
      { passive: true }
    );

    featuredStage.addEventListener(
      "touchmove",
      (event) => {
        const currentX = event.touches[0]?.clientX ?? touchStartX;
        touchDeltaX = currentX - touchStartX;
      },
      { passive: true }
    );

    featuredStage.addEventListener("touchend", () => {
      if (isFeatureAnimating || Math.abs(touchDeltaX) < 40) {
        return;
      }

      if (touchDeltaX < 0) {
        goToFeatured(featuredIndex + 1, "next");
      } else {
        goToFeatured(featuredIndex - 1, "prev");
      }
    });

    featuredStage.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToFeatured(featuredIndex - 1, "prev");
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goToFeatured(featuredIndex + 1, "next");
      }
    });
  }
}

async function initializePage() {
  renderFeaturedStream();
  renderReviews();
  renderBestNewMusic();
  bindInteractions();
  await hydrateArtwork();
}

initializePage();
