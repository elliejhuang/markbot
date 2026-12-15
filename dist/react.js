"use client";
import { jsxs as p, Fragment as Q, jsx as a } from "react/jsx-runtime";
import { useState as g, useEffect as $, useRef as z, useLayoutEffect as ft, useMemo as Vo, useCallback as B } from "react";
import { createRoot as Ko } from "react-dom/client";
const wt = "markbot:annotations", qt = 640, Go = 1500, Jt = "markbot:barpos", bt = "markbot:popos", gt = [
  "fontSize",
  "fontWeight",
  "letterSpacing",
  "lineHeight"
], ze = {
  fontFamily: "font-family",
  fontSize: "font-size",
  fontWeight: "font-weight",
  letterSpacing: "letter-spacing",
  lineHeight: "line-height",
  scale: "scale"
}, qo = ze, Jo = [0.25, 0.5, 1, 2, 3], Zt = ["width", "max-width", "height", "margin-inline"], go = [
  { token: "--font-serif", label: "Serif (display)", note: "Iowan / Palatino" },
  { token: "--font-sans", label: "Sans (UI)", note: "system stack" }
], Zo = [];
function Qo(o) {
  return `"${o}", ui-sans-serif, system-ui, sans-serif`;
}
const _t = ["h1", "h2", "h3", "h4", "p", "li", "strong", "em", "span", "div"];
function Qt(o, i) {
  const n = o.ownerDocument.createElement(i);
  for (const d of Array.from(o.attributes)) n.setAttribute(d.name, d.value);
  for (; o.firstChild; ) n.appendChild(o.firstChild);
  return o.replaceWith(n), n;
}
function Z(o) {
  return o.tagName.toLowerCase();
}
function eo(o) {
  return (o.split(",")[0] ?? "").replace(/["']/g, "").trim().toLowerCase();
}
function yt(o) {
  return (o.ownerDocument.defaultView ?? window).getComputedStyle(o);
}
function er(o) {
  const i = eo(yt(o).fontFamily), n = yt(o.ownerDocument.documentElement), d = go.find(
    (h) => eo(n.getPropertyValue(h.token)) === i
  );
  return d ? `var(${d.token})` : i || "inherit";
}
const vt = [
  { id: "phone", label: "Phone", width: 390, height: 844 },
  { id: "narrow", label: "Narrow", width: 1024, height: 768 },
  { id: "wide", label: "Wide", width: 1440, height: 900 }
], to = "markbot:thumbs", tr = [
  { id: "off", label: "Off", title: "Hide thumb zones" },
  { id: "one", label: "One thumb", title: "Thumb zones for one hand (right thumb)" },
  { id: "two", label: "Two thumbs", title: "Thumb zones for two hands" }
], xt = { comfort: "#bde8bb", stretch: "#fbe39c", risk: "#f6c4be" }, or = { comfort: "#4fbf5a", stretch: "#f5c23a", risk: "#ec5a4f" }, oo = { x: 400, y: 860 }, rr = { x: -10, y: 860 }, ee = 640, ro = {
  stretch: [60, 120, 540, 610],
  comfort: [125, 195, 350, 420]
};
function no(o, [i, n, d, h]) {
  return /* @__PURE__ */ p(Q, { children: [
    /* @__PURE__ */ a("stop", { offset: 0, stopColor: o, stopOpacity: 0 }),
    /* @__PURE__ */ a("stop", { offset: i / ee, stopColor: o, stopOpacity: 0 }),
    /* @__PURE__ */ a("stop", { offset: n / ee, stopColor: o, stopOpacity: 1 }),
    /* @__PURE__ */ a("stop", { offset: d / ee, stopColor: o, stopOpacity: 1 }),
    /* @__PURE__ */ a("stop", { offset: h / ee, stopColor: o, stopOpacity: 0 }),
    /* @__PURE__ */ a("stop", { offset: 1, stopColor: o, stopOpacity: 0 })
  ] });
}
function ao({ mode: o, visible: i }) {
  const n = o === "one" ? [oo] : [rr, oo], d = (h, b) => `markbot-tz-${o}-${h}-${b}`;
  return /* @__PURE__ */ p(
    "svg",
    {
      className: `markbot__thumbzones${i ? " is-on" : ""}`,
      viewBox: "0 0 390 844",
      preserveAspectRatio: "none",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ a("defs", { children: n.map((h, b) => /* @__PURE__ */ p("g", { children: [
          /* @__PURE__ */ a("radialGradient", { id: d("stretch", b), gradientUnits: "userSpaceOnUse", cx: h.x, cy: h.y, r: ee, children: no(xt.stretch, ro.stretch) }),
          /* @__PURE__ */ a("radialGradient", { id: d("comfort", b), gradientUnits: "userSpaceOnUse", cx: h.x, cy: h.y, r: ee, children: no(xt.comfort, ro.comfort) })
        ] }, b)) }),
        /* @__PURE__ */ a("rect", { width: "390", height: "844", fill: xt.risk }),
        n.map((h, b) => /* @__PURE__ */ a("rect", { width: "390", height: "844", fill: `url(#${d("stretch", b)})` }, `s${b}`)),
        n.map((h, b) => /* @__PURE__ */ a("rect", { width: "390", height: "844", fill: `url(#${d("comfort", b)})` }, `c${b}`))
      ]
    }
  );
}
function nr() {
  try {
    const o = localStorage.getItem(wt);
    return o ? JSON.parse(o).map((n) => ({
      ...n,
      viewport: n.viewport ?? null,
      allSizes: n.allSizes ?? !0
    })) : [];
  } catch {
    return [];
  }
}
function Ne(o) {
  try {
    localStorage.setItem(wt, JSON.stringify(o));
  } catch {
    try {
      localStorage.setItem(
        wt,
        JSON.stringify(o.map(({ images: i, ...n }) => n))
      );
    } catch {
    }
  }
}
const $e = 4, io = 100 * 1024 * 1024, ar = /\.(mp4|mov|m4v|webm|ogv)$/i;
function so(o) {
  return o.type.startsWith("video/") || ar.test(o.name);
}
const ir = "markbot-media", H = "videos";
function Ct() {
  return new Promise((o, i) => {
    const n = indexedDB.open(ir, 1);
    n.onupgradeneeded = () => n.result.createObjectStore(H), n.onsuccess = () => o(n.result), n.onerror = () => i(n.error);
  });
}
async function sr(o, i) {
  const n = await Ct();
  await new Promise((d, h) => {
    const b = n.transaction(H, "readwrite");
    b.objectStore(H).put(i, o), b.oncomplete = () => d(), b.onerror = () => h(b.error);
  }), n.close();
}
async function lr(o) {
  try {
    const i = await Ct(), n = await new Promise((d, h) => {
      const b = i.transaction(H).objectStore(H).get(o);
      b.onsuccess = () => d(b.result ?? null), b.onerror = () => h(b.error);
    });
    return i.close(), n;
  } catch {
    return null;
  }
}
function lo(o) {
  o.length !== 0 && Ct().then((i) => {
    const n = i.transaction(H, "readwrite");
    o.forEach((d) => n.objectStore(H).delete(d)), n.oncomplete = () => i.close();
  }).catch(() => {
  });
}
function co({ meta: o, className: i }) {
  const [n, d] = g(null), [h, b] = g(!1);
  return $(() => {
    let w = !1, m = null;
    return lr(o.id).then((v) => {
      if (!w) {
        if (!v) {
          b(!0);
          return;
        }
        m = URL.createObjectURL(v), d(m);
      }
    }), () => {
      w = !0, m && URL.revokeObjectURL(m);
    };
  }, [o.id]), h ? /* @__PURE__ */ a("span", { className: "markbot__thumb markbot__thumb--missing", children: "video missing" }) : /* @__PURE__ */ a("span", { className: `markbot__thumb-wrap is-video${i ? ` ${i}` : ""}`, children: n && /* @__PURE__ */ a(
    "video",
    {
      className: "markbot__thumb",
      src: `${n}#t=0.1`,
      muted: !0,
      preload: "metadata",
      title: `Click to download ${o.name}`,
      onClick: (w) => {
        w.stopPropagation();
        const m = document.createElement("a");
        m.href = n, m.download = o.name, m.click();
      }
    }
  ) });
}
const _o = 1280;
function cr(o) {
  return new Promise((i, n) => {
    const d = URL.createObjectURL(o), h = new Image();
    h.onload = () => {
      const b = Math.min(1, _o / Math.max(h.naturalWidth, h.naturalHeight)), w = document.createElement("canvas");
      w.width = Math.max(1, Math.round(h.naturalWidth * b)), w.height = Math.max(1, Math.round(h.naturalHeight * b));
      const m = w.getContext("2d");
      if (!m) {
        URL.revokeObjectURL(d), n(new Error("no canvas"));
        return;
      }
      m.fillStyle = "#fff", m.fillRect(0, 0, w.width, w.height), m.drawImage(h, 0, 0, w.width, w.height), URL.revokeObjectURL(d), i(w.toDataURL("image/jpeg", 0.85));
    }, h.onerror = () => {
      URL.revokeObjectURL(d), n(new Error("not an image"));
    }, h.src = d;
  });
}
async function dr(o) {
  try {
    const i = new Image();
    i.src = o, await i.decode();
    const n = document.createElement("canvas");
    n.width = i.naturalWidth, n.height = i.naturalHeight, n.getContext("2d")?.drawImage(i, 0, 0);
    const d = await new Promise((h) => n.toBlob(h, "image/png"));
    return d ? (await navigator.clipboard.write([new ClipboardItem({ "image/png": d })]), !0) : !1;
  } catch {
    return !1;
  }
}
async function mr(o) {
  try {
    const i = await Promise.all(
      o.map(async (l) => {
        const y = new Image();
        return y.src = l, await y.decode(), y;
      })
    ), n = Math.min(_o, Math.max(...i.map((l) => l.naturalWidth))), d = i.length > 1 ? 16 : 0, h = i.map((l) => Math.round(l.naturalHeight * Math.min(1, n / l.naturalWidth))), b = i.map((l) => Math.round(l.naturalWidth * Math.min(1, n / l.naturalWidth))), w = document.createElement("canvas");
    w.width = n, w.height = h.reduce((l, y) => l + y, 0) + d * (i.length - 1);
    const m = w.getContext("2d");
    if (!m) return null;
    m.fillStyle = "#fff", m.fillRect(0, 0, w.width, w.height);
    let v = 0;
    return i.forEach((l, y) => {
      m.drawImage(l, 0, v, b[y], h[y]), i.length > 1 && (m.fillStyle = "#1a1a1a", m.beginPath(), m.arc(26, v + 26, 16, 0, Math.PI * 2), m.fill(), m.fillStyle = "#fff", m.font = "600 18px system-ui, sans-serif", m.textAlign = "center", m.textBaseline = "middle", m.fillText(String(y + 1), 26, v + 27)), v += h[y] + d;
    }), await new Promise((l) => w.toBlob(l, "image/png"));
  } catch {
    return null;
  }
}
function kt(o) {
  const i = Array.from(o.dataTransfer?.types ?? []);
  return i.includes("Files") || i.includes("text/uri-list");
}
function Re(o, i) {
  return `${i}::${o.tag}.${o.classes.join(".")}::${o.textExcerpt}`;
}
function Et(o) {
  const i = o.tagName.toLowerCase(), n = Array.from(o.classList), d = (o.textContent ?? "").trim().slice(0, 60);
  let h = d;
  if (!h) {
    const m = o.getAttribute("alt") ?? o.querySelector("[alt]")?.getAttribute("alt") ?? null, v = o.getAttribute("aria-label");
    if (m)
      h = `alt:${m}`;
    else if (v)
      h = `aria-label:${v}`;
    else if (o.firstElementChild) {
      const l = o.firstElementChild, y = l.classList[0];
      h = y ? `${l.tagName.toLowerCase()}.${y}` : l.tagName.toLowerCase();
    }
  }
  let b = null;
  const w = n.length ? `${i}.${n.join(".")}` : i;
  try {
    const m = o.ownerDocument, v = Array.from(m.querySelectorAll(w)).filter(
      (l) => (l.textContent ?? "").trim().slice(0, 60) === d
    );
    v.length > 1 && (b = v.indexOf(o));
  } catch {
  }
  return {
    tag: i,
    classes: n,
    textExcerpt: b !== null ? `${h} [#${b + 1}]` : h
  };
}
function mo(o, i) {
  const n = o.classes.length ? `${o.tag}.${o.classes.join(".")}` : o.tag, d = Re(o, i);
  try {
    return Array.from(document.querySelectorAll(n)).find((b) => Re(Et(b), i) === d) ?? null;
  } catch {
    return null;
  }
}
function po(o) {
  const i = o.comment || (o.tagChange ? `element → <${o.tagChange.to}>` : "type change only");
  return i.length > 70 ? `${i.slice(0, 67)}...` : i;
}
function pr(o) {
  return Array.from(o.childNodes).some(
    (i) => i.nodeType === Node.TEXT_NODE && (i.textContent ?? "").trim().length > 0
  );
}
function Te(o, i) {
  const n = yt(o);
  switch (i) {
    case "fontSize":
      return parseFloat(n.fontSize) || 16;
    case "fontWeight":
      return parseFloat(n.fontWeight) || 400;
    case "letterSpacing":
      return n.letterSpacing === "normal" ? 0 : parseFloat(n.letterSpacing) || 0;
    case "lineHeight": {
      if (n.lineHeight === "normal") return 1.2;
      if (n.lineHeight.endsWith("px")) {
        const d = parseFloat(n.fontSize) || 16;
        return Math.round(parseFloat(n.lineHeight) / d * 100) / 100;
      }
      return parseFloat(n.lineHeight) || 1.2;
    }
  }
}
function ho(o, i) {
  switch (o) {
    case "fontWeight":
      return { min: 100, max: 900, step: 100 };
    case "lineHeight":
      return { min: Math.max(0.8, i - 0.8), max: i + 0.8, step: 0.1 };
    case "letterSpacing":
      return { min: i - 4, max: i + 4, step: 0.1 };
    default: {
      const n = Math.max(i, 8);
      return { min: Math.max(0, i - n), max: i + n, step: 1 };
    }
  }
}
function hr(o, i, n) {
  switch (i) {
    case "fontSize":
      o.style.fontSize = `${n}px`;
      break;
    case "fontWeight":
      o.style.fontWeight = String(n);
      break;
    case "letterSpacing":
      o.style.letterSpacing = `${n}px`;
      break;
    case "lineHeight":
      o.style.lineHeight = String(n);
      break;
  }
}
function Le(o, i) {
  return o === "fontWeight" || o === "lineHeight" ? String(i) : `${i}px`;
}
function ur(o) {
  const i = /* @__PURE__ */ new Map();
  return o.forEach((n) => {
    const d = i.get(n.page) ?? [];
    d.push(n), i.set(n.page, d);
  }), i;
}
function fr(o) {
  const i = o.classes.length ? `.${o.classes.join(".")}` : "";
  return `${o.tag}${i}`;
}
function St(o) {
  if (!o.viewport) return null;
  const i = vt.find((n) => n.id === o.viewport)?.label ?? o.viewport;
  return o.allSizes ? `${i} (all sizes)` : `${i} only`;
}
function uo(o, i) {
  const d = [`# Studio notes — ${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}`, ""], h = [];
  return ur(o).forEach((b, w) => {
    d.push(`## ${w}`), b.forEach((m) => {
      if (m.region) {
        const { width: l, height: y } = m.region;
        d.push(`- **drawn area** (${Math.round(l)}×${Math.round(y)})`);
      } else {
        const l = m.locator.textExcerpt ? ` ("${m.locator.textExcerpt}")` : "";
        d.push(`- **${fr(m.locator)}**${l}`);
      }
      const v = St(m);
      if (v && d.push(`  Scope: ${v}`), m.comment && d.push(`  Comment: ${m.comment}`), m.videos?.length) {
        const l = m.videos.length;
        d.push(
          `  Video${l > 1 ? "s" : ""}: ${m.videos.map((y) => y.name).join(", ")} — attached to this note, shared separately`
        );
      }
      if (m.images?.length) {
        const l = m.images.length;
        if (i) {
          const y = m.images.map((M) => (h.push(M), `#${h.length}`));
          d.push(`  Image${l > 1 ? "s" : ""}: ${y.join(", ")} — attached to this paste`);
        } else
          d.push(`  Image${l > 1 ? "s" : ""}: ${l} attached to this note — pasted into the chat separately`);
      }
      m.tagChange && d.push(`  - element: <${m.tagChange.from}> → <${m.tagChange.to}>`), m.changes.forEach((l) => {
        d.push(`  - ${ze[l.property]}: ${l.before} → ${l.after}`);
      }), d.push("");
    });
  }), { markdown: d.join(`
`).trim() + `
`, images: h };
}
function br() {
  const [o, i] = g("view"), [n, d] = g(null), [h, b] = g(() => {
    try {
      const e = localStorage.getItem(to);
      return e === "one" || e === "two" ? e : "off";
    } catch {
      return "off";
    }
  }), w = (e) => {
    b(e);
    try {
      localStorage.setItem(to, e);
    } catch {
    }
  }, [m, v] = g(null), [l, y] = g(null), [M, te] = g(null), [j, Me] = g(null), [oe, Nt] = g(null), [D, W] = g(/* @__PURE__ */ new Set()), [$t, pe] = g({}), [xo, Ie] = g({}), [Tt, Oe] = g(""), [Pe, De] = g(1), [ko, Ae] = g(""), [re, he] = g(""), [I, ne] = g([]), [R, ae] = g([]), [Fe, We] = g(!1), [wo, Lt] = g(!1), [Ue, P] = g(null), [Ye, ue] = g(!1), [Be, fe] = g(!0), [Xe, V] = g(!1), [S, ie] = g([]), [yo, He] = g("idle"), [be, je] = g(!1), [vo, zt] = g(/* @__PURE__ */ new Set()), [ge, Rt] = g(null), [L, Eo] = g(1), [Ve, So] = g(!1), [Co, No] = g([]), [Ke, Mt] = g({ x: 0, y: 0 }), K = 12, It = (e, t, r, c, s, f) => ({
    x: Math.min(
      Math.max(e, K - r),
      Math.max(K - r, window.innerWidth - s - K - r)
    ),
    y: Math.min(
      Math.max(t, K - c),
      Math.max(K - c, window.innerHeight - f - K - c)
    )
  }), $o = (e, t, r, c) => {
    const s = e.currentTarget;
    s.setPointerCapture(e.pointerId);
    const f = e.clientX, _ = e.clientY, E = { ...t }, x = s.parentElement?.getBoundingClientRect(), T = (x?.left ?? 0) - E.x, N = (x?.top ?? 0) - E.y, O = x?.width ?? 0, U = x?.height ?? 0, k = (Y) => It(
      E.x + (Y.clientX - f),
      E.y + (Y.clientY - _),
      T,
      N,
      O,
      U
    ), me = (Y) => r(k(Y)), Se = (Y) => {
      s.removeEventListener("pointermove", me), s.removeEventListener("pointerup", Se);
      const Ce = k(Y);
      try {
        localStorage.setItem(c, JSON.stringify(Ce));
      } catch {
      }
    };
    s.addEventListener("pointermove", me), s.addEventListener("pointerup", Se);
  };
  $(() => {
    const e = document.querySelector(".markbot__bar")?.getBoundingClientRect();
    try {
      const t = localStorage.getItem(Jt);
      if (t && e) {
        const r = JSON.parse(t);
        Mt(It(r.x, r.y, e.left, e.top, e.width, e.height));
      }
    } catch {
    }
  }, []);
  const To = 280, se = 8, [Ge, _e] = g(null), qe = (e, t) => ({
    left: Math.min(Math.max(e, se), Math.max(se, window.innerWidth - To - se)),
    // Only the handle has to stay reachable, not the whole panel.
    top: Math.min(Math.max(t, se), Math.max(se, window.innerHeight - 60))
  });
  $(() => {
    try {
      const e = localStorage.getItem(bt);
      if (e) {
        const t = JSON.parse(e);
        typeof t.left == "number" && typeof t.top == "number" && _e(qe(t.left, t.top));
      }
    } catch {
    }
  }, []);
  const Ot = (e) => e instanceof Element && !!e.closest('textarea, input, select, button, a, label, video, img, [contenteditable="true"]'), Lo = (e) => {
    if (e.button !== 0 || Ot(e.target) || window.innerWidth <= qt) return;
    const t = e.currentTarget, r = t.getBoundingClientRect(), c = e.clientX, s = e.clientY, f = c - r.left, _ = s - r.top;
    let E = !1;
    const u = (N) => qe(N.clientX - f, N.clientY - _), x = (N) => {
      if (!E) {
        if (Math.hypot(N.clientX - c, N.clientY - s) < 4) return;
        E = !0, t.setPointerCapture(N.pointerId), t.classList.add("is-moving");
      }
      window.getSelection()?.removeAllRanges(), _e(u(N));
    }, T = (N) => {
      if (t.removeEventListener("pointermove", x), t.removeEventListener("pointerup", T), t.removeEventListener("pointercancel", T), t.classList.remove("is-moving"), !E) return;
      const O = u(N);
      _e(O);
      try {
        localStorage.setItem(bt, JSON.stringify(O));
      } catch {
      }
    };
    t.addEventListener("pointermove", x), t.addEventListener("pointerup", T), t.addEventListener("pointercancel", T);
  }, zo = () => {
    _e(null);
    try {
      localStorage.removeItem(bt);
    } catch {
    }
  }, Je = z(null), [Ze, Pt] = g(null), xe = (e) => {
    const t = e?.querySelector(".is-active");
    return t ? { left: t.offsetLeft, width: t.offsetWidth } : null;
  };
  ft(() => {
    Pt(xe(Je.current));
  }, [o]);
  const Qe = z(null), [et, Dt] = g(null);
  ft(() => {
    Dt(xe(Qe.current));
  }, [h, n]), $(() => {
    const e = () => {
      Pt(xe(Je.current)), Dt(xe(Qe.current));
    };
    return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []);
  const le = z({}), A = z(""), G = z(null), At = z(0), ke = z(
    null
  ), tt = z(!1), ce = z(null), Ft = z(null), ot = z(null), q = z(null), Ro = Vo(() => {
    if (!n) return "";
    const { pathname: e, search: t, hash: r } = window.location;
    return `${e}${t ? `${t}&` : "?"}ds-preview=1${r}`;
  }, [n !== null]), [rt, Mo] = g(0), nt = z([]);
  $(() => {
    ie(nr());
  }, []), $(
    () => () => {
      ce.current && clearTimeout(ce.current);
    },
    []
  ), ft(() => {
    const e = Ft.current;
    e && (e.style.height = "auto", e.style.height = `${e.scrollHeight}px`);
  }, [re, l]);
  const at = (e) => e instanceof Element && !!e.closest("[data-markbot-ui]"), F = B(
    (e) => {
      const t = e.getBoundingClientRect();
      if (e.ownerDocument === document) return t;
      const r = q.current;
      if (!r) return t;
      const c = r.getBoundingClientRect(), s = c.top + t.top * L, f = t.height * L;
      return {
        top: s,
        left: c.left + t.left * L,
        width: t.width * L,
        height: f,
        bottom: s + f
      };
    },
    [L]
  ), it = B(
    (e, t, r) => {
      if (e === document) return { x: t, y: r };
      const c = q.current;
      if (!c) return { x: t, y: r };
      const s = c.getBoundingClientRect();
      return { x: s.left + t * L, y: s.top + r * L };
    },
    [L]
  ), X = B((e, t) => {
    t.forEach((c) => {
      c === "scale" ? Zt.forEach((s) => e.style.removeProperty(s)) : e.style.removeProperty(qo[c]);
    });
    const r = A.current;
    r && Z(e) !== r && Qt(e, r);
  }, []), we = B(() => {
    y(null), Me(null), te(null), W(/* @__PURE__ */ new Set()), pe({}), Ie({}), Oe(""), De(1), Ae(""), he(""), ne([]), ae([]), P(null), ue(!1), fe(!0), le.current = {}, A.current = "", G.current = null;
  }, []), st = B(
    (e) => {
      l && l !== e && X(l, D);
      const t = {}, r = {}, c = {};
      gt.forEach((s) => {
        const f = Te(e, s);
        t[s] = Le(s, f), r[s] = f, c[s] = ho(s, f);
      }), t.fontFamily = er(e), t.scale = "1x", le.current = t, A.current = Z(e), G.current = Et(e), At.current = e.getBoundingClientRect().width, W(/* @__PURE__ */ new Set()), pe(r), Ie(c), Oe(""), De(1), Ae(Z(e)), he(""), ne([]), ae([]), P(null), ue(!1), fe(n !== "phone"), Me(null), y(e), te(F(e)), v(null);
    },
    [l, D, X, F, n]
  ), lt = B(
    (e) => {
      l && X(l, D), G.current = null, A.current = "", W(/* @__PURE__ */ new Set()), he(""), ne([]), ae([]), P(null), ue(!1), fe(n !== "phone"), y(null), Me({
        x: e.left + window.scrollX,
        y: e.top + window.scrollY,
        width: e.width,
        height: e.height
      }), te(e), v(null);
    },
    [l, D, X, n]
  );
  $(() => {
    if (o !== "annotate") return;
    const e = 6, t = (u, x, T, N, O) => {
      const U = it(u, x, T), k = it(u, N, O), me = Math.min(U.y, k.y), Se = Math.min(U.x, k.x), Y = Math.abs(k.x - U.x), Ce = Math.abs(k.y - U.y);
      return { top: me, left: Se, width: Y, height: Ce, bottom: me + Ce };
    }, r = (u) => {
      const x = ke.current;
      if (x) {
        const T = t(x.doc, x.startX, x.startY, u.clientX, u.clientY);
        (T.width > e || T.height > e) && (x.isDragging = !0, v(null), Nt(T));
        return;
      }
      if (at(u.target)) {
        v(null);
        return;
      }
      v(F(u.target));
    }, c = (u) => {
      at(u.target) || u.button !== 0 || (ke.current = {
        doc: u.currentTarget,
        startX: u.clientX,
        startY: u.clientY,
        isDragging: !1
      });
    }, s = (u) => {
      const x = ke.current;
      ke.current = null, Nt(null), !(!x || !x.isDragging) && (u.preventDefault(), u.stopImmediatePropagation(), tt.current = !0, lt(t(x.doc, x.startX, x.startY, u.clientX, u.clientY)));
    }, f = (u) => {
      if (at(u.target)) return;
      if (u.preventDefault(), u.stopImmediatePropagation(), tt.current) {
        tt.current = !1;
        return;
      }
      const x = u.target, T = u.altKey && x.parentElement ? x.parentElement : x;
      st(T);
    }, _ = [document], E = n ? q.current?.contentDocument : null;
    return E && _.push(E), _.forEach((u) => {
      u.addEventListener("mousemove", r, !0), u.addEventListener("mousedown", c, !0), u.addEventListener("mouseup", s, !0), u.addEventListener("click", f, !0);
    }), () => {
      _.forEach((u) => {
        u.removeEventListener("mousemove", r, !0), u.removeEventListener("mousedown", c, !0), u.removeEventListener("mouseup", s, !0), u.removeEventListener("click", f, !0);
      });
    };
  }, [o, st, lt, F, it, n, rt]), $(() => {
    if (o !== "annotate") return;
    const e = n ? q.current?.contentDocument : null;
    return document.documentElement.style.cursor = "crosshair", e && (e.documentElement.style.cursor = "crosshair"), () => {
      document.documentElement.style.cursor = "", e && (e.documentElement.style.cursor = "");
    };
  }, [o, n, rt]), $(() => {
    if (!l) return;
    const e = () => te(F(l)), t = new ResizeObserver(e);
    t.observe(l), window.addEventListener("scroll", e, { passive: !0, capture: !0 }), window.addEventListener("resize", e);
    const r = l.ownerDocument.defaultView;
    return r && r !== window && r.addEventListener("scroll", e, { passive: !0, capture: !0 }), () => {
      t.disconnect(), window.removeEventListener("scroll", e, !0), window.removeEventListener("resize", e), r && r !== window && r.removeEventListener("scroll", e, !0);
    };
  }, [l, F]), $(() => {
    if (!n) return;
    const e = vt.find((r) => r.id === n);
    if (!e) return;
    const t = () => {
      const r = window.innerWidth - 64, c = window.innerHeight - 128;
      Eo(Math.min(1, r / e.width, c / e.height));
    };
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, [n]), $(() => {
    const e = (t) => {
      t.key !== "Escape" || t.repeat || (t.preventDefault(), t.stopImmediatePropagation(), ct(o === "view" ? "annotate" : "view"));
    };
    return window.addEventListener("keydown", e, !0), () => window.removeEventListener("keydown", e, !0);
  }), $(() => {
    const e = (t) => {
      if (t.key.toLowerCase() !== "c" || t.ctrlKey || t.metaKey || t.altKey) return;
      const r = document.activeElement;
      r instanceof HTMLElement && (r.tagName === "INPUT" || r.tagName === "TEXTAREA" || r.isContentEditable) || So((s) => !s);
    };
    return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
  }, []), $(() => {
    if (!M) return;
    const e = (t) => {
      Array.from(t.dataTransfer?.types ?? []).includes("Files") && t.preventDefault();
    };
    return window.addEventListener("dragover", e), window.addEventListener("drop", e), () => {
      window.removeEventListener("dragover", e), window.removeEventListener("drop", e);
    };
  }, [M]), $(() => {
    const e = (c) => {
      if (c.key !== "Tab" || c.ctrlKey || c.metaKey || c.altKey) return;
      const s = c.target?.ownerDocument ?? document, f = s.activeElement, _ = ["text", "search", "email", "url", "tel", "password", "number", ""];
      f instanceof (s.defaultView?.HTMLElement ?? HTMLElement) && (f.tagName === "TEXTAREA" || f.isContentEditable || f.tagName === "INPUT" && _.includes(f.type)) || (c.preventDefault(), c.stopPropagation(), f instanceof HTMLElement && f !== s.body && f.blur(), d((u) => u === "phone" ? null : "phone"));
    }, t = [document], r = n ? q.current?.contentDocument : null;
    return r && t.push(r), t.forEach((c) => c.addEventListener("keydown", e, !0)), () => t.forEach((c) => c.removeEventListener("keydown", e, !0));
  }, [n, rt]), $(() => {
    if (!Ve) {
      nt.current = [];
      return;
    }
    const e = window.location.pathname;
    nt.current = S.filter((s) => s.page === e && (s.allSizes || s.viewport === n)).map((s) => {
      if (s.region) return { id: s.id, text: po(s), region: s.region };
      const f = mo(s.locator, e);
      return f ? { id: s.id, text: po(s), el: f } : null;
    }).filter(
      (s) => s !== null
    );
    let t = 0;
    const r = () => {
      No(
        nt.current.map((s) => ({
          id: s.id,
          text: s.text,
          isRegion: "region" in s,
          rect: "region" in s ? {
            top: s.region.y - window.scrollY,
            left: s.region.x - window.scrollX,
            width: s.region.width,
            height: s.region.height,
            bottom: s.region.y - window.scrollY + s.region.height
          } : F(s.el)
        }))
      );
    };
    r();
    const c = () => {
      t || (t = requestAnimationFrame(() => {
        t = 0, r();
      }));
    };
    return window.addEventListener("scroll", c, { passive: !0, capture: !0 }), window.addEventListener("resize", c), () => {
      t && cancelAnimationFrame(t), window.removeEventListener("scroll", c, !0), window.removeEventListener("resize", c);
    };
  }, [Ve, S, n, F]);
  const Io = (e, t) => {
    l && (W((r) => new Set(r).add(e)), hr(l, e, t), pe((r) => ({ ...r, [e]: t })));
  }, Oo = (e) => {
    if (!l) return;
    if (De(e), e === 1) {
      Zt.forEach((r) => l.style.removeProperty(r)), W((r) => {
        const c = new Set(r);
        return c.delete("scale"), c;
      });
      return;
    }
    const t = At.current * e;
    l.style.width = `${Math.round(t)}px`, l.style.maxWidth = "none", l.style.height = "auto", l.style.marginInline = "auto", W((r) => new Set(r).add("scale"));
  }, Po = (e) => {
    l && (Oe(e), e ? (l.style.fontFamily = e, W((t) => new Set(t).add("fontFamily"))) : (l.style.removeProperty("font-family"), W((t) => {
      const r = new Set(t);
      return r.delete("fontFamily"), r;
    })));
  }, Do = (e) => {
    if (!l || e === Z(l)) return;
    const t = Qt(l, e);
    Ae(e), y(t), te(F(t));
    const r = {}, c = {};
    gt.forEach((s) => {
      const f = Te(t, s);
      r[s] = f, c[s] = ho(s, f);
    }), pe(r), Ie(c);
  }, Ao = B(() => {
    l && X(l, D), we();
  }, [l, D, X, we]), ye = async (e) => {
    const t = Array.from(e), r = (k) => k.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|avif|bmp|svg)$/i.test(k.name), c = t.filter(r), s = t.filter((k) => !r(k) && so(k));
    if (c.length + s.length === 0) {
      P({ text: "That isn't an image or video file.", error: !0 });
      return;
    }
    let f = $e - I.length - R.length;
    if (f <= 0) {
      P({ text: `Up to ${$e} files per note.`, error: !0 });
      return;
    }
    let _ = 0, E = 0, u = null;
    const x = c.slice(0, f);
    f -= x.length;
    const N = (await Promise.all(x.map((k) => cr(k).catch(() => null)))).filter((k) => !!k);
    N.length < x.length && (u = "Couldn't read that image (try a PNG or JPEG)."), N.length && (ne((k) => [...k, ...N].slice(0, $e)), _ = N.length);
    const O = [];
    for (const k of s.slice(0, Math.max(0, f))) {
      if (k.size > io) {
        u = `${k.name} is over ${io / 1024 / 1024}MB.`;
        continue;
      }
      O.push({
        id: crypto.randomUUID(),
        name: k.name,
        type: k.type || "video/mp4",
        size: k.size,
        blob: k,
        url: URL.createObjectURL(k)
      });
    }
    if (O.length && (ae((k) => [...k, ...O]), E = O.length), _ + E === 0) {
      P({ text: u ?? "Couldn't attach that file.", error: !0 });
      return;
    }
    const U = [
      _ ? `${_} image${_ > 1 ? "s" : ""}` : null,
      E ? `${E} video${E > 1 ? "s" : ""}` : null
    ].filter(Boolean);
    P({ text: `${U.join(" and ")} attached${u ? ` — ${u}` : ""}`, error: !1 });
  }, Fo = async (e) => {
    try {
      const r = await (await fetch(e)).blob();
      await ye([new File([r], "dropped-image", { type: r.type || "image/png" })]);
    } catch {
      P({ text: "Couldn't fetch that image — save it and drop the file instead.", error: !0 });
    }
  }, Wt = async (e) => {
    await dr(e) && (Lt(!0), setTimeout(() => Lt(!1), 1400));
  }, Ut = () => {
    if (R.forEach((_) => void sr(_.id, _.blob)), j) {
      const _ = [
        ...S,
        {
          id: crypto.randomUUID(),
          page: window.location.pathname,
          locator: { tag: "region", classes: [], textExcerpt: "" },
          region: j,
          comment: re,
          ...I.length > 0 && { images: I },
          ...R.length > 0 && {
            videos: R.map(({ id: E, name: u, type: x, size: T }) => ({ id: E, name: u, type: x, size: T }))
          },
          changes: [],
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          viewport: n,
          allSizes: Be
        }
      ];
      ie(_), Ne(_), we();
      return;
    }
    if (!l) return;
    const e = window.location.pathname, t = G.current ?? Et(l), r = A.current, c = Z(l), s = Array.from(D).map((_) => _ === "fontFamily" ? {
      property: _,
      before: le.current.fontFamily ?? "inherit",
      after: Tt
    } : _ === "scale" ? { property: _, before: "1x", after: `${Pe}x` } : {
      property: _,
      before: le.current[_] ?? Le(_, Te(l, _)),
      after: Le(_, $t[_] ?? Te(l, _))
    }), f = [
      ...S,
      {
        id: crypto.randomUUID(),
        page: e,
        locator: t,
        comment: re,
        ...I.length > 0 && { images: I },
        ...R.length > 0 && {
          videos: R.map(({ id: _, name: E, type: u, size: x }) => ({ id: _, name: E, type: u, size: x }))
        },
        changes: s,
        ...c !== r && { tagChange: { from: r, to: c } },
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        viewport: n,
        allSizes: Be
      }
    ];
    ie(f), Ne(f), X(l, D), we();
  }, Yt = (e) => {
    ie((t) => {
      lo(t.find((c) => c.id === e)?.videos?.map((c) => c.id) ?? []);
      const r = t.filter((c) => c.id !== e);
      return Ne(r), r;
    });
  }, Wo = () => {
    lo(S.flatMap((e) => e.videos?.map((t) => t.id) ?? [])), ie([]), Ne([]), je(!1);
  }, Bt = (e) => {
    if (e.page !== window.location.pathname) return;
    if (e.region) {
      lt({
        top: e.region.y - window.scrollY,
        left: e.region.x - window.scrollX,
        width: e.region.width,
        height: e.region.height,
        bottom: e.region.y - window.scrollY + e.region.height
      }), V(!1);
      return;
    }
    const t = mo(e.locator, e.page);
    t && (st(t), V(!1));
  };
  $(() => {
    je(!1), zt(/* @__PURE__ */ new Set());
  }, [S]), $(() => {
    if (!Xe) return;
    const e = (t) => {
      ot.current && !ot.current.contains(t.target) && V(!1);
    };
    return document.addEventListener("mousedown", e, !0), () => document.removeEventListener("mousedown", e, !0);
  }, [Xe]);
  const Uo = B(async () => {
    ce.current && clearTimeout(ce.current);
    try {
      let e = !1;
      const t = uo(S, !0);
      if (t.images.length && typeof ClipboardItem < "u") {
        const r = await mr(t.images);
        if (r)
          try {
            await navigator.clipboard.write([
              new ClipboardItem({
                "text/plain": new Blob([t.markdown], { type: "text/plain" }),
                "image/png": r
              })
            ]), e = !0;
          } catch {
          }
      }
      e || await navigator.clipboard.writeText(uo(S, !1).markdown), He("idle"), je(!0), zt(new Set(S.map((r) => r.id)));
    } catch {
      He("failed"), ce.current = setTimeout(() => He("idle"), Go);
    }
  }, [S]), Yo = () => {
    V(!0), be ? Wo() : Uo();
  }, ct = (e) => {
    e !== o && ((l || j) && Ao(), v(null), i(e));
  }, Bo = !!l && Z(l) !== A.current, Xt = re.trim().length > 0 || I.length > 0 || R.length > 0 || D.size > 0 || Bo, dt = l && G.current ? (() => {
    const e = window.location.pathname, t = Re(G.current, e);
    return S.filter((r) => r.page === e && Re(r.locator, e) === t);
  })() : [], C = vt.find((e) => e.id === n) ?? null, mt = S.filter((e) => e.allSizes || e.viewport === n), Ht = S.length - mt.length, jt = window.location.pathname, de = /* @__PURE__ */ new Map();
  mt.forEach((e) => {
    const t = new Date(e.createdAt).getTime();
    t > (de.get(e.page) ?? -1 / 0) && de.set(e.page, t);
  });
  const ve = Array.from(de.keys()).sort(
    (e, t) => (de.get(t) ?? 0) - (de.get(e) ?? 0)
  ), J = ge && (ge === "__all__" || ve.includes(ge)) ? ge : ve.includes(jt) ? jt : "__all__", Vt = [...mt].sort(
    (e, t) => new Date(t.createdAt).getTime() - new Date(e.createdAt).getTime()
  ), Kt = J === "__all__" ? Vt : Vt.filter((e) => e.page === J), pt = be ? vo : /* @__PURE__ */ new Set(), Xo = yo === "failed" ? "Couldn't copy" : be ? "Clear" : "Copy brief", Ho = 200, Ee = 60, ht = 6, jo = Co.map((e) => {
    const t = e.rect.left, r = e.rect.top, c = Math.min(t + 18, window.innerWidth - 210), s = Math.min(Math.max(r, 8), window.innerHeight - 50);
    return { ...e, dotX: t, dotY: r, labelX: c, labelY: s };
  }), Gt = [], ut = [...jo].sort((e, t) => e.labelY - t.labelY || e.labelX - t.labelX).map((e) => {
    let t = e.labelY, r = !0;
    for (; r; ) {
      r = !1;
      for (const s of Gt) {
        const f = Math.abs(s.labelX - e.labelX) < Ho, _ = t < s.labelY + Ee + ht && t + Ee + ht > s.labelY;
        f && _ && (t = s.labelY + Ee + ht, r = !0);
      }
    }
    const c = { ...e, labelY: Math.min(t, window.innerHeight - Ee - 8) };
    return Gt.push(c), c;
  });
  return /* @__PURE__ */ p("div", { "data-markbot-ui": !0, className: "markbot", children: [
    /* @__PURE__ */ p(
      "div",
      {
        className: "markbot__bar",
        style: { translate: `${Ke.x}px ${Ke.y}px` },
        ref: ot,
        onMouseLeave: () => V(!1),
        children: [
          Xe && /* @__PURE__ */ p(Q, { children: [
            /* @__PURE__ */ p("div", { className: "markbot__notes-dropdown", children: [
              Ht > 0 && /* @__PURE__ */ p("p", { className: "markbot__tray-hint", children: [
                "Showing ",
                C ? C.label : "Web",
                " — ",
                Ht,
                " more saved for other sizes."
              ] }),
              ve.length > 1 && /* @__PURE__ */ p("div", { className: "markbot__tray-tabs", role: "tablist", "aria-label": "Notes by page", children: [
                ve.map((e) => /* @__PURE__ */ a(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": J === e,
                    className: `markbot__tray-tab${J === e ? " is-active" : ""}`,
                    onClick: () => Rt(e),
                    title: e,
                    children: e.replace(/^\//, "").replace(/\/$/, "") || "/"
                  },
                  e
                )),
                /* @__PURE__ */ a(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": J === "__all__",
                    className: `markbot__tray-tab${J === "__all__" ? " is-active" : ""}`,
                    onClick: () => Rt("__all__"),
                    children: "All"
                  }
                )
              ] }),
              /* @__PURE__ */ a("div", { className: "markbot__tray-list", children: S.length === 0 ? /* @__PURE__ */ a("p", { className: "markbot__tray-empty", children: "No notes yet — switch to Annotate and click something." }) : Kt.length === 0 ? /* @__PURE__ */ p("p", { className: "markbot__tray-empty", children: [
                "Nothing for ",
                C ? C.label : "Web",
                " yet."
              ] }) : Kt.map((e) => {
                const t = e.page === window.location.pathname, r = pt.has(e.id);
                return /* @__PURE__ */ p(
                  "div",
                  {
                    className: `markbot__tray-item${t ? " is-reopenable" : ""}${r ? " is-copied" : ""}`,
                    onClick: t ? () => Bt(e) : void 0,
                    title: t ? "Click to reopen this element's notes" : void 0,
                    children: [
                      /* @__PURE__ */ a(
                        "button",
                        {
                          type: "button",
                          className: "markbot__tray-item-delete",
                          onClick: (c) => {
                            c.stopPropagation(), Yt(e.id);
                          },
                          "aria-label": "Delete annotation",
                          children: "×"
                        }
                      ),
                      /* @__PURE__ */ a("div", { className: "markbot__tray-item-comment", children: e.comment || (e.tagChange ? /* @__PURE__ */ p("em", { children: [
                        "element → <",
                        e.tagChange.to,
                        ">"
                      ] }) : e.images?.length || e.videos?.length ? null : /* @__PURE__ */ a("em", { children: "type change only" })) }),
                      e.videos?.length ? /* @__PURE__ */ a("div", { className: "markbot__thumbs", children: e.videos.map((c) => /* @__PURE__ */ a(co, { meta: c }, c.id)) }) : null,
                      e.images?.length ? /* @__PURE__ */ a("div", { className: "markbot__thumbs", children: e.images.map((c, s) => /* @__PURE__ */ a(
                        "img",
                        {
                          className: "markbot__thumb",
                          src: c,
                          alt: `Attached image ${s + 1}`,
                          title: "Click to copy this image",
                          onClick: (f) => {
                            f.stopPropagation(), Wt(c);
                          }
                        },
                        s
                      )) }) : null
                    ]
                  },
                  e.id
                );
              }) })
            ] }),
            /* @__PURE__ */ a("span", { className: "markbot__bar-divider--h", "aria-hidden": "true" })
          ] }),
          C?.id === "phone" && /* @__PURE__ */ p(Q, { children: [
            /* @__PURE__ */ p("div", { className: "markbot__bar-row markbot__bar-row--thumbs", children: [
              /* @__PURE__ */ a("span", { className: "markbot__row-label", children: "Thumb zones" }),
              /* @__PURE__ */ p(
                "div",
                {
                  className: "markbot__modes",
                  ref: Qe,
                  role: "group",
                  "aria-label": "Thumb zone overlay",
                  children: [
                    et && /* @__PURE__ */ a(
                      "span",
                      {
                        className: "markbot__seg-indicator",
                        style: {
                          transform: `translateX(${et.left}px)`,
                          width: et.width
                        },
                        "aria-hidden": "true"
                      }
                    ),
                    tr.map((e) => /* @__PURE__ */ a(
                      "button",
                      {
                        type: "button",
                        className: `markbot__mode markbot__mode--sm${h === e.id ? " is-active" : ""}`,
                        "aria-pressed": h === e.id,
                        title: e.title,
                        onClick: () => w(e.id),
                        children: e.label
                      },
                      e.id
                    ))
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ a("span", { className: "markbot__bar-divider--h", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ p("div", { className: "markbot__bar-row markbot__bar-row--main", children: [
            /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                className: "markbot__grip",
                "aria-label": "Move the studio toolbar",
                onPointerDown: (e) => $o(e, Ke, Mt, Jt),
                children: /* @__PURE__ */ p("svg", { viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
                  /* @__PURE__ */ a("circle", { cx: "6", cy: "4", r: "1.35", fill: "currentColor" }),
                  /* @__PURE__ */ a("circle", { cx: "10", cy: "4", r: "1.35", fill: "currentColor" }),
                  /* @__PURE__ */ a("circle", { cx: "6", cy: "8", r: "1.35", fill: "currentColor" }),
                  /* @__PURE__ */ a("circle", { cx: "10", cy: "8", r: "1.35", fill: "currentColor" }),
                  /* @__PURE__ */ a("circle", { cx: "6", cy: "12", r: "1.35", fill: "currentColor" }),
                  /* @__PURE__ */ a("circle", { cx: "10", cy: "12", r: "1.35", fill: "currentColor" })
                ] })
              }
            ),
            /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                className: `markbot__phone-toggle${n === "phone" ? " is-active" : ""}`,
                "aria-pressed": n === "phone",
                onClick: () => d((e) => e === "phone" ? null : "phone"),
                "aria-label": "Toggle phone-width preview (390×844)",
                children: [
                  /* @__PURE__ */ p("svg", { viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
                    /* @__PURE__ */ a("rect", { x: "4", y: "1", width: "8", height: "14", rx: "2", stroke: "currentColor", strokeWidth: "1.3" }),
                    /* @__PURE__ */ a("circle", { cx: "8", cy: "12.3", r: "0.7", fill: "currentColor" })
                  ] }),
                  /* @__PURE__ */ a("span", { className: "markbot__hint", "aria-hidden": "true", children: "Tab" })
                ]
              }
            ),
            /* @__PURE__ */ a("span", { className: "markbot__bar-divider", "aria-hidden": "true" }),
            /* @__PURE__ */ p("div", { className: "markbot__modes", ref: Je, role: "group", "aria-label": "Studio mode", children: [
              Ze && /* @__PURE__ */ a(
                "span",
                {
                  className: "markbot__seg-indicator",
                  style: { transform: `translateX(${Ze.left}px)`, width: Ze.width },
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ p(
                "button",
                {
                  type: "button",
                  className: `markbot__mode${o === "view" ? " is-active" : ""}`,
                  "aria-pressed": o === "view",
                  onClick: () => ct("view"),
                  children: [
                    "View",
                    /* @__PURE__ */ a("span", { className: "markbot__hint", "aria-hidden": "true", children: "Esc" })
                  ]
                }
              ),
              /* @__PURE__ */ p(
                "button",
                {
                  type: "button",
                  className: `markbot__mode${o === "annotate" ? " is-active" : ""}`,
                  "aria-pressed": o === "annotate",
                  onClick: () => ct("annotate"),
                  children: [
                    "Annotate",
                    /* @__PURE__ */ a("span", { className: "markbot__hint", "aria-hidden": "true", children: "Esc" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ a("span", { className: "markbot__bar-divider", "aria-hidden": "true" }),
            /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                className: "markbot__notes-btn",
                onMouseEnter: () => V(!0),
                onClick: Yo,
                "aria-label": be ? `Clear ${S.length} saved notes` : `Copy brief of ${S.length} saved notes`,
                children: [
                  Xo,
                  S.length > 0 && /* @__PURE__ */ a("span", { className: "markbot__badge", "aria-hidden": "true", children: S.length })
                ]
              }
            )
          ] })
        ]
      }
    ),
    C && /* @__PURE__ */ p("div", { className: "markbot__frame-backdrop", children: [
      /* @__PURE__ */ p("div", { className: "markbot__frame-bar", children: [
        /* @__PURE__ */ p("span", { children: [
          C.label,
          " · ",
          C.width,
          "×",
          C.height,
          L < 1 && ` · ${Math.round(L * 100)}%`
        ] }),
        /* @__PURE__ */ a("button", { type: "button", onClick: () => d(null), "aria-label": "Close preview", children: "×" }),
        C.id === "phone" && /* @__PURE__ */ a(
          "span",
          {
            className: `markbot__legend${h !== "off" ? " is-on" : ""}`,
            "aria-hidden": h === "off",
            children: ["comfort", "stretch", "risk"].map((e) => /* @__PURE__ */ p("span", { className: "markbot__legend-item", children: [
              /* @__PURE__ */ a("i", { style: { background: or[e] } }),
              e[0].toUpperCase() + e.slice(1)
            ] }, e))
          }
        )
      ] }),
      /* @__PURE__ */ a(
        "div",
        {
          className: "markbot__frame-fit",
          style: {
            width: C.width * L,
            height: C.height * L
          },
          children: /* @__PURE__ */ p(
            "div",
            {
              className: "markbot__frame-stage",
              style: {
                width: C.width,
                height: C.height,
                transform: `scale(${L})`
              },
              children: [
                /* @__PURE__ */ a(
                  "iframe",
                  {
                    ref: q,
                    title: `${C.label} preview`,
                    src: Ro,
                    onLoad: () => Mo((e) => e + 1)
                  }
                ),
                C.id === "phone" && /* @__PURE__ */ p(Q, { children: [
                  /* @__PURE__ */ a(ao, { mode: "one", visible: h === "one" }),
                  /* @__PURE__ */ a(ao, { mode: "two", visible: h === "two" })
                ] })
              ]
            }
          )
        }
      )
    ] }),
    o === "annotate" && !l && !j && m && /* @__PURE__ */ a(
      "div",
      {
        className: "markbot__highlight",
        style: {
          top: m.top,
          left: m.left,
          width: m.width,
          height: m.height
        }
      }
    ),
    o === "annotate" && oe && /* @__PURE__ */ a(
      "div",
      {
        className: "markbot__highlight",
        style: {
          top: oe.top,
          left: oe.left,
          width: oe.width,
          height: oe.height
        }
      }
    ),
    (l || j) && M && /* @__PURE__ */ p(Q, { children: [
      /* @__PURE__ */ a(
        "div",
        {
          className: "markbot__highlight",
          style: {
            top: M.top,
            left: M.left,
            width: M.width,
            height: M.height
          }
        }
      ),
      /* @__PURE__ */ p(
        "div",
        {
          className: `markbot__popover${Fe ? " is-dropping" : ""}`,
          onPointerDown: Lo,
          onDoubleClick: (e) => {
            Ot(e.target) || zo();
          },
          onDragEnter: (e) => {
            kt(e) && We(!0);
          },
          onDragOver: (e) => {
            kt(e) && (e.preventDefault(), e.dataTransfer.dropEffect = "copy");
          },
          onDragLeave: (e) => {
            e.currentTarget.contains(e.relatedTarget) || We(!1);
          },
          onDrop: (e) => {
            if (kt(e))
              if (e.preventDefault(), We(!1), e.dataTransfer.files.length > 0)
                ye(e.dataTransfer.files);
              else {
                const t = e.dataTransfer.getData("text/uri-list").split(`
`)[0]?.trim();
                t && Fo(t);
              }
          },
          style: window.innerWidth <= qt ? void 0 : Ge ? qe(Ge.left, Ge.top) : {
            top: Math.min(M.bottom + 8, window.innerHeight - 380),
            left: Math.min(
              Math.max(M.left, 8),
              window.innerWidth - 316
            )
          },
          children: [
            dt.length > 0 && /* @__PURE__ */ a("ul", { className: "markbot__existing", children: dt.map((e) => /* @__PURE__ */ p("li", { children: [
              /* @__PURE__ */ p("span", { children: [
                St(e) && /* @__PURE__ */ p("em", { className: "markbot__scope-badge", children: [
                  St(e),
                  " — "
                ] }),
                e.comment || (e.tagChange ? /* @__PURE__ */ p("em", { children: [
                  "element → <",
                  e.tagChange.to,
                  ">"
                ] }) : e.images?.length || e.videos?.length ? null : /* @__PURE__ */ a("em", { children: "type change only" })),
                e.videos?.length ? /* @__PURE__ */ a("span", { className: "markbot__thumbs", children: e.videos.map((t) => /* @__PURE__ */ a(co, { meta: t }, t.id)) }) : null,
                e.images?.length ? /* @__PURE__ */ a("span", { className: "markbot__thumbs", children: e.images.map((t, r) => /* @__PURE__ */ a(
                  "img",
                  {
                    className: "markbot__thumb",
                    src: t,
                    alt: `Attached image ${r + 1}`,
                    title: "Click to copy this image",
                    onClick: () => void Wt(t)
                  },
                  r
                )) }) : null
              ] }),
              /* @__PURE__ */ a(
                "button",
                {
                  type: "button",
                  onClick: () => Yt(e.id),
                  "aria-label": "Delete this note",
                  children: "×"
                }
              )
            ] }, e.id)) }),
            /* @__PURE__ */ a(
              "textarea",
              {
                ref: Ft,
                className: "markbot__comment",
                placeholder: dt.length > 0 ? "Add another note…" : "What's wrong with this?",
                value: re,
                rows: 2,
                onChange: (e) => he(e.target.value),
                onPaste: (e) => {
                  const t = Array.from(e.clipboardData.files).filter(
                    (r) => r.type.startsWith("image/") || so(r)
                  );
                  t.length !== 0 && (e.preventDefault(), ye(t));
                },
                onKeyDown: (e) => {
                  (e.metaKey || e.ctrlKey) && e.key === "Enter" && (e.preventDefault(), Xt && Ut());
                }
              }
            ),
            /* @__PURE__ */ p("label", { className: "markbot__scope-toggle", children: [
              /* @__PURE__ */ a(
                "input",
                {
                  type: "checkbox",
                  checked: Be,
                  onChange: (e) => fe(e.target.checked)
                }
              ),
              "Applies to all sizes",
              /* @__PURE__ */ p("span", { className: "markbot__scope-toggle-context", children: [
                "— viewing ",
                C ? C.label : "Web"
              ] })
            ] }),
            /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                className: "markbot__save",
                disabled: !Xt,
                onClick: Ut,
                children: "Save note"
              }
            ),
            /* @__PURE__ */ p("label", { className: `markbot__dropzone${Fe ? " is-over" : ""}${I.length + R.length ? " has-images" : ""}`, children: [
              /* @__PURE__ */ a(
                "input",
                {
                  type: "file",
                  accept: "image/*,video/*",
                  multiple: !0,
                  hidden: !0,
                  onChange: (e) => {
                    e.target.files && ye(e.target.files), e.target.value = "";
                  }
                }
              ),
              I.length + R.length > 0 && /* @__PURE__ */ p("span", { className: "markbot__thumbs markbot__thumbs--grid", children: [
                R.map((e) => /* @__PURE__ */ p("span", { className: "markbot__thumb-wrap is-video", children: [
                  /* @__PURE__ */ a("video", { className: "markbot__thumb", src: `${e.url}#t=0.1`, muted: !0, preload: "metadata" }),
                  /* @__PURE__ */ a(
                    "button",
                    {
                      type: "button",
                      className: "markbot__thumb-remove",
                      "aria-label": `Remove ${e.name}`,
                      onClick: (t) => {
                        t.preventDefault(), t.stopPropagation(), URL.revokeObjectURL(e.url), ae((r) => r.filter((c) => c.id !== e.id)), P(null);
                      },
                      children: "×"
                    }
                  )
                ] }, e.id)),
                I.map((e, t) => /* @__PURE__ */ p("span", { className: "markbot__thumb-wrap", children: [
                  /* @__PURE__ */ a("img", { className: "markbot__thumb", src: e, alt: `Attached image ${t + 1}` }),
                  /* @__PURE__ */ a(
                    "button",
                    {
                      type: "button",
                      className: "markbot__thumb-remove",
                      "aria-label": `Remove image ${t + 1}`,
                      onClick: (r) => {
                        r.preventDefault(), r.stopPropagation(), ne((c) => c.filter((s, f) => f !== t)), P(null);
                      },
                      children: "×"
                    }
                  )
                ] }, t))
              ] }),
              /* @__PURE__ */ a("span", { className: "markbot__dropzone-text", children: Fe ? "Release to attach" : I.length + R.length === 0 ? "Drop an image or video here, paste, or click to choose" : I.length + R.length < $e ? "Drop more, or click to add" : "File limit reached" }),
              Ue && /* @__PURE__ */ a("span", { className: `markbot__attach-note${Ue.error ? " is-error" : ""}`, children: Ue.text }),
              wo && /* @__PURE__ */ a("span", { className: "markbot__attach-note", children: "Copied to clipboard" })
            ] }),
            l && /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                "aria-expanded": Ye,
                className: `markbot__tweak${Ye ? " is-on" : ""}`,
                onClick: () => ue((e) => !e),
                children: [
                  /* @__PURE__ */ a("span", { children: "Tweak" }),
                  /* @__PURE__ */ a("svg", { className: "markbot__caret", width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true", children: /* @__PURE__ */ a("path", { d: "M3 5.25 L7 9.25 L11 5.25", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" }) })
                ]
              }
            ),
            l && Ye && /* @__PURE__ */ p("div", { className: "markbot__sliders", children: [
              /* @__PURE__ */ p("div", { className: "markbot__scale", children: [
                /* @__PURE__ */ a("span", { className: "markbot__scale-label", children: "scale" }),
                /* @__PURE__ */ a("div", { className: "markbot__scale-steps", children: Jo.map((e) => /* @__PURE__ */ p(
                  "button",
                  {
                    type: "button",
                    className: e === Pe ? "is-on" : void 0,
                    "aria-pressed": e === Pe,
                    onClick: () => Oo(e),
                    children: [
                      e,
                      "x"
                    ]
                  },
                  e
                )) })
              ] }),
              pr(l) && /* @__PURE__ */ p(Q, { children: [
                /* @__PURE__ */ p("div", { className: "markbot__font-row", children: [
                  /* @__PURE__ */ a("label", { htmlFor: "markbot-element", children: /* @__PURE__ */ a("span", { children: "element" }) }),
                  /* @__PURE__ */ a(
                    "select",
                    {
                      id: "markbot-element",
                      value: ko,
                      onChange: (e) => Do(e.target.value),
                      children: (_t.includes(A.current) ? _t : [A.current, ..._t]).map((e) => /* @__PURE__ */ p("option", { value: e, children: [
                        "<",
                        e,
                        ">",
                        e === A.current ? " — in the source" : ""
                      ] }, e))
                    }
                  )
                ] }),
                /* @__PURE__ */ p("div", { className: "markbot__font-row", children: [
                  /* @__PURE__ */ a("label", { htmlFor: "markbot-font", children: /* @__PURE__ */ a("span", { children: ze.fontFamily }) }),
                  /* @__PURE__ */ p(
                    "select",
                    {
                      id: "markbot-font",
                      value: Tt,
                      onChange: (e) => Po(e.target.value),
                      children: [
                        /* @__PURE__ */ p("option", { value: "", children: [
                          "Unchanged — ",
                          le.current.fontFamily ?? "inherit"
                        ] }),
                        /* @__PURE__ */ a("optgroup", { label: "On the site", children: go.map((e) => /* @__PURE__ */ p("option", { value: `var(${e.token})`, children: [
                          e.label,
                          " (",
                          e.note,
                          ")"
                        ] }, e.token)) }),
                        /* @__PURE__ */ a("optgroup", { label: "Try out — not installed on the site", children: Zo.map((e) => /* @__PURE__ */ p("option", { value: Qo(e.family), children: [
                          e.label,
                          " (variable)"
                        ] }, e.family)) })
                      ]
                    }
                  )
                ] }),
                gt.map((e) => {
                  const t = $t[e] ?? 0, r = xo[e] ?? { min: 0, max: 100, step: 1 };
                  return /* @__PURE__ */ p("div", { className: "markbot__slider-row", children: [
                    /* @__PURE__ */ p("label", { children: [
                      /* @__PURE__ */ a("span", { children: ze[e] }),
                      /* @__PURE__ */ a("span", { children: Le(e, t) })
                    ] }),
                    /* @__PURE__ */ a(
                      "input",
                      {
                        type: "range",
                        min: r.min,
                        max: r.max,
                        step: r.step,
                        value: t,
                        onChange: (c) => Io(e, parseFloat(c.target.value))
                      }
                    )
                  ] }, e);
                })
              ] })
            ] })
          ]
        }
      )
    ] }),
    Ve && !l && !j && ut.length > 0 && /* @__PURE__ */ p("div", { className: "markbot__markers", children: [
      /* @__PURE__ */ a("svg", { className: "markbot__markers-svg", children: ut.map((e) => /* @__PURE__ */ a(
        "line",
        {
          className: pt.has(e.id) ? "is-copied" : void 0,
          x1: e.dotX,
          y1: e.dotY,
          x2: e.labelX,
          y2: e.labelY + 10
        },
        e.id
      )) }),
      ut.map((e) => {
        const t = pt.has(e.id), r = (c) => {
          c.stopPropagation();
          const s = S.find((f) => f.id === e.id);
          s && Bt(s);
        };
        return /* @__PURE__ */ p("div", { children: [
          e.isRegion && /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: `markbot__marker-region${t ? " is-copied" : ""}`,
              style: {
                top: e.rect.top,
                left: e.rect.left,
                width: e.rect.width,
                height: e.rect.height
              },
              onClick: r,
              "aria-label": `Reopen note: ${e.text}`
            }
          ),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: `markbot__marker-dot${t ? " is-copied" : ""}`,
              style: { top: e.dotY, left: e.dotX },
              onClick: r,
              "aria-label": `Reopen note: ${e.text}`
            }
          ),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: `markbot__marker-label${t ? " is-copied" : ""}`,
              style: { top: e.labelY, left: e.labelX },
              onClick: r,
              children: e.text
            }
          )
        ] }, e.id);
      })
    ] })
  ] });
}
const gr = '.markbot{position:fixed;inset:auto;z-index:2147483647;font-family:ui-sans-serif,system-ui,sans-serif;font-size:13px;color:#1a1a1a}.markbot__bar{position:fixed;bottom:20px;right:20px;z-index:1;display:flex;flex-direction:column;align-items:stretch;gap:4px;padding:5px;background:#ffffffd1;backdrop-filter:blur(20px) saturate(180%);-webkit-backdrop-filter:blur(20px) saturate(180%);border:1px solid rgba(0,0,0,.08);border-top-color:#ffffffb3;border-radius:26px;box-shadow:0 6px 24px #0000002e}.markbot__bar-row{display:flex;align-items:center;gap:6px}.markbot__bar-divider{width:1px;height:22px;flex-shrink:0;background:#00000017}.markbot__modes{position:relative;display:flex;padding:2px;background:#0000000f;border-radius:999px}.markbot__seg-indicator{position:absolute;top:2px;bottom:2px;left:0;border-radius:999px;background:#1a1a1a;transition:transform .28s cubic-bezier(.34,1.56,.64,1),width .28s cubic-bezier(.34,1.56,.64,1);z-index:0}.markbot__mode{position:relative;z-index:1;padding:6px 14px;border:none;border-radius:999px;background:none;color:#52525b;font:inherit;font-weight:600;cursor:pointer;transition:color .15s ease-out}.markbot__mode.is-active{color:#fff}.markbot__mode{transition:color .15s ease-out,transform .16s cubic-bezier(.23,1,.32,1)}.markbot__mode:active{transform:scale(.97)}.markbot__phone-toggle{position:relative;display:grid;place-items:center;width:32px;height:32px;padding:0;border:none;border-radius:999px;background:#0000000f;color:#52525b;cursor:pointer;transition:background .15s ease-out,color .15s ease-out}.markbot__hint{position:absolute;bottom:calc(100% + 6px);left:50%;translate:-50% 0;padding:2px 6px;background:#1e1e20eb;color:#d4d4d8;font-size:10px;font-weight:600;letter-spacing:.02em;border-radius:5px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .12s ease-out}.markbot__phone-toggle:hover .markbot__hint,.markbot__mode:hover .markbot__hint{opacity:1}.markbot__phone-toggle svg{width:16px;height:16px}.markbot__phone-toggle:hover{background:#0000001a}.markbot__phone-toggle.is-active{background:#09f;color:#fff}@media(prefers-reduced-motion:reduce){.markbot__seg-indicator{transition:none}.markbot__mode:active{transform:none}}.markbot__grip{display:grid;place-items:center;width:22px;height:28px;flex-shrink:0;padding:0;border:0;background:none;color:#0000004d;cursor:grab;touch-action:none}.markbot__grip:active{cursor:grabbing;color:#0000008c}.markbot__grip svg{width:16px;height:16px}.markbot__markers{position:fixed;inset:0;z-index:1;pointer-events:none}.markbot__markers-svg{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}.markbot__markers-svg line{stroke:#09f;stroke-width:1.5;stroke-dasharray:3 3}.markbot__markers-svg line.is-copied{stroke:#16a34a}.markbot__marker-dot{position:fixed;width:8px;height:8px;margin:-4px 0 0 -4px;padding:0;background:#09f;border:2px solid #fff;border-radius:50%;box-shadow:0 1px 4px #00000059;pointer-events:auto;cursor:pointer}.markbot__marker-dot:hover{transform:scale(1.25)}.markbot__marker-dot.is-copied{background:#16a34a}.markbot__marker-region{position:fixed;padding:0;background:#0099ff0d;border:1.5px dashed #0099ff;border-radius:2px;pointer-events:auto;cursor:pointer}.markbot__marker-region.is-copied{background:#16a34a0d;border-color:#16a34a}.markbot__marker-label{position:fixed;max-width:200px;padding:6px 8px;background:#fffffff7;border:1px solid #0099ff;border-radius:6px;box-shadow:0 4px 14px #0000002e;font-size:11px;line-height:1.35;color:#1a1a1a;text-align:left;font-family:inherit;pointer-events:auto;cursor:pointer}.markbot__marker-label:hover{border-color:#07c}.markbot__marker-label.is-copied{border-color:#16a34a}.markbot__notes-btn{position:relative;padding:6px 14px;border:none;border-radius:999px;background:none;color:#1a1a1a;font:inherit;font-weight:600;cursor:pointer}.markbot__notes-btn:hover{background:#0000000f}.markbot__badge{position:absolute;top:-2px;right:-2px;min-width:17px;height:17px;padding:0 4px;display:inline-flex;align-items:center;justify-content:center;background:#e5484d;color:#fff;border-radius:999px;font-size:11px;font-weight:700;line-height:1}.markbot__notes-dropdown{width:320px;max-height:60vh;display:flex;flex-direction:column;overflow:hidden;border-radius:20px 20px 0 0;animation:markbot-popover-in .18s cubic-bezier(.34,1.56,.64,1)}.markbot__bar-divider--h{height:1px;width:100%;flex-shrink:0;background:#00000017}.markbot__frame-backdrop{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#2a2a2e}.markbot__frame-bar{display:flex;align-items:center;gap:12px;color:#e4e4e7;font-weight:600}.markbot__frame-bar button{width:24px;height:24px;border:none;border-radius:50%;background:#ffffff1f;color:#fff;font-size:16px;line-height:1;cursor:pointer}.markbot__frame-fit{flex-shrink:0;overflow:hidden;border-radius:12px;box-shadow:0 20px 60px #00000073}.markbot__frame-stage{transform-origin:top left;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 20px 60px #00000073;flex-shrink:0}.markbot__frame-stage iframe{width:100%;height:100%;border:0;display:block}.markbot__frame-stage{position:relative}.markbot__thumbzones{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mix-blend-mode:multiply;opacity:0;transition:opacity .2s cubic-bezier(.23,1,.32,1)}.markbot__thumbzones.is-on{opacity:1}.markbot__frame-bar{position:relative}.markbot__legend{position:absolute;left:calc(100% + 18px);top:50%;translate:0 -50%;display:flex;gap:12px;color:#a1a1aa;font-size:12px;font-weight:500;white-space:nowrap;opacity:0;transition:opacity .2s cubic-bezier(.23,1,.32,1)}.markbot__legend.is-on{opacity:1}.markbot__legend-item{display:inline-flex;align-items:center;gap:6px}.markbot__legend-item i{width:7px;height:7px;border-radius:50%}.markbot__bar-row--thumbs{justify-content:flex-end;padding-left:8px}.markbot__row-label{margin-right:auto;color:#71717a;font-size:12px;font-weight:600;white-space:nowrap}.markbot__mode--sm{padding:4px 11px;font-size:12px}.markbot__highlight{position:fixed;z-index:50;pointer-events:none;border:2px solid #0099ff;background:#0099ff14;border-radius:2px;transition:none}.markbot__popover{position:fixed;z-index:100;width:280px;max-height:80vh;overflow-y:auto;background:#fff;border:1px solid #d0d0d0;border-radius:10px;box-shadow:0 8px 30px #0003;padding:14px;transform-origin:top left;animation:markbot-popover-in .22s cubic-bezier(.34,1.56,.64,1)}.markbot__popover{cursor:grab}.markbot__popover.is-moving,.markbot__popover.is-moving *{cursor:grabbing;user-select:none}@keyframes markbot-popover-in{0%{opacity:0;transform:scale(.94) translateY(-4px)}to{opacity:1;transform:scale(1) translateY(0)}}@media(prefers-reduced-motion:reduce){.markbot__popover{animation:markbot-popover-fade .15s ease-out}@keyframes markbot-popover-fade{0%{opacity:0}to{opacity:1}}}.markbot__font-row{margin-bottom:10px}.markbot__font-row label{display:block;font-size:12px;color:#444;margin-bottom:3px}.markbot__font-row select{width:100%;box-sizing:border-box;padding:5px 6px;font:inherit;font-size:12px;color:#18181b;background:#fff;border:1px solid #d0d0d0;border-radius:6px;cursor:pointer}.markbot__font-row select:focus-visible{outline:2px solid #0099ff;outline-offset:1px}.markbot__existing{list-style:none;margin:0 0 8px;padding:0;display:flex;flex-direction:column;gap:4px}.markbot__existing li{display:flex;align-items:flex-start;gap:6px;padding:6px 8px;background:#f4f4f5;border-radius:6px;font-size:12px;line-height:1.35}.markbot__existing li span{flex:1}.markbot__existing li em{color:#6b7280}.markbot__existing li button{flex-shrink:0;width:16px;height:16px;border:none;border-radius:50%;background:none;color:#9ca3af;font-size:13px;line-height:1;cursor:pointer}.markbot__existing li button:hover{background:#e5484d;color:#fff}.markbot__tweak{display:flex;align-items:center;justify-content:space-between;width:100%;margin-top:10px;padding:0;border:none;background:none;color:#18181b;font:inherit;font-size:12px;font-weight:600;cursor:pointer}.markbot__caret{flex-shrink:0;color:#b4b4ba;transition:transform .24s cubic-bezier(.34,1.56,.64,1),color .15s ease-out}.markbot__tweak:hover .markbot__caret{color:#8e8e95}.markbot__tweak.is-on .markbot__caret{transform:rotate(180deg)}.markbot__tweak:focus-visible{outline:2px solid #0099ff;outline-offset:3px;border-radius:999px}.markbot__sliders{margin-top:10px;padding-top:10px;border-top:1px solid #e4e4e7}.markbot__comment{overflow:hidden;resize:none;width:100%;box-sizing:border-box;min-height:56px;resize:vertical;font:inherit;padding:6px 8px;border:1px solid #d0d0d0;border-radius:6px;margin-bottom:10px}.markbot__scope-toggle{display:flex;align-items:center;flex-wrap:wrap;gap:4px;margin-bottom:10px;font-size:12px;color:#444;cursor:pointer}.markbot__scope-toggle input{cursor:pointer}.markbot__scope-toggle-context{color:#999}.markbot__scope-badge{color:#09f;font-style:normal;font-weight:600}.markbot__slider-row{margin-bottom:8px}.markbot__slider-row label{display:flex;justify-content:space-between;font-size:12px;color:#444;margin-bottom:2px}.markbot__slider-row input[type=range]{width:100%}.markbot__save{width:100%;margin-top:6px;padding:8px;border-radius:999px;font:inherit;font-weight:600;cursor:pointer;background:#1a1a1a;color:#fff;border:none}.markbot__save:disabled{background:#c4c4c8;cursor:not-allowed}.markbot__scale{display:flex;align-items:center;gap:8px;margin-bottom:10px}.markbot__scale-label{font-size:12px;color:#444}.markbot__scale-steps{display:flex;gap:4px;margin-left:auto}.markbot__scale-steps button{padding:4px 8px;font:inherit;font-size:12px;font-variant-numeric:tabular-nums;color:#18181b;background:#fff;border:1px solid #d0d0d0;border-radius:999px;cursor:pointer}.markbot__scale-steps button:hover{border-color:#a1a1aa}.markbot__scale-steps button.is-on{color:#fff;background:#18181b;border-color:#18181b}.markbot__scale-steps button:focus-visible{outline:2px solid #0099ff;outline-offset:1px}.markbot__tray-hint{margin:0;padding:8px 16px;background:#f0f8ff;border-bottom:1px solid #eee;font-size:11px;color:#07c}.markbot__tray-tabs{display:flex;gap:2px;padding:8px 16px 0;overflow-x:auto;border-bottom:1px solid #eee;scrollbar-width:none}.markbot__tray-tabs::-webkit-scrollbar{display:none}.markbot__tray-tab{flex-shrink:0;padding:6px 10px 8px;border:none;border-bottom:2px solid transparent;background:none;color:#888;font:inherit;font-size:12px;font-weight:600;cursor:pointer;transition:color .15s ease-out,border-color .2s cubic-bezier(.34,1.56,.64,1)}.markbot__tray-tab:hover{color:#52525b}.markbot__tray-tab.is-active{color:#1a1a1a;border-bottom-color:#09f}@media(prefers-reduced-motion:reduce){.markbot__tray-tab{transition:none}}.markbot__tray-list{flex:1;overflow-y:auto;padding:8px 16px}.markbot__tray-group h3{font-size:12px;color:#888;text-transform:uppercase;letter-spacing:.04em;margin:14px 0 6px}.markbot__tray-item{position:relative;padding:10px 28px 10px 10px;margin-bottom:8px;background:#f8f9fb;border-radius:8px;border:1px solid #eee;transition:background .2s ease-out,border-color .2s ease-out}.markbot__tray-item.is-copied{background:#f0fdf4;border-color:transparent}.markbot__tray-item.is-copied .markbot__tray-item-comment{color:#166534}.markbot__tray-item.is-reopenable{cursor:pointer}.markbot__tray-item.is-reopenable:hover{border-color:#09f}.markbot__tray-item-comment{font-size:13px;margin-bottom:0}.markbot__tray-item-delete{position:absolute;top:8px;right:8px;background:none;border:none;color:#999;cursor:pointer;font-size:14px;line-height:1;padding:2px}.markbot__tray-item-delete:hover{color:#e63959}.markbot__tray-empty{color:#999;padding:20px 0;text-align:center}@media(max-width:640px){.markbot__bar{right:8px;left:8px;bottom:calc(8px + env(safe-area-inset-bottom));align-items:center}.markbot__bar-row--main{justify-content:center;width:100%}.markbot__mode,.markbot__notes-btn{padding:9px 14px}.markbot__grip{display:none}.markbot__popover{position:fixed!important;top:auto!important;right:8px!important;bottom:calc(64px + env(safe-area-inset-bottom))!important;left:8px!important;width:auto!important;max-width:none!important;max-height:60vh;overflow-y:auto}.markbot__notes-dropdown{width:100%}}.markbot__popover.is-dropping{outline:2px dashed #3b82f6;outline-offset:-2px;background-color:#f5f9ff}.markbot__dropzone{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;width:100%;min-height:96px;margin:10px 0 0;padding:12px;border:1.5px dashed #c4c4c8;border-radius:8px;background:#fafafa;font-size:12px;color:#6b7280;text-align:center;cursor:pointer;transition:border-color .12s ease-out,background-color .12s ease-out}.markbot__dropzone:hover{border-color:#9ca3af;color:#374151}.markbot__dropzone.is-over{border-color:#3b82f6;background:#eff6ff;color:#1d4ed8}.markbot__dropzone.has-images{border-style:solid;border-color:#d0d0d0}.markbot__attach-note{font-size:12px;color:#16a34a}.markbot__attach-note.is-error{color:#dc2626}.markbot__thumb-wrap{position:relative;display:inline-flex}.markbot__thumbs{position:relative;display:inline-flex;flex-wrap:wrap;gap:4px;margin-top:4px}.markbot__thumb{width:44px;height:44px;object-fit:cover;border:1px solid #d0d0d0;border-radius:5px;cursor:copy}.markbot__thumbs--grid{justify-content:center;gap:8px;margin-top:0}.markbot__dropzone .markbot__thumb{width:72px;height:72px;cursor:default}.markbot__thumb-remove{position:absolute;top:-5px;right:-5px;width:16px;height:16px;padding:0;border:none;border-radius:50%;background:#1f2937;color:#fff;font-size:12px;line-height:1;cursor:pointer}.markbot__thumb-remove:hover{background:#e5484d}.markbot__thumb-wrap.is-video:after{content:"";position:absolute;left:50%;top:50%;width:0;height:0;margin:-7px 0 0 -4px;border-style:solid;border-width:7px 0 7px 12px;border-color:transparent transparent transparent rgba(255,255,255,.95);filter:drop-shadow(0 0 3px rgba(0,0,0,.6));pointer-events:none}.markbot__thumb-wrap.is-video .markbot__thumb{background:#111}.markbot__thumb--missing{display:inline-flex;align-items:center;justify-content:center;font-size:10px;color:#9ca3af;text-align:center;line-height:1.2}.markbot__existing li .markbot__thumbs,.markbot__existing li .markbot__thumb-wrap{flex:none}', fo = "markbot-style", bo = "markbot-root";
function _r() {
  try {
    return process.env.NODE_ENV !== "production";
  } catch {
    return !0;
  }
}
function xr() {
  try {
    return new URLSearchParams(window.location.search).has("ds-preview");
  } catch {
    return !1;
  }
}
function vr({ enabled: o } = {}) {
  const i = o ?? _r();
  return $(() => {
    if (!i || xr() || document.getElementById(bo)) return;
    const n = document.createElement("div");
    n.id = bo, document.body.appendChild(n);
    let d = document.getElementById(fo), h = !1;
    d || (d = document.createElement("style"), d.id = fo, d.textContent = gr, document.head.appendChild(d), h = !0);
    const b = Ko(n);
    return b.render(/* @__PURE__ */ a(br, {})), () => {
      n.remove(), h && d?.remove(), setTimeout(() => b.unmount());
    };
  }, [i]), null;
}
export {
  vr as Markbot,
  vr as default
};
