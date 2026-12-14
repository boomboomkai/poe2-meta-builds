/**
 * Path of Exile 2 互動式遊戲內天賦樹檢視器（Canvas 2D 引擎）
 * 支援：滑鼠滾輪縮放、手機雙指縮放（Pinch-to-Zoom）、拖曳平移、全螢幕、點擊任意節點檢視名稱與效果
 */

// 常見核心大點與職業起點的中英對照表（提升繁體中文閱讀體驗）
const NODE_ZH_MAP = {
  "Giant's Blood": "巨人之血",
  "Resolute Technique": "堅定決心",
  "Chaos Inoculation": "異靈之體",
  "Mind Over Matter": "心靈昇華",
  "Acrobatics": "靈巧步伐",
  "Iron Reflexes": "鐵之反射",
  "Zealot's Oath": "狂熱誓言",
  "Ancestral Bond": "先祖魂約",
  "Avatar of Fire": "火之化身",
  "Eldritch Battery": "異能魔力",
  "Blood Magic": "祭血術",
  "Necromantic Aegis": "靈能神盾",
  "Pain Attunement": "苦痛靈曲",
  "Unwavering Stance": "烈士意志",
  "MARAUDER": "戰士 / 野蠻人起點",
  "TEMPLAR": "德魯伊 / 聖堂起點",
  "WITCH": "女巫 / 女術者起點",
  "DUELIST": "決鬥者 / 傭兵起點",
  "SIX": "暗影刺客 / 僧侶起點",
  "RANGER": "遊俠 / 女獵人起點"
};

const NODE_TYPE_INFO = {
  0: { label: "小型天賦", radius: 26, badgeClass: "ntype-small" },
  1: { label: "核心大點 Notable", radius: 46, badgeClass: "ntype-notable" },
  2: { label: "基石大點 Keystone", radius: 68, badgeClass: "ntype-keystone" },
  3: { label: "珠寶插槽 Jewel Socket", radius: 42, badgeClass: "ntype-jewel" },
  4: { label: "職業起點 Class Start", radius: 92, badgeClass: "ntype-start" }
};

let cachedTreeData = null;
let treeLoadPromise = null;

/** 延遲載入並快取官方精簡天賦樹資料 */
export async function loadTreeData() {
  if (cachedTreeData) return cachedTreeData;
  if (!treeLoadPromise) {
    treeLoadPromise = fetch("./tree-data.json")
      .then((res) => {
        if (!res.ok) throw new Error(`無法載入天賦樹資料 (${res.status})`);
        return res.json();
      })
      .then((data) => {
        cachedTreeData = data;
        return data;
      });
  }
  return treeLoadPromise;
}

/**
 * 在指定容器內掛載互動式 POE2 天賦樹檢視器
 * @param {HTMLElement} container - 目標容器
 * @param {Object} build - 流派資料物件
 */
