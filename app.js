/**
 * POE 2 流亡黯道 職業流派百科 v3.0 — 全新從零重寫主程式
 * 嚴格對齊 data.js 真實欄位，每個區塊獨立容錯，完整支援電腦與手機 PWA
 */
import {
  CLASSES_META,
  ASCENDANCY_STATS,
  WEAPON_STATS,
  SPIRIT_STATS,
  POPULAR_UNIQUES,
  POPULAR_KEYSTONES,
  BUILDS_DATA,
  BUILD_VIDEOS,
  OFFICIAL_NEWS,
  RELEASE_NOTES_DIFF,
  STARTER_WEAPON_PICKS,
  STARTER_QUICK_GUIDE
} from "./data.js?v=3.0.0";
import { CLASS_ART_MAP, getBuildIconKey, renderOfficialSkillIcon } from "./official-icons.js?v=3.0.0";
import { buildSkillRecommendation } from "./skill-guide.js?v=3.0.0";
import { QUICK_QUESTIONS, askGameAdvisor, getSavedApiKey, saveApiKey } from "./qa-engine.js?v=3.0.0";
import { mountPassiveTreeViewer, loadTreeData, drawGameTreeBackdrop, traceTreeEdge } from "./tree-viewer.js?v=3.0.0";
import { createPassiveTreePlanner, getPlannerCodeFromUrl } from "./tree-planner.js?v=3.0.0";

const GALLOWS_CHARACTERS = [
  { id: "sorceress", label: "女術者", left: 20.6, width: 9.4, classes: ["女術者", "德魯伊"], desc: "元素法系與自然圖騰起點" },
  { id: "warrior", label: "戰士", left: 30.8, width: 10.2, classes: ["戰士", "德魯伊"], desc: "純力量重擊與先祖圖騰起點" },
  { id: "ranger", label: "遊俠", left: 41.4, width: 8.8, classes: ["遊俠", "女獵人"], desc: "純敏捷弓箭與閃電長矛起點" },
  { id: "witch", label: "女巫", left: 51.4, width: 8.8, classes: ["女巫", "女術者"], desc: "純智慧獄火召喚與混沌起點" },
  { id: "mercenary", label: "傭兵", left: 61.0, width: 9.4, classes: ["傭兵", "決鬥者"], desc: "力敏十字弓與雙手劍起點" },
  { id: "monk", label: "僧侶", left: 70.8, width: 9.4, classes: ["僧侶", "暗影刺客"], desc: "敏智細杖連招與陷阱刺客起點" }
];

const state = {
  view: "home",
  classFilter: "ALL",
  search: "",
  tier: "all",
  budget: "all",
  sortBy: "popularity",
  compareIds: [],
  activeGallowsId: null
};

let plannerCtrl = null;
let activeTreeCleanup = null;
let updateBackdropClass = null;

function $(id) {
  return document.getElementById(id);
}

