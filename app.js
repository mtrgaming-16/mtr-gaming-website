/* =========================================================
   MTR GAMING-16 — Interactive App Logic
   Zero external dependencies. Reads window.MTR_DATA from data.js.
   ========================================================= */

(() => {
  const DATA = window.MTR_DATA;
  if (!DATA) return;

  const { channel, videos, streams, shorts } = DATA;
  const PAGE_SIZE = 12;

  const state = {
    lang: "ta",
    sort: "views",
    cat: "ALL",
    query: "",
    shown: PAGE_SIZE,
  };

  const I18N = {
    ta: {
      navTop: "அதிக வியூஸ்",
      navLives: "லைவ்ஸ்",
      navVideos: "வீடியோஸ்",
      navShorts: "ஷார்ட்ஸ்",
      navSetup: "PC செட்டப்",
      navSupport: "சப்போர்ட்",
      subscribe: "சப்ஸ்கிரைப்",
      heroBadge: "தமிழ் கேமிங் சேனல் • ETS2 பஸ் & லைவ் ஸ்ட்ரீம்ஸ்",
      heroDesc: "அதிகம் பார்க்கப்பட்ட மாஸ் வீடியோக்கள், தமிழ்நாடு தனியார் & அரசு பஸ் சிமுலேட்டர் லைவ் ரைடுகள், GTA V, ஹாரர் & ஸ்டோரி கேம்ஸ் அனைத்தும் ஒரே இடத்தில்!",
      watchTop: "#1 டாப் வீடியோ பார்க்க",
      browseLives: "482 லைவ்ஸ் பார்க்க",
      statViewsLabel: "மொத்த வியூஸ்",
      statSubsLabel: "சப்ஸ்கிரைபர்ஸ்",
      statLivesLabel: "லைவ் ஸ்ட்ரீம்ஸ்",
      statHoursLabel: "மணிநேர கேமிங்",
      topKicker: "HALL OF FAME",
      topTitle: "அதிக வியூஸ் போன டாப் 10",
      topSub: "நம்ம சேனல்ல ரசிகர்கள் அதிகம் ரசிச்ச டாப் லைவ் ஸ்ட்ரீம்ஸ் & வீடியோக்கள்",
      seeAllLives: "எல்லா லைவ்ஸும் →",
      livesKicker: "🔴 LIVE STREAM ARCHIVE",
      livesTitle: "அனைத்து லைவ் ஸ்ட்ரீம்ஸ்",
      livesSub: (n) => `${n} லைவ் ஸ்ட்ரீம்கள் — அதிக வியூஸ் வாரியாக பார்க்கலாம்`,
      searchPh: "தேடு: MTC, SETC, மதுரை, கொல்லி ஹில்ஸ், Batman...",
      sortViews: "🔥 அதிக வியூஸ்",
      sortRecent: "🆕 புதியவை",
      sortDuration: "⏱ நீளமானவை",
      emptySearch: "தேடிய தலைப்பில் லைவ் எதுவும் கிடைக்கவில்லை.",
      resetFilters: "ஃபில்டரை நீக்கவும்",
      loadMore: "மேலும் லைவ்ஸ் காட்டு",
      videosKicker: "FEATURED UPLOADS",
      videosTitle: "டாப் வீடியோக்கள்",
      videosSub: "DJ மிக்ஸ் பஸ் டிரைவ், ஹாரர் கேம்ப்ளே, GTA V ஹெய்ஸ்ட் & God of War ஹைலைட்ஸ்",
      shortsKicker: "QUICK CLIPS & MASS ENTRIES",
      shortsTitle: "YouTube ஷார்ட்ஸ்",
      shortsSub: "மரண மாஸ் எடிட்ஸ் & தமிழ் பஸ் ரீல்ஸ் — ஸ்வைப் செய்து பாருங்கள்!",
      insightsKicker: "CHANNEL SNAPSHOT",
      insightsTitle: "எந்த கேம் வியூஸ் அதிகம்?",
      insightsSub: "நம்ம சேனல்ல அதிகம் வரவேற்பு பெற்ற கேம் வகைகளின் உண்மையான வியூஸ் விவரம்",
      setupKicker: "THE BEAST",
      setupTitle: "கேமிங் & லைவ் PC செட்டப்",
      setupSub: "தினமும் ஸ்மூத்தான லைவ் ஸ்ட்ரீம் கொடுக்க நான் பயன்படுத்தும் பிசி",
      journeyKicker: "OUR JOURNEY",
      journeyTitle: "மைல்கற்கள்",
      journeySub: "ரசிகர்கள் ஆதரவோடு நம்ம சேனல் வளர்ந்த பயணம்",
      ctaKicker: "JOIN THE CREW",
      ctaTitle: "MTR GAMING ஃபேமிலில இணையுங்க!",
      ctaDesc: "அடுத்த லைவ் ஸ்ட்ரீம் அப்டேட்ஸ், பஸ் மோட்ஸ் மற்றும் கேமிங் சாட்களுக்கு நம்ம சோஷியல் சேனல்களில் ஃபாலோ பண்ணுங்க.",
      footerNote: "© 2026 MTR GAMING-16. எல்லா வீடியோக்களும் மற்றும் லைவ் ஸ்ட்ரீம்களும் அதிகாரப்பூர்வ YouTube சேனலில் இருந்து எடுக்கப்பட்டவை.",
      copyLink: "லிங்க் காப்பி",
      watchOnYt: "YouTube-ல் திறக்க",
      copied: "லிங்க் காப்பி செய்யப்பட்டது!",
      allCat: "எல்லாம்",
      viewsWord: "வியூஸ்",
      mostViewedBadge: "👑 #1 அதிக வியூஸ்",
      spotlightBadge: "🔥 #1 டாப் வீடியோ",
      watchNow: "இப்போது பார்க்க ▶",
      showing: (shown, total) => `${total}-ல் ${shown} லைவ்ஸ் காட்டப்படுகிறது`,
      liveLabel: "LIVE",
      videoLabel: "VIDEO",
      shortLabel: "SHORT",
      updatedPrefix: "புதுப்பிக்கப்பட்டது:",
      supportKicker: "FREE SUPPORT",
      supportTitle: "MTR GAMING-16-க்கு ஆதரவு தாங்க!",
      supportDesc: "சப்ஸ்கிரைப் பண்ணி, லைக் போட்டு, நம்ம வெப்சைட்டை உங்க கேமிங் நண்பர்களோடு ஷேர் பண்றதுதான் எங்களுக்கு கிடைக்கிற மிகப்பெரிய சப்போர்ட்! ❤️",
      supportFreeBtn: "YouTube-ல் சப்ஸ்கிரைப்",
      supportShareBtn: "வெப்சைட் ஷேர் பண்ணு",
      supportShareCopied: "வெப்சைட் லிங்க் காப்பி செய்யப்பட்டது!",
      supportDiscordBtn: "Discord-ல் இணைய",
      supportWhatsappBtn: "WhatsApp சேனல்",
    },
    en: {
      navTop: "Top Hits",
      navLives: "Lives",
      navVideos: "Videos",
      navShorts: "Shorts",
      navSetup: "PC Setup",
      navSupport: "Support",
      subscribe: "Subscribe",
      heroBadge: "TAMIL GAMING HUB • ETS2 BUS & LIVE STREAMS",
      heroDesc: "All the most-viewed videos, Tamil Nadu private & government bus simulator live rides, GTA V, horror, and story-mode campaigns in one home.",
      watchTop: "Watch #1 Most Viewed",
      browseLives: "Browse 482 Lives",
      statViewsLabel: "Total Views",
      statSubsLabel: "Subscribers",
      statLivesLabel: "Live Streams",
      statHoursLabel: "Hours Streamed",
      topKicker: "HALL OF FAME",
      topTitle: "Top 10 Most Viewed",
      topSub: "The fan-favorite live streams and videos that hit the highest views on the channel",
      seeAllLives: "All live streams →",
      livesKicker: "🔴 LIVE STREAM ARCHIVE",
      livesTitle: "All Live Streams",
      livesSub: (n) => `${n} live streams — sorted by most viewed by default`,
      searchPh: "Search: MTC, SETC, Madurai, Kolli Hills, Batman...",
      sortViews: "🔥 Most Viewed",
      sortRecent: "🆕 Latest",
      sortDuration: "⏱ Longest",
      emptySearch: "No live streams matched your search.",
      resetFilters: "Reset Filters",
      loadMore: "Show More Lives",
      videosKicker: "FEATURED UPLOADS",
      videosTitle: "Top Videos",
      videosSub: "DJ mix bus drives, horror playthroughs, GTA V heists & God of War highlights",
      shortsKicker: "QUICK CLIPS & MASS ENTRIES",
      shortsTitle: "YouTube Shorts",
      shortsSub: "Quick mass edits & Tamil bus reels — swipe through the feed!",
      insightsKicker: "CHANNEL SNAPSHOT",
      insightsTitle: "Top Game Categories",
      insightsSub: "Real view distribution across the games played on MTR GAMING-16",
      setupKicker: "THE BEAST",
      setupTitle: "Gaming & Streaming Rig",
      setupSub: "The PC powering daily Tamil livestreams and gameplay uploads",
      journeyKicker: "OUR JOURNEY",
      journeyTitle: "Channel Milestones",
      journeySub: "Growth powered by the MTR Gaming community",
      ctaKicker: "JOIN THE CREW",
      ctaTitle: "Join the MTR Gaming Family!",
      ctaDesc: "Follow the official channels for live stream alerts, ETS2 bus mods, and community chats.",
      footerNote: "© 2026 MTR GAMING-16. All videos and live streams come from the official YouTube channel.",
      copyLink: "Copy Link",
      watchOnYt: "Open on YouTube",
      copied: "Video link copied!",
      allCat: "All",
      viewsWord: "views",
      mostViewedBadge: "👑 #1 MOST VIEWED",
      spotlightBadge: "🔥 #1 TOP VIDEO",
      watchNow: "Watch Now ▶",
      showing: (shown, total) => `Showing ${shown} of ${total} live streams`,
      liveLabel: "LIVE",
      videoLabel: "VIDEO",
      shortLabel: "SHORT",
      updatedPrefix: "Auto-updated:",
      supportKicker: "FREE SUPPORT",
      supportTitle: "Support MTR GAMING-16!",
      supportDesc: "Subscribing, hitting like, and sharing this website with your gaming friends is the biggest support you can give the channel! ❤️",
      supportFreeBtn: "Subscribe on YouTube",
      supportShareBtn: "Share Website",
      supportShareCopied: "Website link copied!",
      supportDiscordBtn: "Join Discord",
      supportWhatsappBtn: "WhatsApp Channel",
    },
  };

  const t = (key) => I18N[state.lang][key];

  // Utility helpers
  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const formatViews = (n) => {
    if (!n) return "—";
    if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
    if (n >= 1000) {
      const k = n / 1000;
      return `${k >= 100 ? Math.round(k) : k.toFixed(1).replace(/\.0$/, "")}K`;
    }
    return n.toLocaleString("en-US");
  };

  const formatDuration = (sec) => {
    if (!sec || sec <= 0) return "";
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = Math.floor(sec % 60);
    if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  const thumbUrl = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  const thumbFallback = (id) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;

  const playSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`;

  const allCombined = [...streams, ...videos].sort((a, b) => b.views - a.views);
  const topVideoOnly = [...videos].sort((a, b) => b.views - a.views);
  const topOverall = allCombined[0];

  // ================= RENDER FUNCTIONS =================

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = I18N[state.lang][key];
      if (typeof val === "string") el.textContent = val;
    });
    const searchEl = document.getElementById("streamSearch");
    if (searchEl) searchEl.placeholder = t("searchPh");

    document.querySelectorAll(".lang-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.lang === state.lang);
    });

    renderHeroFeature();
    renderTopHits();
    renderCategoryChips();
    renderStreams();
    renderVideos();
    renderShorts();
    renderInsights();
    renderSupport();
    renderSyncBadges();
  }

  function renderSyncBadges() {
    const label = channel.lastUpdatedLabel;
    const badge = document.getElementById("syncBadge");
    const syncText = document.getElementById("syncText");
    const footerSync = document.getElementById("footerSync");
    if (label && badge && syncText) {
      badge.hidden = false;
      syncText.textContent = `${t("updatedPrefix")} ${label}`;
    }
    if (label && footerSync) {
      footerSync.textContent = `${t("updatedPrefix")} ${label} • Daily Auto-Sync`;
    }
  }

  function renderSupport() {
    const card = document.getElementById("supportCard");
    if (!card) return;
    card.innerHTML = `
      <div class="support-copy">
        <span class="section-kicker">${t("supportKicker")}</span>
        <h2>${t("supportTitle")}</h2>
        <p>${t("supportDesc")}</p>
        <div class="support-actions">
          <a href="${esc(channel.subscribeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">▶ ${t("supportFreeBtn")}</a>
          <button type="button" class="btn btn-ghost btn-sm" id="shareSiteBtn">🔗 ${t("supportShareBtn")}</button>
          <a href="${esc(channel.socials.discord)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">🎮 ${t("supportDiscordBtn")}</a>
          <a href="${esc(channel.socials.whatsapp)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">💬 ${t("supportWhatsappBtn")}</a>
        </div>
      </div>
    `;
  }

  function renderHeroFeature() {
    const wrap = document.getElementById("heroFeature");
    if (!topOverall || !wrap) return;
    wrap.innerHTML = `
      <article class="hero-card" data-play-id="${esc(topOverall.id)}" data-play-type="${topOverall.type}">
        <div class="hero-card-thumb">
          <span class="crown-badge">${t("mostViewedBadge")}</span>
          <img src="${thumbUrl(topOverall.id)}" alt="${esc(topOverall.title)}" onerror="this.src='${thumbFallback(topOverall.id)}'" />
          <div class="play-orb">${playSvg}</div>
          ${topOverall.duration ? `<span class="duration-badge">${formatDuration(topOverall.duration)}</span>` : ""}
        </div>
        <div class="hero-card-body">
          <h3 class="hero-card-title">${esc(topOverall.title)}</h3>
          <div class="hero-card-meta">
            <span class="views-pill">👁 ${formatViews(topOverall.views)} ${t("viewsWord")}</span>
            <span>${esc(topOverall.cat)}</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderTopHits() {
    const podium = document.getElementById("podiumGrid");
    const board = document.getElementById("leaderboardList");
    if (!podium || !board) return;

    const top3 = allCombined.slice(0, 3);
    podium.innerHTML = top3
      .map(
        (item, idx) => `
      <article class="podium-card ${idx === 0 ? "is-first" : ""}" data-play-id="${esc(item.id)}" data-play-type="${item.type}">
        <div class="card-thumb">
          <span class="type-badge ${item.type === "stream" ? "type-stream" : "type-video"}">${item.type === "stream" ? t("liveLabel") : t("videoLabel")}</span>
          <span class="rank-badge rank-${idx + 1}">#${idx + 1}</span>
          <img src="${thumbUrl(item.id)}" alt="${esc(item.title)}" loading="lazy" onerror="this.src='${thumbFallback(item.id)}'" />
          <div class="play-orb">${playSvg}</div>
          ${item.duration ? `<span class="duration-badge">${formatDuration(item.duration)}</span>` : ""}
        </div>
        <div class="card-body">
          <h3 class="card-title">${esc(item.title)}</h3>
          <div class="card-meta">
            <span class="views-pill">👁 ${formatViews(item.views)} ${t("viewsWord")}</span>
            <span class="cat-tag">${esc(item.cat)}</span>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    const rest = allCombined.slice(3, 10);
    board.innerHTML = rest
      .map(
        (item, idx) => `
      <article class="lb-row" data-play-id="${esc(item.id)}" data-play-type="${item.type}">
        <div class="lb-rank">#${idx + 4}</div>
        <div class="lb-thumb">
          <img src="${thumbFallback(item.id)}" alt="${esc(item.title)}" loading="lazy" />
        </div>
        <div class="lb-info">
          <div class="lb-title">${esc(item.title)}</div>
          <div class="lb-sub">
            <span>${item.type === "stream" ? "🔴 " + t("liveLabel") : "▶ " + t("videoLabel")}</span>
            <span>•</span>
            <span>${esc(item.cat)}</span>
          </div>
        </div>
        <div class="lb-views">
          <strong>${formatViews(item.views)}</strong>
          <span>${t("viewsWord")}</span>
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderCategoryChips() {
    const wrap = document.getElementById("catChips");
    if (!wrap) return;
    const counts = { ALL: streams.length };
    streams.forEach((s) => {
      counts[s.cat] = (counts[s.cat] || 0) + 1;
    });
    const order = ["ALL", ...Object.keys(counts).filter((k) => k !== "ALL").sort((a, b) => counts[b] - counts[a])];

    wrap.innerHTML = order
      .map(
        (c) => `
      <button type="button" class="chip ${state.cat === c ? "active" : ""}" data-cat="${esc(c)}">
        ${esc(c === "ALL" ? t("allCat") : c)}<span class="chip-count">${counts[c]}</span>
      </button>
    `
      )
      .join("");
  }

  function getFilteredStreams() {
    const q = state.query.trim().toLowerCase();
    let list = streams.filter((s) => {
      if (state.cat !== "ALL" && s.cat !== state.cat) return false;
      if (q && !s.title.toLowerCase().includes(q) && !s.cat.toLowerCase().includes(q)) return false;
      return true;
    });

    if (state.sort === "views") {
      list = [...list].sort((a, b) => b.views - a.views || a.recentIdx - b.recentIdx);
    } else if (state.sort === "recent") {
      list = [...list].sort((a, b) => a.recentIdx - b.recentIdx);
    } else if (state.sort === "duration") {
      list = [...list].sort((a, b) => b.duration - a.duration);
    }
    return list;
  }

  function renderStreams() {
    const grid = document.getElementById("streamsGrid");
    const empty = document.getElementById("streamsEmpty");
    const loadWrap = document.getElementById("loadMoreWrap");
    const loadBtn = document.getElementById("loadMoreBtn");
    const note = document.getElementById("showingNote");
    const sub = document.getElementById("livesCountSub");
    if (!grid) return;

    const filtered = getFilteredStreams();
    sub.textContent = I18N[state.lang].livesSub(filtered.length);

    if (filtered.length === 0) {
      grid.innerHTML = "";
      empty.hidden = false;
      loadWrap.hidden = true;
      return;
    }

    empty.hidden = true;
    loadWrap.hidden = false;

    const visible = filtered.slice(0, state.shown);
    grid.innerHTML = visible
      .map(
        (s) => `
      <article class="video-card" data-play-id="${esc(s.id)}" data-play-type="stream">
        <div class="card-thumb">
          <span class="type-badge type-stream">${t("liveLabel")}</span>
          <img src="${thumbUrl(s.id)}" alt="${esc(s.title)}" decoding="async" onerror="this.src='${thumbFallback(s.id)}'" />
          <div class="play-orb">${playSvg}</div>
          ${s.duration ? `<span class="duration-badge">${formatDuration(s.duration)}</span>` : ""}
        </div>
        <div class="card-body">
          <h3 class="card-title">${esc(s.title)}</h3>
          <div class="card-meta">
            <span class="views-pill">👁 ${formatViews(s.views)} ${t("viewsWord")}</span>
            <span class="cat-tag">${esc(s.cat)}</span>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    note.textContent = I18N[state.lang].showing(visible.length, filtered.length);
    loadBtn.hidden = visible.length >= filtered.length;
  }

  function renderVideos() {
    const spot = document.getElementById("videoSpotlight");
    const grid = document.getElementById("videosGrid");
    if (!spot || !grid || topVideoOnly.length === 0) return;

    const top = topVideoOnly[0];
    spot.innerHTML = `
      <article class="spotlight-card" data-play-id="${esc(top.id)}" data-play-type="video">
        <div class="card-thumb">
          <span class="crown-badge">${t("spotlightBadge")}</span>
          <img src="${thumbUrl(top.id)}" alt="${esc(top.title)}" loading="lazy" onerror="this.src='${thumbFallback(top.id)}'" />
          <div class="play-orb">${playSvg}</div>
          ${top.duration ? `<span class="duration-badge">${formatDuration(top.duration)}</span>` : ""}
        </div>
        <div class="spotlight-body">
          <span class="section-kicker kicker-teal">${esc(top.cat)}</span>
          <h3>${esc(top.title)}</h3>
          <div class="spotlight-stats">
            <span class="views-pill">👁 ${formatViews(top.views)} ${t("viewsWord")}</span>
            ${top.duration ? `<span>⏱ ${formatDuration(top.duration)}</span>` : ""}
          </div>
          <div>
            <span class="btn btn-primary btn-sm">${t("watchNow")}</span>
          </div>
        </div>
      </article>
    `;

    grid.innerHTML = topVideoOnly
      .slice(1)
      .map(
        (v) => `
      <article class="video-card" data-play-id="${esc(v.id)}" data-play-type="video">
        <div class="card-thumb">
          <span class="type-badge type-video">${t("videoLabel")}</span>
          <img src="${thumbUrl(v.id)}" alt="${esc(v.title)}" loading="lazy" onerror="this.src='${thumbFallback(v.id)}'" />
          <div class="play-orb">${playSvg}</div>
          ${v.duration ? `<span class="duration-badge">${formatDuration(v.duration)}</span>` : ""}
        </div>
        <div class="card-body">
          <h3 class="card-title">${esc(v.title)}</h3>
          <div class="card-meta">
            <span class="views-pill">👁 ${formatViews(v.views)} ${t("viewsWord")}</span>
            <span class="cat-tag">${esc(v.cat)}</span>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderShorts() {
    const reel = document.getElementById("shortsReel");
    if (!reel) return;
    reel.innerHTML = shorts
      .map(
        (sh) => `
      <article class="short-card" data-play-id="${esc(sh.id)}" data-play-type="short">
        <img src="${thumbUrl(sh.id)}" alt="${esc(sh.title)}" loading="lazy" onerror="this.src='${thumbFallback(sh.id)}'" />
        <div class="play-orb">${playSvg}</div>
        <span class="type-badge type-stream" style="background:rgba(255,170,43,0.92);color:#140f04">${t("shortLabel")}</span>
        <div class="short-caption">${esc(sh.title || "MTR GAMING Short")}</div>
      </article>
    `
      )
      .join("");
  }

  function renderInsights() {
    const wrap = document.getElementById("catBars");
    if (!wrap) return;
    const total = channel.categories.reduce((acc, c) => acc + c.views, 0) || 1;
    wrap.innerHTML = channel.categories
      .map((c) => {
        const pct = Math.max(2, Math.round((c.views / total) * 100));
        return `
        <div class="cat-bar-row">
          <div class="cat-bar-head">
            <span class="cat-bar-name">${esc(c.name)} <small style="color:var(--text-dim);font-weight:500">(${c.count})</small></span>
            <span class="cat-bar-val">${formatViews(c.views)} ${t("viewsWord")} • ${pct}%</span>
          </div>
          <div class="cat-bar-track">
            <div class="cat-bar-fill" style="width:${pct}%"></div>
          </div>
        </div>
      `;
      })
      .join("");
  }

  function renderStaticSections() {
    // Specs
    const specsGrid = document.getElementById("specsGrid");
    if (specsGrid) {
      specsGrid.innerHTML = channel.pcSpecs
        .map(
          (sp) => `
        <div class="spec-card">
          <div class="spec-part">${esc(sp.part)}</div>
          <div class="spec-val">${esc(sp.value)}</div>
          <div class="spec-note">${esc(sp.note)}</div>
        </div>
      `
        )
        .join("");
    }

    // Milestones
    const timeline = document.getElementById("timeline");
    if (timeline) {
      timeline.innerHTML = channel.milestones
        .map(
          (m) => `
        <div class="tl-item">
          <div class="tl-date">${esc(m.date)}</div>
          <h3 class="tl-title">${esc(m.title)}</h3>
          <p class="tl-desc">${esc(m.desc)}</p>
        </div>
      `
        )
        .join("");
    }

    // Socials
    const socialRow = document.getElementById("socialRow");
    if (socialRow) {
      const items = [
        { label: "YouTube", icon: "▶", url: channel.socials.youtube },
        { label: "Instagram", icon: "📸", url: channel.socials.instagram },
        { label: "Discord", icon: "🎮", url: channel.socials.discord },
        { label: "WhatsApp Channel", icon: "💬", url: channel.socials.whatsapp },
        { label: "Facebook", icon: "👍", url: channel.socials.facebook },
      ];
      socialRow.innerHTML = items
        .map(
          (s) => `
        <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" class="social-btn">
          <span>${s.icon}</span><span>${esc(s.label)}</span>
        </a>
      `
        )
        .join("");
    }

    // Real stats
    document.getElementById("statViews").textContent = channel.totalViews;
    document.getElementById("statSubs").textContent = channel.subscribers;
    document.getElementById("statLives").textContent = channel.streamCount;
    document.getElementById("statHours").textContent = `${channel.hoursStreamed.toLocaleString("en-US")}+`;
  }

  // ================= MODAL PLAYER =================
  const modal = document.getElementById("videoModal");
  const playerFrame = document.getElementById("playerFrame");
  const modalTitle = document.getElementById("modalTitle");
  const modalMetaText = document.getElementById("modalMetaText");
  const modalBadges = document.getElementById("modalBadges");
  const openYtBtn = document.getElementById("openYtBtn");
  const copyLinkBtn = document.getElementById("copyLinkBtn");

  let activeItemUrl = "";

  function findItem(id, type) {
    if (type === "short") return shorts.find((x) => x.id === id);
    if (type === "video") return videos.find((x) => x.id === id);
    return streams.find((x) => x.id === id) || videos.find((x) => x.id === id) || shorts.find((x) => x.id === id);
  }

  function openPlayer(id, type) {
    const item = findItem(id, type);
    if (!item) return;

    activeItemUrl =
      type === "short"
        ? `https://www.youtube.com/shorts/${item.id}`
        : `https://www.youtube.com/watch?v=${item.id}`;

    playerFrame.innerHTML = `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(item.id)}?autoplay=1&rel=0" title="${esc(item.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    modalTitle.textContent = item.title || "MTR GAMING-16";

    const badgeType = item.type === "stream" ? t("liveLabel") : item.type === "short" ? t("shortLabel") : t("videoLabel");
    modalBadges.innerHTML = `
      <span class="modal-pill ${item.type === "stream" ? "is-live" : ""}">${badgeType}</span>
      ${item.cat ? `<span class="modal-pill">${esc(item.cat)}</span>` : ""}
    `;

    const parts = [];
    if (item.views) parts.push(`👁 ${formatViews(item.views)} ${t("viewsWord")}`);
    if (item.duration) parts.push(`⏱ ${formatDuration(item.duration)}`);
    modalMetaText.textContent = parts.join("   •   ") || "@Mtrgaming-16";
    openYtBtn.href = activeItemUrl;

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closePlayer() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    playerFrame.innerHTML = "";
    document.body.style.overflow = "";
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  // ================= EVENT WIRING =================
  document.addEventListener("click", (e) => {
    const playable = e.target.closest("[data-play-id]");
    if (playable) {
      openPlayer(playable.dataset.playId, playable.dataset.playType);
      return;
    }

    const catBtn = e.target.closest("[data-cat]");
    if (catBtn) {
      state.cat = catBtn.dataset.cat;
      state.shown = PAGE_SIZE;
      renderCategoryChips();
      renderStreams();
      return;
    }

    const sortBtn = e.target.closest(".sort-btn");
    if (sortBtn) {
      state.sort = sortBtn.dataset.sort;
      state.shown = PAGE_SIZE;
      document.querySelectorAll(".sort-btn").forEach((b) => b.classList.toggle("active", b === sortBtn));
      renderStreams();
      return;
    }

    if (e.target.closest("#shareSiteBtn")) {
      navigator.clipboard?.writeText(window.location.href).then(
        () => showToast(t("supportShareCopied")),
        () => showToast(window.location.href)
      );
    }
  });

  document.getElementById("watchTopBtn").addEventListener("click", () => {
    if (topOverall) openPlayer(topOverall.id, topOverall.type);
  });

  document.getElementById("loadMoreBtn").addEventListener("click", () => {
    state.shown += PAGE_SIZE;
    renderStreams();
  });

  const searchInput = document.getElementById("streamSearch");
  const clearBtn = document.getElementById("clearSearch");
  let searchTimer;
  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    clearBtn.hidden = !searchInput.value;
    searchTimer = setTimeout(() => {
      state.query = searchInput.value;
      state.shown = PAGE_SIZE;
      renderStreams();
    }, 120);
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    state.query = "";
    clearBtn.hidden = true;
    state.shown = PAGE_SIZE;
    renderStreams();
    searchInput.focus();
  });

  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    state.cat = "ALL";
    state.query = "";
    state.sort = "views";
    state.shown = PAGE_SIZE;
    searchInput.value = "";
    clearBtn.hidden = true;
    document.querySelectorAll(".sort-btn").forEach((b) => b.classList.toggle("active", b.dataset.sort === "views"));
    renderCategoryChips();
    renderStreams();
  });

  document.getElementById("langToggle").addEventListener("click", () => {
    state.lang = state.lang === "ta" ? "en" : "ta";
    applyLanguage();
  });

  document.getElementById("modalClose").addEventListener("click", closePlayer);
  document.getElementById("modalBackdrop").addEventListener("click", closePlayer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closePlayer();
  });

  copyLinkBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(activeItemUrl);
      showToast(t("copied"));
    } catch {
      showToast(activeItemUrl);
    }
  });

  // Shorts reel arrows
  const reel = document.getElementById("shortsReel");
  document.getElementById("reelPrev").addEventListener("click", () => reel.scrollBy({ left: -460, behavior: "smooth" }));
  document.getElementById("reelNext").addEventListener("click", () => reel.scrollBy({ left: 460, behavior: "smooth" }));

  // Mobile nav
  const menuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    })
  );

  // Sticky navbar elevation
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => navbar.classList.toggle("scrolled", window.scrollY > 30), { passive: true });

  // Init
  renderStaticSections();
  applyLanguage();
})();
