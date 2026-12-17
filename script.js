"use strict";
(() => {
  const data = window.PM25;
  const canvas = document.getElementById("days");
  const limit = document.getElementById("limit");
  const out = document.getElementById("limit-out");
  const sentence = document.getElementById("sentence");
  const tip = document.getElementById("tip");
  const presets = [...document.querySelectorAll(".presets button")];
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MAX = 256, LEFT = 46, FOOT = 26;

  if (data && canvas) {
    const years = Object.keys(data);
    const all = years.flatMap((y) => data[y]).filter((v) => v !== null);
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, hover = null;

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const at = Number(limit.value);
      const row = (h - FOOT) / years.length;
      const step = (w - LEFT) / 366;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.font = "500 14px Figtree, sans-serif";
      years.forEach((y, r) => {
        const base = (r + 1) * row;
        ctx.fillStyle = "#dbe7f8";
        ctx.textAlign = "left";
        ctx.fillText(y, 0, base - 2);
        ctx.fillStyle = "#2f5c9c";
        ctx.fillRect(LEFT, base, w - LEFT, 1);
        data[y].forEach((v, d) => {
          if (v === null) return;
          const bar = Math.max(1.5, (v / MAX) * (row - 5));
          const on = hover && hover.r === r && hover.d === d;
          ctx.fillStyle = on ? "#ffffff" : v > at ? "#f47230" : "#6aa3ea";
          ctx.fillRect(LEFT + d * step, base - bar, Math.max(step * 0.82, 0.7), bar);
        });
      });
      ctx.fillStyle = "#bdd0ec";
      const every = w < 560 ? 3 : 1;
      MONTHS.forEach((m, i) => {
        if (i % every) return;
        const d = (Date.UTC(2024, i, 1) - Date.UTC(2024, 0, 1)) / 864e5;
        ctx.fillText(m, LEFT + d * step, h - 4);
      });
    };

    const update = () => {
      const at = Number(limit.value);
      const n = all.filter((v) => v > at).length;
      const p = (n / all.length) * 100;
      const share = p > 0 && p < 1 ? "Under 1%" : `${Math.round(p)}%`;
      out.textContent = at;
      sentence.textContent = `${share} of days were above ${at} µg/m³${at === 15 ? ", the WHO daily guideline" : ""}.`;
      limit.setAttribute("aria-valuetext", `${at} micrograms per cubic metre`);
      presets.forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.v) === at)));
      draw();
    };

    const size = () => {
      const box = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      w = box.width; h = box.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };

    const clear = () => { hover = null; tip.hidden = true; draw(); };
    const point = (e) => {
      const box = canvas.getBoundingClientRect();
      const x = e.clientX - box.left, y = e.clientY - box.top;
      const r = Math.floor(y / ((h - FOOT) / years.length));
      let d = Math.floor((x - LEFT) / ((w - LEFT) / 366));
      const list = data[years[r]];
      if (!list || d < 0 || d >= list.length) return clear();
      if (list[d] === null) {
        const near = [1, -1, 2, -2, 3, -3].find((k) => list[d + k] != null);
        if (near === undefined) return clear();
        d += near;
      }
      hover = { r, d };
      const date = new Date(Date.UTC(Number(years[r]), 0, 1 + d));
      tip.textContent = `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${years[r]}: ${Math.round(list[d])} µg/m³`;
      tip.hidden = false;
      const left = Math.min(Math.max(x - tip.offsetWidth / 2, 0), w - tip.offsetWidth);
      const top = r === 0 ? (h - FOOT) / years.length + 8 : r * ((h - FOOT) / years.length) - 34;
      tip.style.transform = `translate(${left}px, ${top}px)`;
      draw();
    };

    canvas.addEventListener("pointermove", point);
    canvas.addEventListener("pointerdown", point);
    canvas.addEventListener("pointerleave", clear);
    limit.addEventListener("input", update);
    presets.forEach((b) => b.addEventListener("click", () => { limit.value = b.dataset.v; update(); }));
    new ResizeObserver(size).observe(canvas);
    document.fonts?.ready.then(draw);
    size();
    update();
  }

  const filters = [...document.querySelectorAll(".filters button")];
  const projects = [...document.querySelectorAll(".proj")];
  filters.forEach((b) => b.addEventListener("click", () => {
    filters.forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
    projects.forEach((p) => { p.hidden = b.dataset.f !== "all" && !p.dataset.tags.split(" ").includes(b.dataset.f); });
  }));

  const copy = document.getElementById("copy");
  copy?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("thehaiderimran19@gmail.com");
      copy.textContent = "Email copied";
    } catch {
      copy.textContent = "Select the address to copy it";
    }
    setTimeout(() => { copy.textContent = "Copy email"; }, 2500);
  });
})();
