document.addEventListener("DOMContentLoaded", () => {
  const GOAL_TOTAL = 12;

  
  const tiers = [
    {
      id: 1,
      name: "Fats, Oils & Sweets",
      desc: "Treats & added sugars — keep it small.",
      color: "linear-gradient(135deg, rgba(255,90,90,0.65), rgba(255,140,90,0.35))",
      recMin: 0, recMax: 1,
      chips: ["Chocolate", "Sweets", "Soft drinks", "Fried foods"],
    },
    {
      id: 2,
      name: "Dairy",
      desc: "Calcium + protein (or fortified alternatives).",
      color: "linear-gradient(135deg, rgba(255,170,70,0.60), rgba(255,220,120,0.30))",
      recMin: 1, recMax: 3,
      chips: ["Milk", "Yogurt", "Cheese", "Fortified plant milk"],
    },
    {
      id: 3,
      name: "Protein",
      desc: "Build & repair. Mix sources.",
      color: "linear-gradient(135deg, rgba(255,240,110,0.55), rgba(255,255,255,0.18))",
      recMin: 2, recMax: 4,
      chips: ["Chicken", "Fish", "Beans", "Eggs", "Tofu"],
    },
    {
      id: 4,
      name: "Grains",
      desc: "Energy. Choose whole grains often.",
      color: "linear-gradient(135deg, rgba(120,170,255,0.60), rgba(120,255,255,0.22))",
      recMin: 3, recMax: 6,
      chips: ["Oats", "Brown rice", "Whole wheat bread", "Pasta"],
    },
    {
      id: 5,
      name: "Fruits",
      desc: "Vitamins + fiber. Variety is key.",
      color: "linear-gradient(135deg, rgba(150,110,80,0.55), rgba(255,160,140,0.24))",
      recMin: 2, recMax: 4,
      chips: ["Berries", "Apples", "Bananas", "Oranges"],
    },
    {
      id: 6,
      name: "Vegetables",
      desc: "Nutrients + volume. Aim colourful.",
      color: "linear-gradient(135deg, rgba(70,200,120,0.55), rgba(120,255,200,0.22))",
      recMin: 3, recMax: 6,
      chips: ["Leafy greens", "Carrots", "Peppers", "Broccoli"],
    },
  ];

  const pyramidContainer = document.querySelector(".pyramid-container");
  const totalEl = document.getElementById("totalServings");
  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");
  const miniList = document.getElementById("miniList");
  const toast = document.getElementById("toast");

  // Theme
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("ifp_theme");
  if (savedTheme) root.setAttribute("data-theme", savedTheme);

  document.getElementById("toggleTheme").addEventListener("click", () => {
    const current = root.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("ifp_theme", next);
    showToast(`Theme: ${next}`);
  });

  // State
  const loadCounts = () => {
    const saved = localStorage.getItem("ifp_counts");
    if (!saved) return tiers.map(() => 0);
    try {
      const arr = JSON.parse(saved);
      if (!Array.isArray(arr) || arr.length !== tiers.length) return tiers.map(() => 0);
      return arr.map(n => Math.max(0, Number(n) || 0));
    } catch {
      return tiers.map(() => 0);
    }
  };

  const saveCounts = (counts) => {
    localStorage.setItem("ifp_counts", JSON.stringify(counts));
  };

  let counts = loadCounts();

  // Build UI
  pyramidContainer.innerHTML = "";
  tiers.forEach((t, idx) => {
    const tier = document.createElement("div");
    tier.className = "tier";
    tier.dataset.index = String(idx);

    // Tier shape
    const shape = document.createElement("div");
    shape.className = "tier-shape";
    shape.style.background = t.color;

    const inner = document.createElement("div");
    inner.className = "tier-inner";

    const left = document.createElement("div");
    left.className = "tier-left";

    const badge = document.createElement("div");
    badge.className = "badge";
    badge.textContent = String(t.id); // ALWAYS visible

    const nameWrap = document.createElement("div");
    nameWrap.className = "tier-name";

    const title = document.createElement("div");
    title.className = "title";
    title.textContent = t.name;

    const desc = document.createElement("div");
    desc.className = "desc";
    desc.textContent = t.desc;

    nameWrap.appendChild(title);
    nameWrap.appendChild(desc);

    left.appendChild(badge);
    left.appendChild(nameWrap);

    // Controls
    const controls = document.createElement("div");
    controls.className = "controls";

    const dec = document.createElement("button");
    dec.className = "ctrl-btn";
    dec.type = "button";
    dec.setAttribute("aria-label", `Decrease ${t.name}`);
    dec.textContent = "−";

    const countPill = document.createElement("div");
    countPill.className = "count-pill";
    countPill.textContent = String(counts[idx]);

    const inc = document.createElement("button");
    inc.className = "ctrl-btn";
    inc.type = "button";
    inc.setAttribute("aria-label", `Increase ${t.name}`);
    inc.textContent = "+";

    const info = document.createElement("div");
    info.className = "info";
    info.setAttribute("role", "button");
    info.setAttribute("tabindex", "0");
    info.setAttribute("aria-label", `Info for ${t.name}`);
    info.textContent = "i";

    controls.appendChild(dec);
    controls.appendChild(countPill);
    controls.appendChild(inc);
    controls.appendChild(info);

    inner.appendChild(left);
    inner.appendChild(controls);

    // Tooltip
    const tooltip = document.createElement("div");
    tooltip.className = "tooltip";
    tooltip.innerHTML = `
      <div class="tip-title">${escapeHtml(t.name)}</div>
      <div class="tip-meta">Recommended: <strong>${t.recMin}–${t.recMax}</strong> servings</div>
      <div class="chips">
        ${t.chips.map(c => `<span class="chip">${escapeHtml(c)}</span>`).join("")}
      </div>
    `;

    shape.appendChild(inner);
    shape.appendChild(tooltip);

    // Details panel (shows when tier is open)
    const details = document.createElement("div");
    details.className = "details";
    details.innerHTML = `
      <div class="details-grid">
        <div>
          <div><strong>Guidance</strong></div>
          <div class="rec">
            Try to stay within <strong>${t.recMin}–${t.recMax}</strong>. This isn’t medical advice —
            just a friendly tracker to balance your day.
          </div>
        </div>
        <div>
          <div class="status" id="status-${idx}">
            <span>Status</span>
            <strong>—</strong>
          </div>
          <div class="rec" id="range-${idx}"></div>
        </div>
      </div>
    `;

    // Wiring: open/close tier on click (but not when clicking buttons)
    tier.addEventListener("click", (e) => {
      const target = e.target;
      const isButton = target.closest("button") || target.classList.contains("info") || target.closest(".info");
      if (isButton) return;

      // Close others, open this one
      const isOpen = tier.classList.contains("open");
      document.querySelectorAll(".tier.open").forEach(el => el.classList.remove("open"));
      if (!isOpen) tier.classList.add("open");
    });

    // Info toggle (tooltip) via info icon
    const toggleTooltip = () => {
      tier.classList.toggle("open");
      // keep details synced (tier.open shows tooltip; details appear via adjacent selector)
    };

    info.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleTooltip();
    });
    info.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.stopPropagation();
        toggleTooltip();
      }
    });

    // Inc/Dec
    inc.addEventListener("click", (e) => {
      e.stopPropagation();
      counts[idx] += 1;
      countPill.textContent = String(counts[idx]);
      saveCounts(counts);
      pulse(shape);
      updateAll();
    });

    dec.addEventListener("click", (e) => {
      e.stopPropagation();
      counts[idx] = Math.max(0, counts[idx] - 1);
      countPill.textContent = String(counts[idx]);
      saveCounts(counts);
      pulse(shape);
      updateAll();
    });

    tier.appendChild(shape);
    pyramidContainer.appendChild(tier);
    pyramidContainer.appendChild(details);
  });

  // Reset
  document.getElementById("resetAll").addEventListener("click", () => {
    counts = tiers.map(() => 0);
    saveCounts(counts);
    document.querySelectorAll(".count-pill").forEach((el) => (el.textContent = "0"));
    updateAll();
    showToast("Reset complete.");
  });

  // Updates
  function updateAll(){
    const total = counts.reduce((a,b) => a + b, 0);
    totalEl.textContent = String(total);

    const pct = Math.min(100, Math.round((total / GOAL_TOTAL) * 100));
    progressFill.style.width = pct + "%";
    progressText.textContent = `${total} / ${GOAL_TOTAL}`;

    // Update mini list
    miniList.innerHTML = "";
    tiers.forEach((t, idx) => {
      const item = document.createElement("div");
      item.className = "mini-item";
      item.innerHTML = `
        <div class="mini-left">
          <span class="dot" style="background:${t.color};"></span>
          <div class="mini-name">${escapeHtml(t.name)}</div>
        </div>
        <div class="mini-count">${counts[idx]}</div>
      `;
      miniList.appendChild(item);

      // Status text for expanded details panel
      const statusEl = document.getElementById(`status-${idx}`);
      const rangeEl = document.getElementById(`range-${idx}`);
      if (statusEl && rangeEl){
        const c = counts[idx];
        let label = "OK";
        let msg = "In range ✅";
        if (c < t.recMin){ label = "LOW"; msg = "Below range • consider adding"; }
        if (c > t.recMax){ label = "HIGH"; msg = "Above range • consider balancing"; }
        statusEl.querySelector("strong").textContent = label;
        rangeEl.textContent = `${msg} (current: ${c}, target: ${t.recMin}–${t.recMax})`;
      }
    });

    // Celebrate if you hit goal exactly (subtle)
    if (total === GOAL_TOTAL){
      showToast("Goal hit! Balanced day vibes ✅");
    }
  }

  updateAll();

  // Helpers
  function pulse(el){
    el.animate(
      [{ transform: "translateY(-2px) scale(1.00)" }, { transform: "translateY(-2px) scale(1.02)" }, { transform: "translateY(-2px) scale(1.00)" }],
      { duration: 180, easing: "ease-out" }
    );
  }

  let toastTimer = null;
  function showToast(message){
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1700);
  }

  function escapeHtml(str){
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
});