export async function mountPassiveTreeViewer(container, build) {
  container.innerHTML = `
    <div class="tree-loading">
      <div class="tree-spinner"></div>
      <span>正在載入 POE2 官方天賦樹星圖（4,893 個節點）...</span>
    </div>
  `;

  let treeData;
  try {
    treeData = await loadTreeData();
  } catch (err) {
    container.innerHTML = `<div class="tree-error">載入天賦樹失敗：${err.message}</div>`;
    return () => {};
  }

  const allocatedArr = treeData.buildPaths[build.id] || [];
  const allocatedSet = new Set(allocatedArr);

  // 統計建議配點中的核心大點與基石數量
  let notableCount = 0;
  let keystoneCount = 0;
  allocatedArr.forEach((id) => {
    const n = treeData.nodes[id];
    if (!n) return;
    if (n[2] === 1) notableCount++;
    if (n[2] === 2) keystoneCount++;
  });

  // 建構檢視器 DOM
  container.innerHTML = `
    <div class="tree-viewer-shell" id="treeViewerShell">
      <div class="tree-toolbar">
        <div class="tree-toolbar-meta">
          <span class="tree-stat-pill">⭐ 建議配點 <strong>${allocatedArr.length}</strong> 點</span>
          <span class="tree-stat-pill">🔶 核心大點 <strong>${notableCount}</strong></span>
          ${keystoneCount > 0 ? `<span class="tree-stat-pill">✨ 基石 <strong>${keystoneCount}</strong></span>` : ""}
        </div>
        <div class="tree-toolbar-actions">
          <button type="button" class="tree-btn" data-act="zoom-in" title="放大">＋</button>
          <button type="button" class="tree-btn" data-act="zoom-out" title="縮小">－</button>
          <button type="button" class="tree-btn" data-act="fit-build" title="聚焦建議配點">⌖ 聚焦配點</button>
          <button type="button" class="tree-btn" data-act="fit-all" title="觀看完整天賦樹">🌐 全樹</button>
          <button type="button" class="tree-btn" data-act="fullscreen" title="切換全螢幕">⛶ 展開</button>
        </div>
      </div>

      <div class="tree-canvas-stage" id="treeCanvasStage">
        <canvas class="tree-canvas" id="treeCanvas"></canvas>

        <!-- 左下角操作提示與圖例 -->
        <div class="tree-legend-overlay">
          <span><i class="lg-dot lg-alloc"></i>建議配點</span>
          <span><i class="lg-dot lg-ks"></i>基石</span>
          <span><i class="lg-dot lg-nt"></i>核心大點</span>
          <span><i class="lg-dot lg-jw"></i>珠寶槽</span>
        </div>

        <div class="tree-zoom-badge" id="treeZoomBadge">100%</div>

        <!-- 點擊節點時顯示的遊戲內風格提示卡 -->
        <div class="tree-node-tooltip" id="treeNodeTooltip" hidden></div>
      </div>

      <div class="tree-footer-hint">
        💡 拖曳可移動星圖、滾輪或雙指可放大縮小，<strong>點擊任一節點</strong>即可查看遊戲內天賦名稱與屬性效果。
      </div>
    </div>
  `;

  const shell = container.querySelector("#treeViewerShell");
  const stage = container.querySelector("#treeCanvasStage");
  const canvas = container.querySelector("#treeCanvas");
  const ctx = canvas.getContext("2d");
  const tooltipEl = container.querySelector("#treeNodeTooltip");
  const zoomBadgeEl = container.querySelector("#treeZoomBadge");
  const fsBtn = container.querySelector('[data-act="fullscreen"]');

  // 預先準備節點陣列以加速繪製與命中偵測
  const nodeIds = Object.keys(treeData.nodes);
  const edges = treeData.edges;

  // 攝影機狀態：世界座標 -> 螢幕座標: sx = wx * scale + offsetX
  let scale = 0.04;
  let offsetX = 0;
  let offsetY = 0;
  const MIN_SCALE = 0.012;
  const MAX_SCALE = 0.42;

  let selectedNodeId = null;
  let hoveredNodeId = null;
  let isFullscreen = false;
  let rafId = null;

  // 調整 Canvas 尺寸以符合裝置 DPR
  function resizeCanvas() {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scheduleRender();
  }

  // 將指定節點集合（或全樹）置中並縮放至合適比例
  function fitToNodes(ids, paddingRatio = 0.14) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const targetIds = ids && ids.length > 0 ? ids : nodeIds;
    for (const id of targetIds) {
      const n = treeData.nodes[id];
      if (!n) continue;
      if (n[0] < minX) minX = n[0];
      if (n[0] > maxX) maxX = n[0];
      if (n[1] < minY) minY = n[1];
      if (n[1] > maxY) maxY = n[1];
    }

    const spanX = Math.max(1200, maxX - minX);
    const spanY = Math.max(1200, maxY - minY);
    const availW = rect.width * (1 - paddingRatio * 2);
    const availH = rect.height * (1 - paddingRatio * 2);

    scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, Math.min(availW / spanX, availH / spanY)));
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    offsetX = rect.width / 2 - cx * scale;
    offsetY = rect.height / 2 - cy * scale;
    scheduleRender();
  }

  function screenToWorld(sx, sy) {
    return {
      wx: (sx - offsetX) / scale,
      wy: (sy - offsetY) / scale
    };
  }

  function zoomAt(factor, centerX, centerY) {
    const nextScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, scale * factor));
    const actualFactor = nextScale / scale;
    offsetX = centerX - (centerX - offsetX) * actualFactor;
    offsetY = centerY - (centerY - offsetY) * actualFactor;
    scale = nextScale;
    scheduleRender();
  }

  // 命中偵測：找出距離點擊點最近的節點（對手機觸控放大判定半徑）
  function hitTestNode(sx, sy, isTouch = false) {
    const { wx, wy } = screenToWorld(sx, sy);
    const extraScreenPx = isTouch ? 18 : 10;
    let bestId = null;
    let bestDist = Infinity;

    for (const id of nodeIds) {
      const n = treeData.nodes[id];
      const baseR = NODE_TYPE_INFO[n[2]].radius;
      const hitWorldR = Math.max(baseR * 1.45, extraScreenPx / scale);
      const dx = n[0] - wx;
      const dy = n[1] - wy;
      const d = Math.hypot(dx, dy);
      if (d <= hitWorldR && d < bestDist) {
        bestDist = d;
        bestId = id;
      }
    }
    return bestId;
  }

  // 顯示節點資訊浮動卡
  function showNodeTooltip(id) {
    selectedNodeId = id;
    if (!id || !treeData.nodes[id]) {
      tooltipEl.hidden = true;
      scheduleRender();
      return;
    }

    const n = treeData.nodes[id];
    const typeInfo = NODE_TYPE_INFO[n[2]];
    const rawName = n[3] || "未命名節點";
    const zhName = NODE_ZH_MAP[rawName];
    const isAlloc = allocatedSet.has(id);
    const stats = n[4] || [];

    tooltipEl.innerHTML = `
      <div class="tt-head">
        <div>
          <div class="tt-badges">
            <span class="tt-type ${typeInfo.badgeClass}">${typeInfo.label}</span>
            <span class="tt-status ${isAlloc ? "tt-alloc" : "tt-unalloc"}">${isAlloc ? "✓ 本流派建議配點" : "未配置節點"}</span>
          </div>
          <h4 class="tt-name">${zhName ? `${zhName}（${rawName}）` : rawName}</h4>
        </div>
        <button type="button" class="tt-close" aria-label="關閉提示">✕</button>
      </div>
      ${
        stats.length > 0
          ? `<ul class="tt-stats">${stats.map((s) => `<li>${s}</li>`).join("")}</ul>`
          : `<p class="tt-empty">此為天賦樹結構起始/連接節點。</p>`
      }
    `;

    tooltipEl.querySelector(".tt-close").addEventListener("click", (e) => {
      e.stopPropagation();
      showNodeTooltip(null);
    });

    tooltipEl.hidden = false;
    scheduleRender();
  }

  function scheduleRender() {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      render();
    });
  }

  // 核心 Canvas 渲染函式
  function render() {
    const rect = stage.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (!w || !h) return;

    // 1. 深空遊戲內天賦星圖背景
    const bgGrad = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, Math.max(w, h) * 0.78);
    bgGrad.addColorStop(0, "#101624");
    bgGrad.addColorStop(0.55, "#090d16");
    bgGrad.addColorStop(1, "#05070c");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // 計算可見世界邊界做視錐剔除（Frustum Culling）確保 60fps
    const pad = 350;
    const visMinX = (0 - offsetX) / scale - pad;
    const visMaxX = (w - offsetX) / scale + pad;
    const visMinY = (0 - offsetY) / scale - pad;
    const visMaxY = (h - offsetY) / scale + pad;

    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(scale, scale);

    // 2. 繪製遊戲內風格星座盤裝飾星環
    ctx.strokeStyle = "rgba(200, 155, 84, 0.08)";
    ctx.lineWidth = Math.max(12, 1.2 / scale);
    [1650, 4800, 8800, 13200, 17800].forEach((r) => {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    // 中心星盤六芒放射軸線
    ctx.strokeStyle = "rgba(200, 155, 84, 0.05)";
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3 - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(ang) * 19500, Math.sin(ang) * 19500);
      ctx.stroke();
    }

    // 3. 繪製未點亮的背景連線
    ctx.beginPath();
    ctx.strokeStyle = "rgba(105, 118, 145, 0.34)";
    ctx.lineWidth = Math.max(14, 1.25 / scale);
    for (let i = 0; i < edges.length; i++) {
      const a = edges[i][0];
      const b = edges[i][1];
      if (allocatedSet.has(a) && allocatedSet.has(b)) continue;
      const na = treeData.nodes[a];
      const nb = treeData.nodes[b];
      if (
        (na[0] < visMinX && nb[0] < visMinX) ||
        (na[0] > visMaxX && nb[0] > visMaxX) ||
        (na[1] < visMinY && nb[1] < visMinY) ||
        (na[1] > visMaxY && nb[1] > visMaxY)
      ) {
        continue;
      }
      ctx.moveTo(na[0], na[1]);
      ctx.lineTo(nb[0], nb[1]);
    }
    ctx.stroke();

    // 4. 繪製「建議配點」黃金發光路徑連線（先畫外暈再畫實金線）
    ctx.beginPath();
    for (let i = 0; i < edges.length; i++) {
      const a = edges[i][0];
      const b = edges[i][1];
      if (!(allocatedSet.has(a) && allocatedSet.has(b))) continue;
      const na = treeData.nodes[a];
      const nb = treeData.nodes[b];
      ctx.moveTo(na[0], na[1]);
      ctx.lineTo(nb[0], nb[1]);
    }
    ctx.strokeStyle = "rgba(232, 180, 72, 0.28)";
    ctx.lineWidth = Math.max(58, 7 / scale);
    ctx.lineCap = "round";
    ctx.stroke();

    ctx.strokeStyle = "#f2c66d";
    ctx.lineWidth = Math.max(24, 2.6 / scale);
    ctx.stroke();

    // 5. 繪製所有可見節點
    const showLabels = scale >= 0.068;
    const allocatedLabels = [];

    for (let i = 0; i < nodeIds.length; i++) {
      const id = nodeIds[i];
      const n = treeData.nodes[id];
      const x = n[0];
      const y = n[1];
      if (x < visMinX || x > visMaxX || y < visMinY || y > visMaxY) continue;

      const type = n[2];
      const isAlloc = allocatedSet.has(id);
      const isSel = id === selectedNodeId;
      const isHov = id === hoveredNodeId;
      const r = NODE_TYPE_INFO[type].radius;

      // 未點亮節點
      if (!isAlloc) {
        ctx.beginPath();
        if (type === 3) {
          // 珠寶插槽：菱形
          ctx.moveTo(x, y - r);
          ctx.lineTo(x + r, y);
          ctx.lineTo(x, y + r);
          ctx.lineTo(x - r, y);
          ctx.closePath();
          ctx.fillStyle = "#121c2e";
          ctx.fill();
          ctx.strokeStyle = "#4b74b5";
          ctx.lineWidth = Math.max(8, 1.2 / scale);
          ctx.stroke();
        } else {
          ctx.arc(x, y, r, 0, Math.PI * 2);
          if (type === 4) {
            ctx.fillStyle = "#181c28";
            ctx.fill();
            ctx.strokeStyle = "rgba(200, 155, 84, 0.55)";
            ctx.lineWidth = Math.max(14, 2 / scale);
            ctx.stroke();
          } else if (type === 2) {
            ctx.fillStyle = "#1e1a18";
            ctx.fill();
            ctx.strokeStyle = "#9c7b46";
            ctx.lineWidth = Math.max(12, 1.8 / scale);
            ctx.stroke();
          } else if (type === 1) {
            ctx.fillStyle = "#191c26";
            ctx.fill();
            ctx.strokeStyle = "#6c768f";
            ctx.lineWidth = Math.max(9, 1.4 / scale);
            ctx.stroke();
          } else {
            ctx.fillStyle = "#202636";
            ctx.fill();
            ctx.strokeStyle = "#485269";
            ctx.lineWidth = Math.max(6, 0.9 / scale);
            ctx.stroke();
          }
        }
      } else {
        // 已點亮（建議配點）發光節點
        if (type === 2 || type === 1 || type === 4) {
          ctx.beginPath();
          ctx.arc(x, y, r * 1.55, 0, Math.PI * 2);
          ctx.fillStyle = type === 2 ? "rgba(255, 195, 77, 0.25)" : "rgba(232, 184, 84, 0.18)";
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(x, y, r * 1.08, 0, Math.PI * 2);
        if (type === 2) {
          ctx.fillStyle = "#ffb84d";
          ctx.strokeStyle = "#fff1c2";
          ctx.lineWidth = Math.max(16, 2.4 / scale);
        } else if (type === 1) {
          ctx.fillStyle = "#e0a542";
          ctx.strokeStyle = "#ffebb0";
          ctx.lineWidth = Math.max(12, 1.8 / scale);
        } else if (type === 4) {
          ctx.fillStyle = "#c89b54";
          ctx.strokeStyle = "#fff1c2";
          ctx.lineWidth = Math.max(18, 2.6 / scale);
        } else {
          ctx.fillStyle = "#f2c66d";
          ctx.strokeStyle = "#fff2c6";
          ctx.lineWidth = Math.max(8, 1.1 / scale);
        }
        ctx.fill();
        ctx.stroke();

        // 收集需要顯示名稱標籤的重要已點節點
        if (type === 2 || type === 4 || (type === 1 && showLabels)) {
          allocatedLabels.push({ x, y, r, type, name: n[3] });
        }
      }

      // 選中或懸停高亮外環
      if (isSel || isHov) {
        ctx.beginPath();
        ctx.arc(x, y, r * 1.65, 0, Math.PI * 2);
        ctx.strokeStyle = isSel ? "#ffffff" : "rgba(255, 255, 255, 0.65)";
        ctx.lineWidth = Math.max(14, 2.2 / scale);
        ctx.stroke();
      }
    }

    // 6. 繪製重要節點文字標籤（以螢幕像素字體清晰顯示）
    ctx.restore();

    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (const lbl of allocatedLabels) {
      const sx = lbl.x * scale + offsetX;
      const sy = lbl.y * scale + offsetY + lbl.r * scale + 5;
      if (sx < -60 || sx > w + 60 || sy < -30 || sy > h + 30) continue;

      const text = NODE_ZH_MAP[lbl.name] || lbl.name;
      const fontSize = lbl.type === 2 || lbl.type === 4 ? 12 : 11;
      ctx.font = `700 ${fontSize}px "Noto Sans TC", sans-serif`;
      const tw = ctx.measureText(text).width;

      ctx.fillStyle = "rgba(8, 10, 16, 0.82)";
      ctx.fillRect(sx - tw / 2 - 5, sy - 2, tw + 10, fontSize + 5);
      ctx.fillStyle = lbl.type === 2 ? "#ffd479" : "#f0e6d2";
      ctx.fillText(text, sx, sy);
    }

    // 更新縮放倍率指示
    const zoomPct = Math.round((scale / 0.04) * 100);
    zoomBadgeEl.textContent = `${zoomPct}%`;
  }

  // ==================== 滑鼠與觸控互動事件 ====================
  let isDragging = false;
  let dragMoved = false;
  let lastX = 0;
  let lastY = 0;

  canvas.addEventListener("mousedown", (e) => {
    isDragging = true;
    dragMoved = false;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.style.cursor = "grabbing";
  });

  const onWindowMouseMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    if (isDragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.hypot(dx, dy) > 3) dragMoved = true;
      offsetX += dx;
      offsetY += dy;
      lastX = e.clientX;
      lastY = e.clientY;
      scheduleRender();
    } else if (sx >= 0 && sy >= 0 && sx <= rect.width && sy <= rect.height) {
      const hit = hitTestNode(sx, sy, false);
      if (hit !== hoveredNodeId) {
        hoveredNodeId = hit;
        canvas.style.cursor = hit ? "pointer" : "grab";
        scheduleRender();
      }
    }
  };

  const onWindowMouseUp = () => {
    if (!isDragging) return;
    isDragging = false;
    canvas.style.cursor = hoveredNodeId ? "pointer" : "grab";
  };

  window.addEventListener("mousemove", onWindowMouseMove);
  window.addEventListener("mouseup", onWindowMouseUp);

  canvas.addEventListener("click", (e) => {
    if (dragMoved) return;
    const rect = canvas.getBoundingClientRect();
    const hit = hitTestNode(e.clientX - rect.left, e.clientY - rect.top, false);
    showNodeTooltip(hit);
  });

  // 滑鼠滾輪縮放
  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const factor = e.deltaY < 0 ? 1.18 : 0.85;
      zoomAt(factor, e.clientX - rect.left, e.clientY - rect.top);
    },
    { passive: false }
  );

  // 手機觸控：單指平移 / 點擊 + 雙指捏合縮放（Pinch-to-Zoom）
  let touchMode = null; // "pan" | "pinch"
  let touchStartX = 0;
  let touchStartY = 0;
  let pinchDist = 0;
  let touchMoved = false;

  canvas.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 1) {
        touchMode = "pan";
        touchMoved = false;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      } else if (e.touches.length === 2) {
        touchMode = "pinch";
        touchMoved = true;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchDist = Math.hypot(dx, dy);
      }
    },
    { passive: true }
  );

  canvas.addEventListener(
    "touchmove",
    (e) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      if (touchMode === "pan" && e.touches.length === 1) {
        const dx = e.touches[0].clientX - touchStartX;
        const dy = e.touches[0].clientY - touchStartY;
        if (Math.hypot(dx, dy) > 4) touchMoved = true;
        offsetX += dx;
        offsetY += dy;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        scheduleRender();
      } else if (touchMode === "pinch" && e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const newDist = Math.hypot(dx, dy);
        if (pinchDist > 0) {
          const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2 - rect.left;
          const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2 - rect.top;
          zoomAt(newDist / pinchDist, midX, midY);
        }
        pinchDist = newDist;
      }
    },
    { passive: false }
  );

  canvas.addEventListener("touchend", (e) => {
    if (touchMode === "pan" && !touchMoved && e.changedTouches.length === 1) {
      const rect = canvas.getBoundingClientRect();
      const t = e.changedTouches[0];
      const hit = hitTestNode(t.clientX - rect.left, t.clientY - rect.top, true);
      showNodeTooltip(hit);
    }
    if (e.touches.length === 0) touchMode = null;
  });

  // 工具列按鈕
  container.querySelectorAll(".tree-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const act = btn.dataset.act;
      const rect = stage.getBoundingClientRect();
      if (act === "zoom-in") zoomAt(1.32, rect.width / 2, rect.height / 2);
      if (act === "zoom-out") zoomAt(0.75, rect.width / 2, rect.height / 2);
      if (act === "fit-build") fitToNodes(allocatedArr, 0.15);
      if (act === "fit-all") fitToNodes(nodeIds, 0.06);
      if (act === "fullscreen") {
        isFullscreen = !isFullscreen;
        shell.classList.toggle("is-fullscreen", isFullscreen);
        fsBtn.textContent = isFullscreen ? "✕ 退出全螢幕" : "⛶ 展開";
        setTimeout(() => {
          resizeCanvas();
          fitToNodes(allocatedArr, 0.14);
        }, 40);
      }
    });
  });

  const onWindowResize = () => resizeCanvas();
  window.addEventListener("resize", onWindowResize);

  // 初次繪製並自動聚焦至該流派的建議配點區
  requestAnimationFrame(() => {
    resizeCanvas();
    fitToNodes(allocatedArr, 0.15);
  });

  // 回傳清理函式，避免 Modal 關閉後殘留事件監聽器
  return () => {
    window.removeEventListener("mousemove", onWindowMouseMove);
    window.removeEventListener("mouseup", onWindowMouseUp);
    window.removeEventListener("resize", onWindowResize);
    if (rafId !== null) cancelAnimationFrame(rafId);
  };
}