function zhOnly(text = "") {
  return String(text)
    .replace(/（[A-Za-z0-9\s':+\-/.&]+）/g, "")
    .replace(/\([A-Za-z0-9\s':+\-/.&]+\)/g, "")
    .trim();
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatBold(str = "") {
  return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function tierBadgeClass(tier = "") {
  if (tier === "S+") return "tier-Sp";
  if (tier === "S") return "tier-S";
  if (tier === "A+") return "tier-Ap";
  return "tier-A";
}

function metricColor(v) {
  if (v >= 92) return "#34d399";
  if (v >= 82) return "#f6cd76";
  return "#38bdf8";
}

function getClassStats(clsName) {
  const builds = BUILDS_DATA.filter((b) => b.baseClass === clsName);
  const ascList = ASCENDANCY_STATS.filter((a) => a.baseClass === clsName);
  const pct =
    ascList.reduce((s, a) => s + (Number(a.pct) || 0), 0) ||
    builds.reduce((s, b) => s + (Number(b.popularity) || 0), 0);
  const ascNames = Array.from(new Set([...ascList.map((a) => a.name), ...builds.map((b) => b.ascendancy)]));
  return { builds, pct, ascNames };
}

// ==================== 視圖切換 ====================
function switchView(viewName) {
  state.view = viewName;
  document.querySelectorAll(".nav-btn, .mob-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  document.querySelectorAll(".view").forEach((sec) => {
    sec.classList.toggle("active", sec.id === `view-${viewName}`);
  });
  if (viewName === "planner" && plannerCtrl) {
    plannerCtrl.ensureReady().then(() => plannerCtrl.resize());
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==================== 視圖 1：總覽首頁 ====================
function renderHomeNews() {
  const el = $("homeNewsList");
  if (!el) return;
  el.innerHTML = OFFICIAL_NEWS.map(
    (n) => `
      <div class="news-mini-item" data-open-news="news">
        <div class="news-mini-meta">
          <span class="news-mini-tag">${n.tag}</span>
          <span>${n.date}</span>
        </div>
        <div class="news-mini-title">${n.title}</div>
      </div>
    `
  ).join("");
  el.querySelectorAll("[data-open-news]").forEach((node) => {
    node.addEventListener("click", () => openNewsModal("news"));
  });
}

function selectGallowsChar(charId) {
  state.activeGallowsId = charId;
  const char = GALLOWS_CHARACTERS.find((c) => c.id === charId);
  if (!char) return;

  document.querySelectorAll(".gallows-spot, .gallows-pick-btn").forEach((el) => {
    el.classList.toggle("active", el.dataset.gid === charId);
  });

  if (updateBackdropClass) updateBackdropClass(char.label);

  const box = $("gallowsBranchBox");
  if (!box) return;
  box.hidden = false;
  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
      <div>
        <strong style="color:var(--gold-hi);font-size:0.96rem;">${char.label} 起點延伸職業</strong>
        <span style="margin-left:8px;font-size:0.82rem;color:var(--text-2);">${char.desc}</span>
      </div>
      <button type="button" class="btn-ghost-sm" id="closeGallowsBranch">收合</button>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;">
      ${char.classes
        .map((clsName) => {
          const info = getClassStats(clsName);
          return `
            <button type="button" class="btn-secondary" data-enter-cls="${clsName}" style="display:inline-flex;align-items:center;gap:8px;">
              <img src="${CLASS_ART_MAP[clsName] || ""}" alt="${clsName}" style="width:24px;height:24px;border-radius:6px;object-fit:cover;" />
              <span>進入「${clsName}」專區（${info.builds.length} 套流派）→</span>
            </button>
          `;
        })
        .join("")}
    </div>
  `;

  $("closeGallowsBranch")?.addEventListener("click", () => {
    box.hidden = true;
    state.activeGallowsId = null;
    document.querySelectorAll(".gallows-spot, .gallows-pick-btn").forEach((el) => el.classList.remove("active"));
  });

  box.querySelectorAll("[data-enter-cls]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.classFilter = btn.dataset.enterCls;
      renderBuildsView();
      switchView("builds");
    });
  });
}

function renderGallows() {
  const spots = $("gallowsHotspots");
  const mobilePicks = $("gallowsMobilePicks");
  if (spots) {
    spots.innerHTML = GALLOWS_CHARACTERS.map(
      (c) => `
        <button type="button" class="gallows-spot" data-gid="${c.id}" style="left:${c.left}%;width:${c.width}%;" aria-label="${c.label}">
          <span class="gallows-spot-lbl">${c.label}</span>
        </button>
      `
    ).join("");
    spots.querySelectorAll("[data-gid]").forEach((btn) => {
      btn.addEventListener("click", () => selectGallowsChar(btn.dataset.gid));
    });
  }

  if (mobilePicks) {
    mobilePicks.innerHTML = GALLOWS_CHARACTERS.map(
      (c) => `
        <button type="button" class="gallows-pick-btn" data-gid="${c.id}">
          <img src="${CLASS_ART_MAP[c.label] || ""}" alt="${c.label}" />
          <span>${c.label}</span>
        </button>
      `
    ).join("");
    mobilePicks.querySelectorAll("[data-gid]").forEach((btn) => {
      btn.addEventListener("click", () => selectGallowsChar(btn.dataset.gid));
    });
  }
}

function renderClassGrid() {
  const grid = $("classGrid");
  if (!grid) return;
  grid.innerHTML = CLASSES_META.map((c) => {
    const clsName = c.id;
    const { builds, pct, ascNames } = getClassStats(clsName);
    return `
      <button type="button" class="class-card" data-enter-class="${clsName}">
        <div class="class-card-top">
          <img src="${CLASS_ART_MAP[clsName] || ""}" alt="${clsName}" class="avatar" />
          <div>
            <div class="class-card-name">${clsName}</div>
            <div class="class-card-pct">${pct.toFixed(1)}% 市佔</div>
          </div>
        </div>
        <div class="class-card-ascs">
          ${ascNames.map((a) => `<span class="chip">${a}</span>`).join("")}
        </div>
        <div class="class-card-foot">
          <span>${builds.length} 套流派</span>
          <span>查看全部 →</span>
        </div>
      </button>
    `;
  }).join("");

  grid.querySelectorAll("[data-enter-class]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.classFilter = btn.dataset.enterClass;
      renderBuildsView();
      switchView("builds");
    });
  });
}

function renderStarterSection() {
  const grid = $("starterGrid");
  if (grid) {
    grid.innerHTML = STARTER_WEAPON_PICKS.map(
      (item) => `
        <article class="starter-card">
          <span class="tag-amber" style="align-self:flex-start;">${item.badge}</span>
          <div class="starter-head">
            <img src="${CLASS_ART_MAP[item.baseClass] || ""}" alt="${item.baseClass}" class="avatar" />
            <div>
              <div class="starter-meta">${item.baseClass} → <strong>${item.ascendancy}</strong></div>
              <h3 class="starter-title">${item.buildTitle}</h3>
            </div>
          </div>
          <div class="weapon-box">
            <strong>⚔ 優先武器：${item.weaponType}</strong>
            <span>${item.weaponFocus}</span>
          </div>
          <ol class="step-list">
            ${item.earlySteps
              .map((st, i) => `<li><span class="step-num">${i + 1}</span><span>${st}</span></li>`)
              .join("")}
          </ol>
          <div class="gem-row">
            ${item.coreSupports.map((s) => `<span class="gem gem-${s.color}">${s.name}</span>`).join("")}
          </div>
          <p class="starter-reason">${item.reason}</p>
          <button type="button" class="btn-secondary" data-open-build="${item.buildId}">
            查看完整三階段點法與天賦樹 →
          </button>
        </article>
      `
    ).join("");
    grid.querySelectorAll("[data-open-build]").forEach((btn) => {
      btn.addEventListener("click", () => openBuildModal(btn.dataset.openBuild));
    });
  }

  const qp = $("quickPickBar");
  if (qp) {
    qp.innerHTML = STARTER_QUICK_GUIDE.map(
      (row) => `
        <div class="qp-row">
          <span class="qp-lbl">${row.label}：</span>
          ${row.picks
            .map((p) => `<button type="button" class="btn-ghost-sm" data-open-build="${p.buildId}">${p.text} ↗</button>`)
            .join("")}
        </div>
      `
    ).join("");
    qp.querySelectorAll("[data-open-build]").forEach((btn) => {
      btn.addEventListener("click", () => openBuildModal(btn.dataset.openBuild));
    });
  }
}

// ==================== 視圖 2：流派排行統計表 ====================
function renderClassFilterGrid() {
  const el = $("classFilterGrid");
  if (!el) return;
  el.innerHTML = [
    `
      <button type="button" class="cls-filter-btn ${state.classFilter === "ALL" ? "active" : ""}" data-cls="ALL">
        <span style="width:38px;height:38px;display:grid;place-items:center;border-radius:8px;background:rgba(255,255,255,0.06);font-size:1.1rem;">✦</span>
        <span>全部職業</span>
      </button>
    `,
    ...CLASSES_META.map((c) => {
      const clsName = c.id;
      return `
        <button type="button" class="cls-filter-btn ${state.classFilter === clsName ? "active" : ""}" data-cls="${clsName}">
          <img src="${CLASS_ART_MAP[clsName] || ""}" alt="${clsName}" />
          <span>${clsName}</span>
        </button>
      `;
    })
  ].join("");

  el.querySelectorAll("[data-cls]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.classFilter = btn.dataset.cls;
      renderBuildsView();
    });
  });
}

function getFilteredBuilds() {
  const q = state.search.trim().toLowerCase();
  const list = BUILDS_DATA.filter((b) => {
    if (state.classFilter !== "ALL" && b.baseClass !== state.classFilter) return false;
    if (state.tier !== "all" && b.tier !== state.tier) return false;
    if (state.budget !== "all" && b.budget !== state.budget) return false;
    if (q) {
      const hay = [
        b.name,
        b.baseClass,
        b.ascendancy,
        b.damageType,
        b.mainSkill?.name || "",
        ...(b.gear || []).map((g) => g.name)
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  list.sort((a, b) => {
    if (state.sortBy === "popularity") return (b.popularity || 0) - (a.popularity || 0);
    return (b.ratings?.[state.sortBy] || 0) - (a.ratings?.[state.sortBy] || 0);
  });
  return list;
}

function renderBuildsView() {
  if (updateBackdropClass) updateBackdropClass(state.classFilter);
  renderClassFilterGrid();

  const list = getFilteredBuilds();
  const titleEl = $("buildsTitle");
  if (titleEl) {
    titleEl.textContent =
      state.classFilter === "ALL" ? "全職業熱門流派統計排行" : `${state.classFilter} 專區 — 全昇華流派排行`;
  }
  const countEl = $("resultCountText");
  if (countEl) countEl.textContent = `共顯示 ${list.length} 套流派`;

  const container = $("buildsList");
  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = `<div class="glass-card" style="text-align:center;color:var(--text-2);">查無符合條件的流派，請調整關鍵字或點擊「重置篩選」。</div>`;
    return;
  }

  const maxPop = Math.max(...BUILDS_DATA.map((b) => b.popularity || 0), 1);

  container.innerHTML = list
    .map((b, idx) => {
      const isSel = state.compareIds.includes(b.id);
      const video = BUILD_VIDEOS[b.id];
      const mainSkill = zhOnly(b.mainSkill?.name || "");
      const subSkill = b.secondarySkills?.[0] ? zhOnly(b.secondarySkills[0].name) : "-";
      const popPct = Math.min(100, ((b.popularity || 0) / maxPop) * 100);
      const cs = b.ratings?.clearSpeed ?? 80;
      const bs = b.ratings?.bossing ?? 80;
      const sv = b.ratings?.survivability ?? 80;

      return `
        <article class="build-row ${isSel ? "selected" : ""}">
          <div class="rank-box">
            <span class="rank-num">#${state.classFilter === "ALL" ? b.rank : idx + 1}</span>
            <span class="tier ${tierBadgeClass(b.tier)}">${b.tier}</span>
          </div>

          <div class="build-info" data-open-build="${b.id}">
            <div class="build-name">${b.name}</div>
            <div class="build-tags">
              <span class="chip">${b.baseClass} • ${b.ascendancy}</span>
              <span class="chip">${b.damageType}</span>
              <span class="chip">造價：${b.budget}</span>
            </div>
          </div>

          <div class="skill-col">
            ${renderOfficialSkillIcon(getBuildIconKey(b.id), 38, "notable")}
            <div>
              <div class="skill-name">${mainSkill}</div>
              <div class="skill-sub">搭配：${subSkill}</div>
            </div>
          </div>

          <div class="metrics-grid">
            <div class="metric-cell">
              <span class="metric-lbl">使用率</span>
              <span class="metric-val text-gold">${(b.popularity || 0).toFixed(1)}%</span>
              <div class="mini-bar"><div style="width:${popPct}%;background:#f6cd76;"></div></div>
            </div>
            <div class="metric-cell">
              <span class="metric-lbl">清怪效率</span>
              <span class="metric-val">${cs}</span>
              <div class="mini-bar"><div style="width:${cs}%;background:${metricColor(cs)};"></div></div>
            </div>
            <div class="metric-cell">
              <span class="metric-lbl">打王爆發</span>
              <span class="metric-val">${bs}</span>
              <div class="mini-bar"><div style="width:${bs}%;background:${metricColor(bs)};"></div></div>
            </div>
            <div class="metric-cell">
              <span class="metric-lbl">存活機率</span>
              <span class="metric-val">${sv}</span>
              <div class="mini-bar"><div style="width:${sv}%;background:${metricColor(sv)};"></div></div>
            </div>
          </div>

          <div class="row-acts">
            <button type="button" class="btn-gold-sm" data-open-build="${b.id}">查看攻略詳情</button>
            <div class="row-sub-acts">
              ${video ? `<a href="${video.url}" target="_blank" rel="noopener noreferrer" class="yt-btn">▶ 影片</a>` : ""}
              <button type="button" class="btn-ghost-sm" style="flex:1;" data-toggle-cmp="${b.id}">
                ${isSel ? "✓ 已選" : "+ 比較"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  container.querySelectorAll("[data-open-build]").forEach((el) => {
    el.addEventListener("click", () => openBuildModal(el.dataset.openBuild));
  });
  container.querySelectorAll("[data-toggle-cmp]").forEach((btn) => {
    btn.addEventListener("click", () => toggleCompare(btn.dataset.toggleCmp));
  });
}

// ==================== 並排比較 ====================
function toggleCompare(id) {
  const idx = state.compareIds.indexOf(id);
  if (idx >= 0) state.compareIds.splice(idx, 1);
  else {
    if (state.compareIds.length >= 2) state.compareIds.shift();
    state.compareIds.push(id);
  }
  const bar = $("compareBar");
  const txt = $("compareBarText");
  const btn = $("startCompareBtn");
  if (bar) bar.hidden = state.compareIds.length === 0;
  if (txt) txt.textContent = `已選擇 ${state.compareIds.length} / 2 個流派比較`;
  if (btn) btn.disabled = state.compareIds.length < 2;
  renderBuildsView();
}

function openCompareModal() {
  const [a, b] = state.compareIds.map((id) => BUILDS_DATA.find((x) => x.id === id));
  if (!a || !b) return;
  const body = $("compareModalBody");
  if (!body) return;
  body.innerHTML = `
    <h2 style="margin:0 0 14px;">流派並排對比</h2>
    <div class="diff-grid">
      ${[a, b]
        .map(
          (x) => `
            <div class="glass-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <h3 style="margin:0;">${x.name}</h3>
                <span class="tier ${tierBadgeClass(x.tier)}">${x.tier}</span>
              </div>
              <p style="margin:0 0 12px;color:var(--text-2);font-size:0.84rem;">${x.baseClass} • ${x.ascendancy} • 造價：${x.budget}</p>
              <div class="metrics-grid" style="grid-template-columns:repeat(2,1fr);margin-bottom:12px;">
                <div class="metric-cell"><span class="metric-lbl">使用率</span><span class="metric-val text-gold">${(x.popularity || 0).toFixed(1)}%</span></div>
                <div class="metric-cell"><span class="metric-lbl">清怪效率</span><span class="metric-val">${x.ratings?.clearSpeed ?? "-"} / 100</span></div>
                <div class="metric-cell"><span class="metric-lbl">打王爆發</span><span class="metric-val">${x.ratings?.bossing ?? "-"} / 100</span></div>
                <div class="metric-cell"><span class="metric-lbl">存活機率</span><span class="metric-val">${x.ratings?.survivability ?? "-"} / 100</span></div>
              </div>
              <div style="font-size:0.84rem;color:var(--text-2);">
                <div><strong>主打技能：</strong>${zhOnly(x.mainSkill?.name || "")}</div>
                <div style="margin-top:6px;"><strong>簡介：</strong>${x.summary}</div>
              </div>
            </div>
          `
        )
        .join("")}
    </div>
  `;
  $("compareModal").hidden = false;
  document.body.style.overflow = "hidden";
}

// ==================== 流派詳情 Modal ====================
function openBuildModal(buildId) {
  const b = BUILDS_DATA.find((x) => x.id === buildId);
  if (!b) return;
  const guide = buildSkillRecommendation(b);
  const video = BUILD_VIDEOS[b.id];
  const body = $("buildModalBody");
  if (!body) return;

  body.innerHTML = `
    <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
      <img src="${CLASS_ART_MAP[b.baseClass] || ""}" alt="${b.baseClass}" class="avatar" style="width:56px;height:56px;" />
      <div style="flex:1;min-width:200px;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
          <span class="tier ${tierBadgeClass(b.tier)}">${b.tier}</span>
          <span class="chip">${b.baseClass} → ${b.ascendancy}</span>
          <span class="chip">使用率 ${(b.popularity || 0).toFixed(1)}%</span>
          <span class="chip">造價：${b.budget}</span>
        </div>
        <h2 style="margin:0;font-size:1.34rem;">${b.name}</h2>
      </div>
      ${
        video
          ? `<a href="${video.url}" target="_blank" rel="noopener noreferrer" class="yt-btn" style="flex:0 0 auto;padding:8px 14px;">▶ 觀看 YouTube 實戰展示 ↗</a>`
          : ""
      }
    </div>
    <p style="margin:12px 0 0;color:var(--text-2);font-size:0.9rem;">${b.summary}</p>

    <div class="modal-tabs">
      <button type="button" class="mtab-btn active" data-mtab="guide">技能點法推薦</button>
      <button type="button" class="mtab-btn" data-mtab="tree">天賦樹與昇華</button>
      <button type="button" class="mtab-btn" data-mtab="gear">裝備與詞綴</button>
    </div>

    <!-- 分頁 1：技能點法推薦 -->
    <div class="mtab-panel active" id="mtab-guide">
      <h3 class="card-h3">三階段練等與轉型路線</h3>
      <div class="stage-grid">
        ${guide.stages
          .map(
            (st) => `
              <div class="stage-card">
                <span class="tag-amber">${st.level}</span>
                <h4>${st.phase}</h4>
                <p style="margin:0 0 8px;">${st.skillSetup}</p>
                <div style="font-size:0.78rem;color:var(--text-2);"><strong>核心連線：</strong>${st.links}</div>
              </div>
            `
          )
          .join("")}
      </div>

      <h3 class="card-h3">主打技能與 5 輔助連線</h3>
      <div class="glass-card" style="margin-bottom:14px;padding:14px;">
        <div style="font-weight:800;font-size:1rem;color:var(--gold-hi);margin-bottom:8px;">${zhOnly(b.mainSkill?.name || "")}</div>
        <div class="gem-row">
          ${(b.mainSkill?.supports || [])
            .map((s) => `<span class="gem gem-${s.color}">${zhOnly(s.name)} (${s.adopt}%)</span>`)
            .join("")}
        </div>
      </div>

      <h3 class="card-h3">實戰連招順序</h3>
      <ol class="step-list">
        ${guide.rotation
          .map((r, i) => `<li><span class="step-num">${i + 1}</span><span><strong>${r.title}：</strong>${r.detail}</span></li>`)
          .join("")}
      </ol>
    </div>

    <!-- 分頁 2：官方互動天賦樹與昇華 -->
    <div class="mtab-panel" id="mtab-tree">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h3 class="card-h3" style="margin:0;">官方 4,893 節點互動天賦樹（含圓弧與自選屬性建議）</h3>
        <button type="button" class="btn-gold-sm" id="openInPlannerBtn">✦ 匯入天賦模擬器自訂與分享 →</button>
      </div>
      <div id="modalTreeMount"></div>

      <h3 class="card-h3" style="margin-top:18px;">昇華試煉點法順序（1 → 4）</h3>
      <div class="gear-grid">
        ${(b.ascendancyOrder || [])
          .map(
            (a) => `
              <div class="gear-card">
                <span class="tag-amber">第 ${a.step} 昇華</span>
                <div style="font-weight:700;margin-top:6px;">${zhOnly(a.name)}</div>
                <p style="margin:4px 0 0;font-size:0.83rem;color:var(--text-2);">${a.desc}</p>
              </div>
            `
          )
          .join("")}
      </div>
    </div>

    <!-- 分頁 3：裝備與詞綴 -->
    <div class="mtab-panel" id="mtab-gear">
      <div class="gear-grid">
        ${(b.gear || [])
          .map(
            (g) => `
              <div class="gear-card">
                <div style="display:flex;justify-content:space-between;font-size:0.76rem;color:var(--text-3);margin-bottom:4px;">
                  <span>${g.slot}</span>
                  <span>採納率 ${g.adopt}%</span>
                </div>
                <div class="${g.rarity === "unique" ? "rarity-unique" : "rarity-rare"}">${g.name}</div>
                <ul>${(g.affixes || []).map((af) => `<li>${af}</li>`).join("")}</ul>
              </div>
            `
          )
          .join("")}
      </div>
    </div>
  `;

  let treeMounted = false;
  const tabs = body.querySelectorAll(".mtab-btn");
  const panels = body.querySelectorAll(".mtab-panel");
  tabs.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = btn.dataset.mtab;
      tabs.forEach((t) => t.classList.toggle("active", t === btn));
      panels.forEach((p) => p.classList.toggle("active", p.id === `mtab-${target}`));
      if (target === "tree" && !treeMounted) {
        treeMounted = true;
        if (activeTreeCleanup) {
          activeTreeCleanup();
          activeTreeCleanup = null;
        }
        activeTreeCleanup = await mountPassiveTreeViewer(body.querySelector("#modalTreeMount"), b);
      }
    });
  });

  body.querySelector("#openInPlannerBtn")?.addEventListener("click", async () => {
    closeBuildModal();
    switchView("planner");
    if (plannerCtrl) await plannerCtrl.loadBuildTemplate(b.id);
  });

  $("buildModal").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeBuildModal() {
  $("buildModal").hidden = true;
  document.body.style.overflow = "";
  if (activeTreeCleanup) {
    activeTreeCleanup();
    activeTreeCleanup = null;
  }
}

// ==================== 官方最新消息與版本差異 Modal ====================
function openNewsModal(tab = "news") {
  const body = $("newsModalBody");
  if (!body) return;
  body.innerHTML = `
    <h2 style="margin:0 0 4px;">官方最新消息 &amp; v1.0 版本差異</h2>
    <p style="margin:0;color:var(--text-2);font-size:0.86rem;">GGG 官方最新公告與 0.4/0.5 EA → v1.0.0 正式版重點改動對照</p>

    <div class="modal-tabs">
      <button type="button" class="mtab-btn ${tab === "news" ? "active" : ""}" data-ntab="news">官方最新消息（${OFFICIAL_NEWS.length}）</button>
      <button type="button" class="mtab-btn ${tab === "diff" ? "active" : ""}" data-ntab="diff">版本差異 Release Notes</button>
    </div>

    <div class="mtab-panel ${tab === "news" ? "active" : ""}" id="ntab-news">
      <div class="info-card-list">
        ${OFFICIAL_NEWS.map(
          (n) => `
            <article class="info-card">
              <div class="news-mini-meta"><span class="news-mini-tag">${n.tag}</span><span>${n.date}</span></div>
              <h3 style="margin:4px 0 6px;font-size:1rem;">${n.title}</h3>
              <p class="info-card-desc" style="margin-bottom:10px;">${n.summary}</p>
              <a href="${n.url}" target="_blank" rel="noopener noreferrer" class="link-btn">${n.urlLabel}</a>
            </article>
          `
        ).join("")}
      </div>
    </div>

    <div class="mtab-panel ${tab === "diff" ? "active" : ""}" id="ntab-diff">
      <div class="info-card-list">
        ${RELEASE_NOTES_DIFF.map(
          (d) => `
            <article class="info-card">
              <div class="info-card-top">
                <strong style="font-size:0.95rem;">${d.category}</strong>
                <span class="tag-amber">${d.badge}</span>
              </div>
              <div class="diff-grid">
                <div class="diff-col">
                  <div style="font-size:0.72rem;color:var(--text-3);font-weight:700;margin-bottom:3px;">先前版本（0.4 / 0.5 EA）</div>
                  <div>${d.before}</div>
                </div>
                <div class="diff-col after">
                  <div style="font-size:0.72rem;color:var(--gold-hi);font-weight:700;margin-bottom:3px;">最新版本（v1.0.0 正式版）</div>
                  <div>${d.after}</div>
                </div>
              </div>
            </article>
          `
        ).join("")}
      </div>
      <div style="margin-top:14px;text-align:center;">
        <a href="https://www.pathofexile.com/forum/view-thread/4023062" target="_blank" rel="noopener noreferrer" class="link-btn">
          ✦ 前往官方論壇檢視完整 v1.0.0 Patch Notes ↗
        </a>
      </div>
    </div>
  `;

  const tabs = body.querySelectorAll("[data-ntab]");
  const panels = body.querySelectorAll(".mtab-panel");
  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.toggle("active", t === btn));
      panels.forEach((p) => p.classList.toggle("active", p.id === `ntab-${btn.dataset.ntab}`));
    });
  });

  $("newsModal").hidden = false;
  document.body.style.overflow = "hidden";
}

// ==================== 視圖 3：天梯數據分析 ====================
function renderAnalytics() {
  const maxAsc = Math.max(...ASCENDANCY_STATS.map((x) => x.pct || 0), 1);
  if ($("ascChart")) {
    $("ascChart").innerHTML = ASCENDANCY_STATS.slice(0, 10)
      .map(
        (a) => `
          <div class="bar-row">
            <span>${a.name}</span>
            <div class="bar-track"><div class="bar-fill" style="width:${((a.pct || 0) / maxAsc) * 100}%"></div></div>
            <span class="bar-pct">${(a.pct || 0).toFixed(1)}%</span>
          </div>
        `
      )
      .join("");
  }

  const maxW = Math.max(...WEAPON_STATS.map((x) => x.pct || 0), 1);
  if ($("weaponChart")) {
    $("weaponChart").innerHTML = WEAPON_STATS.map(
      (w) => `
        <div class="bar-row">
          <span>${zhOnly(w.name)}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${((w.pct || 0) / maxW) * 100}%;background:linear-gradient(90deg,#0284c7,#38bdf8);"></div></div>
          <span class="bar-pct" style="color:var(--sky);">${(w.pct || 0).toFixed(1)}%</span>
        </div>
      `
    ).join("");
  }

  const maxSp = Math.max(...SPIRIT_STATS.map((x) => x.pct || 0), 1);
  if ($("spiritChart")) {
    $("spiritChart").innerHTML = SPIRIT_STATS.slice(0, 6)
      .map(
        (s) => `
          <div class="bar-row">
            <span>${zhOnly(s.name)}</span>
            <div class="bar-track"><div class="bar-fill" style="width:${((s.pct || 0) / maxSp) * 100}%;background:linear-gradient(90deg,#059669,#34d399);"></div></div>
            <span class="bar-pct" style="color:var(--emerald);">${(s.pct || 0).toFixed(1)}%</span>
          </div>
        `
      )
      .join("");
  }

  if ($("uniquesList")) {
    $("uniquesList").innerHTML = POPULAR_UNIQUES.map(
      (u) => `
        <div class="info-card">
          <div class="info-card-top">
            <span class="info-card-name">${u.name}</span>
            <span class="chip">${u.slot} • ${(u.adopt || 0).toFixed(1)}%</span>
          </div>
          <p class="info-card-desc">${u.desc}</p>
        </div>
      `
    ).join("");
  }

  if ($("keystonesList")) {
    $("keystonesList").innerHTML = POPULAR_KEYSTONES.map(
      (k) => `
        <div class="info-card">
          <div class="info-card-top">
            <span class="info-card-name">${k.name}</span>
            <span class="chip">${(k.adopt || 0).toFixed(1)}%</span>
          </div>
          <p class="info-card-desc">${k.desc}</p>
        </div>
      `
    ).join("");
  }
}

// ==================== 視圖 4：即時遊戲問答 ====================
function initQa() {
  const quickEl = $("qaQuickList");
  const msgEl = $("qaMessages");
  const inputEl = $("qaInput");
  const badgeEl = $("qaModeBadge");
  const keyPanel = $("qaKeyPanel");
  const keyInput = $("qaKeyInput");
  if (!quickEl || !msgEl) return;

  const syncMode = () => {
    if (badgeEl) badgeEl.textContent = getSavedApiKey() ? "Gemini AI 模式" : "專家庫模式";
  };

  const resetWelcome = () => {
    msgEl.innerHTML = `
      <div class="qa-msg qa-bot">
        <div class="qa-meta">瓦爾克拉斯遊戲顧問</div>
        <div>流亡者您好！可以直接詢問任何 POE 2 流派配裝、武器挑選、自選屬性或 v1.0 遊戲機制問題，也可以直接點擊左側熱門問題。</div>
      </div>
    `;
  };

  const submitQuestion = async (q) => {
    const u = document.createElement("div");
    u.className = "qa-msg qa-user";
    u.textContent = q;
    msgEl.appendChild(u);

    const bot = document.createElement("div");
    bot.className = "qa-msg qa-bot";
    bot.textContent = "正在檢索資料...";
    msgEl.appendChild(bot);
    msgEl.scrollTop = msgEl.scrollHeight;

    const res = await askGameAdvisor(q);
    const bodyHtml = res.answer
      .split("\n")
      .filter((l) => l.trim().length > 0)
      .map((l) => `<p style="margin:0 0 6px;">${formatBold(l)}</p>`)
      .join("");
    const linksHtml =
      res.relatedBuilds && res.relatedBuilds.length > 0
        ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">${res.relatedBuilds
            .map((b) => `<button type="button" class="btn-ghost-sm" data-qa-build="${b.id}">查看「${b.name}」→</button>`)
            .join("")}</div>`
        : "";

    bot.innerHTML = `<div class="qa-meta">${res.source === "gemini" ? "Gemini AI 顧問" : "內建即時專家庫"}</div>${bodyHtml}${linksHtml}`;
    bot.querySelectorAll("[data-qa-build]").forEach((btn) => {
      btn.addEventListener("click", () => openBuildModal(btn.dataset.qaBuild));
    });
    msgEl.scrollTop = msgEl.scrollHeight;
  };

  quickEl.innerHTML = QUICK_QUESTIONS.map(
    (q) => `<button type="button" class="qa-qbtn" data-q="${escapeHtml(q)}">${escapeHtml(q)}</button>`
  ).join("");
  quickEl.querySelectorAll("[data-q]").forEach((btn) => {
    btn.addEventListener("click", () => submitQuestion(btn.dataset.q));
  });

  $("qaForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = inputEl.value.trim();
    if (!val) return;
    inputEl.value = "";
    submitQuestion(val);
  });

  $("qaClearBtn")?.addEventListener("click", resetWelcome);
  $("qaKeyToggleBtn")?.addEventListener("click", () => {
    keyPanel.hidden = !keyPanel.hidden;
    if (!keyPanel.hidden) keyInput.value = getSavedApiKey();
  });
  $("qaKeySaveBtn")?.addEventListener("click", () => {
    saveApiKey(keyInput.value);
    syncMode();
    keyPanel.hidden = true;
  });
  $("qaKeyClearBtn")?.addEventListener("click", () => {
    keyInput.value = "";
    saveApiKey("");
    syncMode();
  });

  syncMode();
  resetWelcome();
}

// ==================== 全頁固定：POE 2 官方真實天賦樹星盤背景 ====================
function initTreeBackdrop() {
  const canvas = $("bgTreeCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const BG_KEY_MAP = {
    "決鬥者": "duelist",
    "暗影刺客": "shadow",
    "傭兵": "mercenary",
    "僧侶": "monk",
    "女巫": "witch",
    "遊俠": "ranger",
    "女術者": "sorceress",
    "戰士": "warrior",
    "女獵人": "huntress",
    "德魯伊": "druid"
  };

  let td = null;
  let groupBgImg = null;
  let activeClass = "決鬥者";
  const imgCache = new Map();

  const loadImg = (url) => {
    if (imgCache.has(url)) return imgCache.get(url);
    const p = new Promise((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });
    imgCache.set(url, p);
    return p;
  };

  const drawBg = async () => {
    if (!td) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const bgKey = BG_KEY_MAP[activeClass] || "duelist";
    const classImg = await loadImg(`./assets/tree/background-${bgKey}.webp`);

    const isMobile = w <= 768;
    const scale = isMobile ? w / 5600 : Math.max(w, h) / 11500;
    const offsetX = w * 0.5;
    const offsetY = isMobile ? h * 0.38 : h * 0.44;
    const pad = 800;
    const visMinX = (0 - offsetX) / scale - pad;
    const visMaxX = (w - offsetX) / scale + pad;
    const visMinY = (0 - offsetY) / scale - pad;
    const visMaxY = (h - offsetY) / scale + pad;

    drawGameTreeBackdrop(
      ctx, w, h, offsetX, offsetY, scale,
      visMinX, visMaxX, visMinY, visMaxY,
      { groupBgImg }, classImg, activeClass, td.groupDiscs
    );

    const topBuild = BUILDS_DATA.find((b) => b.baseClass === activeClass) || BUILDS_DATA[0];
    const litSet = new Set((topBuild && td.buildPaths && td.buildPaths[topBuild.id]) || []);

    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

    ctx.beginPath();
    for (let i = 0; i < td.edges.length; i++) {
      const e = td.edges[i];
      const na = td.nodes[e[0]];
      const nb = td.nodes[e[1]];
      if (!na || !nb) continue;
      if (
        (na[0] < visMinX && nb[0] < visMinX) ||
        (na[0] > visMaxX && nb[0] > visMaxX) ||
        (na[1] < visMinY && nb[1] < visMinY) ||
        (na[1] > visMaxY && nb[1] > visMaxY)
      ) {
        continue;
      }
      traceTreeEdge(ctx, e, na, nb);
    }
    ctx.strokeStyle = "rgba(176, 198, 236, 0.42)";
    ctx.lineWidth = Math.max(18, 1.35 / scale);
    ctx.stroke();

    if (litSet.size > 0) {
      ctx.beginPath();
      for (let i = 0; i < td.edges.length; i++) {
        const e = td.edges[i];
        if (!litSet.has(e[0]) || !litSet.has(e[1])) continue;
        const na = td.nodes[e[0]];
        const nb = td.nodes[e[1]];
        if (!na || !nb) continue;
        traceTreeEdge(ctx, e, na, nb);
      }
      ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(245, 184, 68, 0.34)";
      ctx.lineWidth = Math.max(72, 6.2 / scale);
      ctx.stroke();
      ctx.strokeStyle = "rgba(252, 212, 118, 0.82)";
      ctx.lineWidth = Math.max(30, 2.6 / scale);
      ctx.stroke();
    }

    for (const [id, n] of Object.entries(td.nodes)) {
      const x = n[0], y = n[1], t = n[2];
      if (x < visMinX || x > visMaxX || y < visMinY || y > visMaxY) continue;
      const isLit = litSet.has(id);
      const r = t === 2 ? 84 : t === 1 ? 58 : t === 3 ? 48 : 28;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = isLit
        ? "rgba(255, 222, 134, 0.9)"
        : t >= 1
        ? "rgba(214, 174, 102, 0.54)"
        : "rgba(156, 178, 216, 0.42)";
      ctx.fill();
    }

    ctx.restore();
  };

  updateBackdropClass = (clsName) => {
    const next = clsName && clsName !== "ALL" && BG_KEY_MAP[clsName] ? clsName : "決鬥者";
    if (next !== activeClass) {
      activeClass = next;
      drawBg();
    }
  };

  Promise.all([loadTreeData(), loadImg("./assets/tree/group-background.webp")])
    .then(([treeData, gImg]) => {
      td = treeData;
      groupBgImg = gImg;
      drawBg();
    })
    .catch((err) => {
      console.error("Backdrop load error:", err);
    });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawBg, 140);
  });
}

// ==================== 全站事件綁定與啟動 ====================
function bindEvents() {
  document.querySelectorAll(".nav-btn, .mob-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  $("brandHomeBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    switchView("home");
  });

  $("openNewsBtn")?.addEventListener("click", () => openNewsModal("news"));
  $("openDiffBtn")?.addEventListener("click", () => openNewsModal("diff"));

  $("viewAllBuildsBtn")?.addEventListener("click", () => {
    state.classFilter = "ALL";
    renderBuildsView();
    switchView("builds");
  });

  $("heroSearchForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    state.search = $("heroSearchInput").value.trim();
    if ($("buildSearchInput")) $("buildSearchInput").value = state.search;
    state.classFilter = "ALL";
    renderBuildsView();
    switchView("builds");
  });

  $("buildSearchInput")?.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderBuildsView();
  });
  $("tierFilter")?.addEventListener("change", (e) => {
    state.tier = e.target.value;
    renderBuildsView();
  });
  $("budgetFilter")?.addEventListener("change", (e) => {
    state.budget = e.target.value;
    renderBuildsView();
  });
  $("sortSelect")?.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderBuildsView();
  });
  $("resetFilterBtn")?.addEventListener("click", () => {
    state.classFilter = "ALL";
    state.search = "";
    state.tier = "all";
    state.budget = "all";
    state.sortBy = "popularity";
    if ($("buildSearchInput")) $("buildSearchInput").value = "";
    if ($("tierFilter")) $("tierFilter").value = "all";
    if ($("budgetFilter")) $("budgetFilter").value = "all";
    if ($("sortSelect")) $("sortSelect").value = "popularity";
    renderBuildsView();
  });

  $("startCompareBtn")?.addEventListener("click", openCompareModal);
  $("clearCompareBtn")?.addEventListener("click", () => {
    state.compareIds = [];
    if ($("compareBar")) $("compareBar").hidden = true;
    renderBuildsView();
  });

  $("closeBuildModal")?.addEventListener("click", closeBuildModal);
  $("buildModal")?.addEventListener("click", (e) => {
    if (e.target.id === "buildModal") closeBuildModal();
  });
  $("closeCompareModal")?.addEventListener("click", () => {
    $("compareModal").hidden = true;
    document.body.style.overflow = "";
  });
  $("compareModal")?.addEventListener("click", (e) => {
    if (e.target.id === "compareModal") {
      e.currentTarget.hidden = true;
      document.body.style.overflow = "";
    }
  });
  $("closeNewsModal")?.addEventListener("click", () => {
    $("newsModal").hidden = true;
    document.body.style.overflow = "";
  });
  $("newsModal")?.addEventListener("click", (e) => {
    if (e.target.id === "newsModal") {
      e.currentTarget.hidden = true;
      document.body.style.overflow = "";
    }
  });
}

function safeRun(label, fn) {
  try {
    fn();
  } catch (err) {
    console.error(`[POE2] ${label} failed:`, err);
  }
}

function init() {
  safeRun("bindEvents", bindEvents);
  safeRun("renderHomeNews", renderHomeNews);
  safeRun("renderGallows", renderGallows);
  safeRun("renderClassGrid", renderClassGrid);
  safeRun("renderStarterSection", renderStarterSection);
  safeRun("renderBuildsView", renderBuildsView);
  safeRun("renderAnalytics", renderAnalytics);
  safeRun("initQa", initQa);
  safeRun("initTreeBackdrop", initTreeBackdrop);

  safeRun("initTreePlanner", () => {
    const root = $("treePlannerRoot");
    if (!root) return;
    plannerCtrl = createPassiveTreePlanner(root);
    const code = getPlannerCodeFromUrl();
    if (code) {
      switchView("planner");
      plannerCtrl.importCode(code).catch(() => {});
    }
    window.addEventListener("hashchange", () => {
      const c = getPlannerCodeFromUrl();
      if (c) {
        switchView("planner");
        plannerCtrl.importCode(c).catch(() => {});
      }
    });
  });
}

init();
