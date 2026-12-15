"use client";
import { jsxs as m, Fragment as X, jsx as a } from "react/jsx-runtime";
import { useState as b, useEffect as N, useRef as z, useLayoutEffect as ut, useMemo as Yo, useCallback as U } from "react";
import { createRoot as Bo } from "react-dom/client";
const xt = "markbot:annotations", Kt = 640, Uo = 1500, Gt = "markbot:barpos", ft = "markbot:popos", bt = [
  "fontSize",
  "fontWeight",
  "letterSpacing",
  "lineHeight"
], Te = {
  fontFamily: "font-family",
  fontSize: "font-size",
  fontWeight: "font-weight",
  letterSpacing: "letter-spacing",
  lineHeight: "line-height",
  scale: "scale"
}, Xo = Te, jo = [0.25, 0.5, 1, 2, 3], Zt = ["width", "max-width", "height", "margin-inline"], mo = [
  { token: "--font-serif", label: "Serif (display)", note: "Iowan / Palatino" },
  { token: "--font-sans", label: "Sans (UI)", note: "system stack" }
], Ho = [];
function Vo(o) {
  return `"${o}", ui-sans-serif, system-ui, sans-serif`;
}
const gt = ["h1", "h2", "h3", "h4", "p", "li", "strong", "em", "span", "div"];
function qt(o, i) {
  const r = o.ownerDocument.createElement(i);
  for (const d of Array.from(o.attributes)) r.setAttribute(d.name, d.value);
  for (; o.firstChild; ) r.appendChild(o.firstChild);
  return o.replaceWith(r), r;
}
function Q(o) {
  return o.tagName.toLowerCase();
}
function Jt(o) {
  return (o.split(",")[0] ?? "").replace(/["']/g, "").trim().toLowerCase();
}
function wt(o) {
  return (o.ownerDocument.defaultView ?? window).getComputedStyle(o);
}
function Ko(o) {
  const i = Jt(wt(o).fontFamily), r = wt(o.ownerDocument.documentElement), d = mo.find(
    (f) => Jt(r.getPropertyValue(f.token)) === i
  );
  return d ? `var(${d.token})` : i || "inherit";
}
const kt = [
  { id: "phone", label: "Phone", width: 390, height: 844 },
  { id: "narrow", label: "Narrow", width: 1024, height: 768 },
  { id: "wide", label: "Wide", width: 1440, height: 900 }
], Qt = "markbot:thumbs", Go = [
  { id: "off", label: "Off", title: "Hide thumb zones" },
  { id: "one", label: "One thumb", title: "Thumb zones for one hand (right thumb)" },
  { id: "two", label: "Two thumbs", title: "Thumb zones for two hands" }
];
function Zo({ mode: o }) {
  const i = "#e5483f", r = "#fbbd2c", d = "#3a9b37";
  return /* @__PURE__ */ m(
    "svg",
    {
      className: "markbot__thumbzones",
      viewBox: "0 0 390 844",
      preserveAspectRatio: "none",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ m("g", { opacity: "0.3", children: [
          /* @__PURE__ */ a("rect", { width: "390", height: "844", fill: i }),
          o === "one" ? /* @__PURE__ */ m(X, { children: [
            /* @__PURE__ */ a(
              "path",
              {
                fill: r,
                d: "M390 150 C260 185 80 330 0 525 L0 735 C35 790 75 825 125 844 L335 844 C362 822 380 805 390 792 Z"
              }
            ),
            /* @__PURE__ */ a(
              "path",
              {
                fill: d,
                d: "M390 468 C300 476 140 530 52 628 C8 678 18 752 88 794 C170 838 300 818 355 770 C374 754 386 742 390 734 Z"
              }
            )
          ] }) : /* @__PURE__ */ m(X, { children: [
            /* @__PURE__ */ a("path", { fill: r, d: "M0 285 C110 245 280 245 390 285 L390 844 L0 844 Z" }),
            /* @__PURE__ */ a(
              "path",
              {
                fill: d,
                d: "M0 430 C95 440 175 530 178 640 C180 735 135 805 70 844 L0 844 Z"
              }
            ),
            /* @__PURE__ */ a(
              "path",
              {
                fill: d,
                d: "M390 430 C295 440 215 530 212 640 C210 735 255 805 320 844 L390 844 Z"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ a("g", { className: "markbot__thumbzones-labels", children: o === "one" ? /* @__PURE__ */ m(X, { children: [
          /* @__PURE__ */ a("text", { x: "14", y: "122", children: "Risk" }),
          /* @__PURE__ */ a("text", { x: "376", y: "300", textAnchor: "end", children: "Stretch" }),
          /* @__PURE__ */ a("text", { x: "376", y: "600", textAnchor: "end", children: "Comfort" })
        ] }) : /* @__PURE__ */ m(X, { children: [
          /* @__PURE__ */ a("text", { x: "14", y: "122", children: "Risk" }),
          /* @__PURE__ */ a("text", { x: "14", y: "350", children: "Stretch" }),
          /* @__PURE__ */ a("text", { x: "376", y: "350", textAnchor: "end", children: "Stretch" }),
          /* @__PURE__ */ a("text", { x: "14", y: "560", children: "Comfort" }),
          /* @__PURE__ */ a("text", { x: "376", y: "560", textAnchor: "end", children: "Comfort" })
        ] }) })
      ]
    }
  );
}
function qo() {
  try {
    const o = localStorage.getItem(xt);
    return o ? JSON.parse(o).map((r) => ({
      ...r,
      viewport: r.viewport ?? null,
      allSizes: r.allSizes ?? !0
    })) : [];
  } catch {
    return [];
  }
}
function Se(o) {
  try {
    localStorage.setItem(xt, JSON.stringify(o));
  } catch {
    try {
      localStorage.setItem(
        xt,
        JSON.stringify(o.map(({ images: i, ...r }) => r))
      );
    } catch {
    }
  }
}
const Ne = 4, eo = 100 * 1024 * 1024, Jo = /\.(mp4|mov|m4v|webm|ogv)$/i;
function to(o) {
  return o.type.startsWith("video/") || Jo.test(o.name);
}
const Qo = "markbot-media", H = "videos";
function Et() {
  return new Promise((o, i) => {
    const r = indexedDB.open(Qo, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(H), r.onsuccess = () => o(r.result), r.onerror = () => i(r.error);
  });
}
async function en(o, i) {
  const r = await Et();
  await new Promise((d, f) => {
    const x = r.transaction(H, "readwrite");
    x.objectStore(H).put(i, o), x.oncomplete = () => d(), x.onerror = () => f(x.error);
  }), r.close();
}
async function tn(o) {
  try {
    const i = await Et(), r = await new Promise((d, f) => {
      const x = i.transaction(H).objectStore(H).get(o);
      x.onsuccess = () => d(x.result ?? null), x.onerror = () => f(x.error);
    });
    return i.close(), r;
  } catch {
    return null;
  }
}
function oo(o) {
  o.length !== 0 && Et().then((i) => {
    const r = i.transaction(H, "readwrite");
    o.forEach((d) => r.objectStore(H).delete(d)), r.oncomplete = () => i.close();
  }).catch(() => {
  });
}
function no({ meta: o, className: i }) {
  const [r, d] = b(null), [f, x] = b(!1);
  return N(() => {
    let k = !1, p = null;
    return tn(o.id).then((y) => {
      if (!k) {
        if (!y) {
          x(!0);
          return;
        }
        p = URL.createObjectURL(y), d(p);
      }
    }), () => {
      k = !0, p && URL.revokeObjectURL(p);
    };
  }, [o.id]), f ? /* @__PURE__ */ a("span", { className: "markbot__thumb markbot__thumb--missing", children: "video missing" }) : /* @__PURE__ */ a("span", { className: `markbot__thumb-wrap is-video${i ? ` ${i}` : ""}`, children: r && /* @__PURE__ */ a(
    "video",
    {
      className: "markbot__thumb",
      src: `${r}#t=0.1`,
      muted: !0,
      preload: "metadata",
      title: `Click to download ${o.name}`,
      onClick: (k) => {
        k.stopPropagation();
        const p = document.createElement("a");
        p.href = r, p.download = o.name, p.click();
      }
    }
  ) });
}
const po = 1280;
function on(o) {
  return new Promise((i, r) => {
    const d = URL.createObjectURL(o), f = new Image();
    f.onload = () => {
      const x = Math.min(1, po / Math.max(f.naturalWidth, f.naturalHeight)), k = document.createElement("canvas");
      k.width = Math.max(1, Math.round(f.naturalWidth * x)), k.height = Math.max(1, Math.round(f.naturalHeight * x));
      const p = k.getContext("2d");
      if (!p) {
        URL.revokeObjectURL(d), r(new Error("no canvas"));
        return;
      }
      p.fillStyle = "#fff", p.fillRect(0, 0, k.width, k.height), p.drawImage(f, 0, 0, k.width, k.height), URL.revokeObjectURL(d), i(k.toDataURL("image/jpeg", 0.85));
    }, f.onerror = () => {
      URL.revokeObjectURL(d), r(new Error("not an image"));
    }, f.src = d;
  });
}
async function nn(o) {
  try {
    const i = new Image();
    i.src = o, await i.decode();
    const r = document.createElement("canvas");
    r.width = i.naturalWidth, r.height = i.naturalHeight, r.getContext("2d")?.drawImage(i, 0, 0);
    const d = await new Promise((f) => r.toBlob(f, "image/png"));
    return d ? (await navigator.clipboard.write([new ClipboardItem({ "image/png": d })]), !0) : !1;
  } catch {
    return !1;
  }
}
async function rn(o) {
  try {
    const i = await Promise.all(
      o.map(async (l) => {
        const v = new Image();
        return v.src = l, await v.decode(), v;
      })
    ), r = Math.min(po, Math.max(...i.map((l) => l.naturalWidth))), d = i.length > 1 ? 16 : 0, f = i.map((l) => Math.round(l.naturalHeight * Math.min(1, r / l.naturalWidth))), x = i.map((l) => Math.round(l.naturalWidth * Math.min(1, r / l.naturalWidth))), k = document.createElement("canvas");
    k.width = r, k.height = f.reduce((l, v) => l + v, 0) + d * (i.length - 1);
    const p = k.getContext("2d");
    if (!p) return null;
    p.fillStyle = "#fff", p.fillRect(0, 0, k.width, k.height);
    let y = 0;
    return i.forEach((l, v) => {
      p.drawImage(l, 0, y, x[v], f[v]), i.length > 1 && (p.fillStyle = "#1a1a1a", p.beginPath(), p.arc(26, y + 26, 16, 0, Math.PI * 2), p.fill(), p.fillStyle = "#fff", p.font = "600 18px system-ui, sans-serif", p.textAlign = "center", p.textBaseline = "middle", p.fillText(String(v + 1), 26, y + 27)), y += f[v] + d;
    }), await new Promise((l) => k.toBlob(l, "image/png"));
  } catch {
    return null;
  }
}
function _t(o) {
  const i = Array.from(o.dataTransfer?.types ?? []);
  return i.includes("Files") || i.includes("text/uri-list");
}
function ze(o, i) {
  return `${i}::${o.tag}.${o.classes.join(".")}::${o.textExcerpt}`;
}
function vt(o) {
  const i = o.tagName.toLowerCase(), r = Array.from(o.classList), d = (o.textContent ?? "").trim().slice(0, 60);
  let f = d;
  if (!f) {
    const p = o.getAttribute("alt") ?? o.querySelector("[alt]")?.getAttribute("alt") ?? null, y = o.getAttribute("aria-label");
    if (p)
      f = `alt:${p}`;
    else if (y)
      f = `aria-label:${y}`;
    else if (o.firstElementChild) {
      const l = o.firstElementChild, v = l.classList[0];
      f = v ? `${l.tagName.toLowerCase()}.${v}` : l.tagName.toLowerCase();
    }
  }
  let x = null;
  const k = r.length ? `${i}.${r.join(".")}` : i;
  try {
    const p = o.ownerDocument, y = Array.from(p.querySelectorAll(k)).filter(
      (l) => (l.textContent ?? "").trim().slice(0, 60) === d
    );
    y.length > 1 && (x = y.indexOf(o));
  } catch {
  }
  return {
    tag: i,
    classes: r,
    textExcerpt: x !== null ? `${f} [#${x + 1}]` : f
  };
}
function ro(o, i) {
  const r = o.classes.length ? `${o.tag}.${o.classes.join(".")}` : o.tag, d = ze(o, i);
  try {
    return Array.from(document.querySelectorAll(r)).find((x) => ze(vt(x), i) === d) ?? null;
  } catch {
    return null;
  }
}
function ao(o) {
  const i = o.comment || (o.tagChange ? `element → <${o.tagChange.to}>` : "type change only");
  return i.length > 70 ? `${i.slice(0, 67)}...` : i;
}
function an(o) {
  return Array.from(o.childNodes).some(
    (i) => i.nodeType === Node.TEXT_NODE && (i.textContent ?? "").trim().length > 0
  );
}
function Le(o, i) {
  const r = wt(o);
  switch (i) {
    case "fontSize":
      return parseFloat(r.fontSize) || 16;
    case "fontWeight":
      return parseFloat(r.fontWeight) || 400;
    case "letterSpacing":
      return r.letterSpacing === "normal" ? 0 : parseFloat(r.letterSpacing) || 0;
    case "lineHeight": {
      if (r.lineHeight === "normal") return 1.2;
      if (r.lineHeight.endsWith("px")) {
        const d = parseFloat(r.fontSize) || 16;
        return Math.round(parseFloat(r.lineHeight) / d * 100) / 100;
      }
      return parseFloat(r.lineHeight) || 1.2;
    }
  }
}
function io(o, i) {
  switch (o) {
    case "fontWeight":
      return { min: 100, max: 900, step: 100 };
    case "lineHeight":
      return { min: Math.max(0.8, i - 0.8), max: i + 0.8, step: 0.1 };
    case "letterSpacing":
      return { min: i - 4, max: i + 4, step: 0.1 };
    default: {
      const r = Math.max(i, 8);
      return { min: Math.max(0, i - r), max: i + r, step: 1 };
    }
  }
}
function sn(o, i, r) {
  switch (i) {
    case "fontSize":
      o.style.fontSize = `${r}px`;
      break;
    case "fontWeight":
      o.style.fontWeight = String(r);
      break;
    case "letterSpacing":
      o.style.letterSpacing = `${r}px`;
      break;
    case "lineHeight":
      o.style.lineHeight = String(r);
      break;
  }
}
function $e(o, i) {
  return o === "fontWeight" || o === "lineHeight" ? String(i) : `${i}px`;
}
function ln(o) {
  const i = /* @__PURE__ */ new Map();
  return o.forEach((r) => {
    const d = i.get(r.page) ?? [];
    d.push(r), i.set(r.page, d);
  }), i;
}
function cn(o) {
  const i = o.classes.length ? `.${o.classes.join(".")}` : "";
  return `${o.tag}${i}`;
}
function yt(o) {
  if (!o.viewport) return null;
  const i = kt.find((r) => r.id === o.viewport)?.label ?? o.viewport;
  return o.allSizes ? `${i} (all sizes)` : `${i} only`;
}
function so(o, i) {
  const d = [`# Studio notes — ${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}`, ""], f = [];
  return ln(o).forEach((x, k) => {
    d.push(`## ${k}`), x.forEach((p) => {
      if (p.region) {
        const { width: l, height: v } = p.region;
        d.push(`- **drawn area** (${Math.round(l)}×${Math.round(v)})`);
      } else {
        const l = p.locator.textExcerpt ? ` ("${p.locator.textExcerpt}")` : "";
        d.push(`- **${cn(p.locator)}**${l}`);
      }
      const y = yt(p);
      if (y && d.push(`  Scope: ${y}`), p.comment && d.push(`  Comment: ${p.comment}`), p.videos?.length) {
        const l = p.videos.length;
        d.push(
          `  Video${l > 1 ? "s" : ""}: ${p.videos.map((v) => v.name).join(", ")} — attached to this note, shared separately`
        );
      }
      if (p.images?.length) {
        const l = p.images.length;
        if (i) {
          const v = p.images.map((M) => (f.push(M), `#${f.length}`));
          d.push(`  Image${l > 1 ? "s" : ""}: ${v.join(", ")} — attached to this paste`);
        } else
          d.push(`  Image${l > 1 ? "s" : ""}: ${l} attached to this note — pasted into the chat separately`);
      }
      p.tagChange && d.push(`  - element: <${p.tagChange.from}> → <${p.tagChange.to}>`), p.changes.forEach((l) => {
        d.push(`  - ${Te[l.property]}: ${l.before} → ${l.after}`);
      }), d.push("");
    });
  }), { markdown: d.join(`
`).trim() + `
`, images: f };
}
function dn() {
  const [o, i] = b("view"), [r, d] = b(null), [f, x] = b(() => {
    try {
      const e = localStorage.getItem(Qt);
      return e === "one" || e === "two" ? e : "off";
    } catch {
      return "off";
    }
  }), k = (e) => {
    x(e);
    try {
      localStorage.setItem(Qt, e);
    } catch {
    }
  }, [p, y] = b(null), [l, v] = b(null), [M, ee] = b(null), [V, Re] = b(null), [te, Ct] = b(null), [P, W] = b(/* @__PURE__ */ new Set()), [St, me] = b({}), [ho, Me] = b({}), [Nt, Ae] = b(""), [De, Ie] = b(1), [uo, Pe] = b(""), [oe, pe] = b(""), [A, ne] = b([]), [R, re] = b([]), [Oe, Fe] = b(!1), [fo, Lt] = b(!1), [We, I] = b(null), [Ye, he] = b(!1), [Be, ue] = b(!0), [Ue, K] = b(!1), [C, ae] = b([]), [bo, Xe] = b("idle"), [fe, je] = b(!1), [go, $t] = b(/* @__PURE__ */ new Set()), [be, Tt] = b(null), [T, _o] = b(1), [He, xo] = b(!1), [wo, ko] = b([]), [Ve, zt] = b({ x: 0, y: 0 }), G = 12, Rt = (e, t, n, c, s, u) => ({
    x: Math.min(
      Math.max(e, G - n),
      Math.max(G - n, window.innerWidth - s - G - n)
    ),
    y: Math.min(
      Math.max(t, G - c),
      Math.max(G - c, window.innerHeight - u - G - c)
    )
  }), vo = (e, t, n, c) => {
    const s = e.currentTarget;
    s.setPointerCapture(e.pointerId);
    const u = e.clientX, g = e.clientY, E = { ...t }, _ = s.parentElement?.getBoundingClientRect(), $ = (_?.left ?? 0) - E.x, S = (_?.top ?? 0) - E.y, D = _?.width ?? 0, Y = _?.height ?? 0, w = (B) => Rt(
      E.x + (B.clientX - u),
      E.y + (B.clientY - g),
      $,
      S,
      D,
      Y
    ), de = (B) => n(w(B)), Ee = (B) => {
      s.removeEventListener("pointermove", de), s.removeEventListener("pointerup", Ee);
      const Ce = w(B);
      try {
        localStorage.setItem(c, JSON.stringify(Ce));
      } catch {
      }
    };
    s.addEventListener("pointermove", de), s.addEventListener("pointerup", Ee);
  };
  N(() => {
    const e = document.querySelector(".markbot__bar")?.getBoundingClientRect();
    try {
      const t = localStorage.getItem(Gt);
      if (t && e) {
        const n = JSON.parse(t);
        zt(Rt(n.x, n.y, e.left, e.top, e.width, e.height));
      }
    } catch {
    }
  }, []);
  const yo = 280, ie = 8, [Ke, ge] = b(null), Ge = (e, t) => ({
    left: Math.min(Math.max(e, ie), Math.max(ie, window.innerWidth - yo - ie)),
    // Only the handle has to stay reachable, not the whole panel.
    top: Math.min(Math.max(t, ie), Math.max(ie, window.innerHeight - 60))
  });
  N(() => {
    try {
      const e = localStorage.getItem(ft);
      if (e) {
        const t = JSON.parse(e);
        typeof t.left == "number" && typeof t.top == "number" && ge(Ge(t.left, t.top));
      }
    } catch {
    }
  }, []);
  const Mt = (e) => e instanceof Element && !!e.closest('textarea, input, select, button, a, label, video, img, [contenteditable="true"]'), Eo = (e) => {
    if (e.button !== 0 || Mt(e.target) || window.innerWidth <= Kt) return;
    const t = e.currentTarget, n = t.getBoundingClientRect(), c = e.clientX, s = e.clientY, u = c - n.left, g = s - n.top;
    let E = !1;
    const h = (S) => Ge(S.clientX - u, S.clientY - g), _ = (S) => {
      if (!E) {
        if (Math.hypot(S.clientX - c, S.clientY - s) < 4) return;
        E = !0, t.setPointerCapture(S.pointerId), t.classList.add("is-moving");
      }
      window.getSelection()?.removeAllRanges(), ge(h(S));
    }, $ = (S) => {
      if (t.removeEventListener("pointermove", _), t.removeEventListener("pointerup", $), t.removeEventListener("pointercancel", $), t.classList.remove("is-moving"), !E) return;
      const D = h(S);
      ge(D);
      try {
        localStorage.setItem(ft, JSON.stringify(D));
      } catch {
      }
    };
    t.addEventListener("pointermove", _), t.addEventListener("pointerup", $), t.addEventListener("pointercancel", $);
  }, Co = () => {
    ge(null);
    try {
      localStorage.removeItem(ft);
    } catch {
    }
  }, Ze = z(null), [qe, At] = b(null), _e = (e) => {
    const t = e?.querySelector(".is-active");
    return t ? { left: t.offsetLeft, width: t.offsetWidth } : null;
  };
  ut(() => {
    At(_e(Ze.current));
  }, [o]);
  const Je = z(null), [Qe, Dt] = b(null);
  ut(() => {
    Dt(_e(Je.current));
  }, [f, r]), N(() => {
    const e = () => {
      At(_e(Ze.current)), Dt(_e(Je.current));
    };
    return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []);
  const se = z({}), O = z(""), Z = z(null), It = z(0), xe = z(
    null
  ), et = z(!1), le = z(null), Pt = z(null), tt = z(null), q = z(null), So = Yo(() => {
    if (!r) return "";
    const { pathname: e, search: t, hash: n } = window.location;
    return `${e}${t ? `${t}&` : "?"}ds-preview=1${n}`;
  }, [r !== null]), [ot, No] = b(0), nt = z([]);
  N(() => {
    ae(qo());
  }, []), N(
    () => () => {
      le.current && clearTimeout(le.current);
    },
    []
  ), ut(() => {
    const e = Pt.current;
    e && (e.style.height = "auto", e.style.height = `${e.scrollHeight}px`);
  }, [oe, l]);
  const rt = (e) => e instanceof Element && !!e.closest("[data-markbot-ui]"), F = U(
    (e) => {
      const t = e.getBoundingClientRect();
      if (e.ownerDocument === document) return t;
      const n = q.current;
      if (!n) return t;
      const c = n.getBoundingClientRect(), s = c.top + t.top * T, u = t.height * T;
      return {
        top: s,
        left: c.left + t.left * T,
        width: t.width * T,
        height: u,
        bottom: s + u
      };
    },
    [T]
  ), at = U(
    (e, t, n) => {
      if (e === document) return { x: t, y: n };
      const c = q.current;
      if (!c) return { x: t, y: n };
      const s = c.getBoundingClientRect();
      return { x: s.left + t * T, y: s.top + n * T };
    },
    [T]
  ), j = U((e, t) => {
    t.forEach((c) => {
      c === "scale" ? Zt.forEach((s) => e.style.removeProperty(s)) : e.style.removeProperty(Xo[c]);
    });
    const n = O.current;
    n && Q(e) !== n && qt(e, n);
  }, []), we = U(() => {
    v(null), Re(null), ee(null), W(/* @__PURE__ */ new Set()), me({}), Me({}), Ae(""), Ie(1), Pe(""), pe(""), ne([]), re([]), I(null), he(!1), ue(!0), se.current = {}, O.current = "", Z.current = null;
  }, []), it = U(
    (e) => {
      l && l !== e && j(l, P);
      const t = {}, n = {}, c = {};
      bt.forEach((s) => {
        const u = Le(e, s);
        t[s] = $e(s, u), n[s] = u, c[s] = io(s, u);
      }), t.fontFamily = Ko(e), t.scale = "1x", se.current = t, O.current = Q(e), Z.current = vt(e), It.current = e.getBoundingClientRect().width, W(/* @__PURE__ */ new Set()), me(n), Me(c), Ae(""), Ie(1), Pe(Q(e)), pe(""), ne([]), re([]), I(null), he(!1), ue(r !== "phone"), Re(null), v(e), ee(F(e)), y(null);
    },
    [l, P, j, F, r]
  ), st = U(
    (e) => {
      l && j(l, P), Z.current = null, O.current = "", W(/* @__PURE__ */ new Set()), pe(""), ne([]), re([]), I(null), he(!1), ue(r !== "phone"), v(null), Re({
        x: e.left + window.scrollX,
        y: e.top + window.scrollY,
        width: e.width,
        height: e.height
      }), ee(e), y(null);
    },
    [l, P, j, r]
  );
  N(() => {
    if (o !== "annotate") return;
    const e = 6, t = (h, _, $, S, D) => {
      const Y = at(h, _, $), w = at(h, S, D), de = Math.min(Y.y, w.y), Ee = Math.min(Y.x, w.x), B = Math.abs(w.x - Y.x), Ce = Math.abs(w.y - Y.y);
      return { top: de, left: Ee, width: B, height: Ce, bottom: de + Ce };
    }, n = (h) => {
      const _ = xe.current;
      if (_) {
        const $ = t(_.doc, _.startX, _.startY, h.clientX, h.clientY);
        ($.width > e || $.height > e) && (_.isDragging = !0, y(null), Ct($));
        return;
      }
      if (rt(h.target)) {
        y(null);
        return;
      }
      y(F(h.target));
    }, c = (h) => {
      rt(h.target) || h.button !== 0 || (xe.current = {
        doc: h.currentTarget,
        startX: h.clientX,
        startY: h.clientY,
        isDragging: !1
      });
    }, s = (h) => {
      const _ = xe.current;
      xe.current = null, Ct(null), !(!_ || !_.isDragging) && (h.preventDefault(), h.stopImmediatePropagation(), et.current = !0, st(t(_.doc, _.startX, _.startY, h.clientX, h.clientY)));
    }, u = (h) => {
      if (rt(h.target)) return;
      if (h.preventDefault(), h.stopImmediatePropagation(), et.current) {
        et.current = !1;
        return;
      }
      const _ = h.target, $ = h.altKey && _.parentElement ? _.parentElement : _;
      it($);
    }, g = [document], E = r ? q.current?.contentDocument : null;
    return E && g.push(E), g.forEach((h) => {
      h.addEventListener("mousemove", n, !0), h.addEventListener("mousedown", c, !0), h.addEventListener("mouseup", s, !0), h.addEventListener("click", u, !0);
    }), () => {
      g.forEach((h) => {
        h.removeEventListener("mousemove", n, !0), h.removeEventListener("mousedown", c, !0), h.removeEventListener("mouseup", s, !0), h.removeEventListener("click", u, !0);
      });
    };
  }, [o, it, st, F, at, r, ot]), N(() => {
    if (o !== "annotate") return;
    const e = r ? q.current?.contentDocument : null;
    return document.documentElement.style.cursor = "crosshair", e && (e.documentElement.style.cursor = "crosshair"), () => {
      document.documentElement.style.cursor = "", e && (e.documentElement.style.cursor = "");
    };
  }, [o, r, ot]), N(() => {
    if (!l) return;
    const e = () => ee(F(l)), t = new ResizeObserver(e);
    t.observe(l), window.addEventListener("scroll", e, { passive: !0, capture: !0 }), window.addEventListener("resize", e);
    const n = l.ownerDocument.defaultView;
    return n && n !== window && n.addEventListener("scroll", e, { passive: !0, capture: !0 }), () => {
      t.disconnect(), window.removeEventListener("scroll", e, !0), window.removeEventListener("resize", e), n && n !== window && n.removeEventListener("scroll", e, !0);
    };
  }, [l, F]), N(() => {
    if (!r) return;
    const e = kt.find((n) => n.id === r);
    if (!e) return;
    const t = () => {
      const n = window.innerWidth - 64, c = window.innerHeight - 128;
      _o(Math.min(1, n / e.width, c / e.height));
    };
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, [r]), N(() => {
    const e = (t) => {
      t.key !== "Escape" || t.repeat || (t.preventDefault(), t.stopImmediatePropagation(), lt(o === "view" ? "annotate" : "view"));
    };
    return window.addEventListener("keydown", e, !0), () => window.removeEventListener("keydown", e, !0);
  }), N(() => {
    const e = (t) => {
      if (t.key.toLowerCase() !== "c" || t.ctrlKey || t.metaKey || t.altKey) return;
      const n = document.activeElement;
      n instanceof HTMLElement && (n.tagName === "INPUT" || n.tagName === "TEXTAREA" || n.isContentEditable) || xo((s) => !s);
    };
    return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
  }, []), N(() => {
    if (!M) return;
    const e = (t) => {
      Array.from(t.dataTransfer?.types ?? []).includes("Files") && t.preventDefault();
    };
    return window.addEventListener("dragover", e), window.addEventListener("drop", e), () => {
      window.removeEventListener("dragover", e), window.removeEventListener("drop", e);
    };
  }, [M]), N(() => {
    const e = (c) => {
      if (c.key !== "Tab" || c.ctrlKey || c.metaKey || c.altKey) return;
      const s = c.target?.ownerDocument ?? document, u = s.activeElement, g = ["text", "search", "email", "url", "tel", "password", "number", ""];
      u instanceof (s.defaultView?.HTMLElement ?? HTMLElement) && (u.tagName === "TEXTAREA" || u.isContentEditable || u.tagName === "INPUT" && g.includes(u.type)) || (c.preventDefault(), c.stopPropagation(), u instanceof HTMLElement && u !== s.body && u.blur(), d((h) => h === "phone" ? null : "phone"));
    }, t = [document], n = r ? q.current?.contentDocument : null;
    return n && t.push(n), t.forEach((c) => c.addEventListener("keydown", e, !0)), () => t.forEach((c) => c.removeEventListener("keydown", e, !0));
  }, [r, ot]), N(() => {
    if (!He) {
      nt.current = [];
      return;
    }
    const e = window.location.pathname;
    nt.current = C.filter((s) => s.page === e && (s.allSizes || s.viewport === r)).map((s) => {
      if (s.region) return { id: s.id, text: ao(s), region: s.region };
      const u = ro(s.locator, e);
      return u ? { id: s.id, text: ao(s), el: u } : null;
    }).filter(
      (s) => s !== null
    );
    let t = 0;
    const n = () => {
      ko(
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
    n();
    const c = () => {
      t || (t = requestAnimationFrame(() => {
        t = 0, n();
      }));
    };
    return window.addEventListener("scroll", c, { passive: !0, capture: !0 }), window.addEventListener("resize", c), () => {
      t && cancelAnimationFrame(t), window.removeEventListener("scroll", c, !0), window.removeEventListener("resize", c);
    };
  }, [He, C, r, F]);
  const Lo = (e, t) => {
    l && (W((n) => new Set(n).add(e)), sn(l, e, t), me((n) => ({ ...n, [e]: t })));
  }, $o = (e) => {
    if (!l) return;
    if (Ie(e), e === 1) {
      Zt.forEach((n) => l.style.removeProperty(n)), W((n) => {
        const c = new Set(n);
        return c.delete("scale"), c;
      });
      return;
    }
    const t = It.current * e;
    l.style.width = `${Math.round(t)}px`, l.style.maxWidth = "none", l.style.height = "auto", l.style.marginInline = "auto", W((n) => new Set(n).add("scale"));
  }, To = (e) => {
    l && (Ae(e), e ? (l.style.fontFamily = e, W((t) => new Set(t).add("fontFamily"))) : (l.style.removeProperty("font-family"), W((t) => {
      const n = new Set(t);
      return n.delete("fontFamily"), n;
    })));
  }, zo = (e) => {
    if (!l || e === Q(l)) return;
    const t = qt(l, e);
    Pe(e), v(t), ee(F(t));
    const n = {}, c = {};
    bt.forEach((s) => {
      const u = Le(t, s);
      n[s] = u, c[s] = io(s, u);
    }), me(n), Me(c);
  }, Ro = U(() => {
    l && j(l, P), we();
  }, [l, P, j, we]), ke = async (e) => {
    const t = Array.from(e), n = (w) => w.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|avif|bmp|svg)$/i.test(w.name), c = t.filter(n), s = t.filter((w) => !n(w) && to(w));
    if (c.length + s.length === 0) {
      I({ text: "That isn't an image or video file.", error: !0 });
      return;
    }
    let u = Ne - A.length - R.length;
    if (u <= 0) {
      I({ text: `Up to ${Ne} files per note.`, error: !0 });
      return;
    }
    let g = 0, E = 0, h = null;
    const _ = c.slice(0, u);
    u -= _.length;
    const S = (await Promise.all(_.map((w) => on(w).catch(() => null)))).filter((w) => !!w);
    S.length < _.length && (h = "Couldn't read that image (try a PNG or JPEG)."), S.length && (ne((w) => [...w, ...S].slice(0, Ne)), g = S.length);
    const D = [];
    for (const w of s.slice(0, Math.max(0, u))) {
      if (w.size > eo) {
        h = `${w.name} is over ${eo / 1024 / 1024}MB.`;
        continue;
      }
      D.push({
        id: crypto.randomUUID(),
        name: w.name,
        type: w.type || "video/mp4",
        size: w.size,
        blob: w,
        url: URL.createObjectURL(w)
      });
    }
    if (D.length && (re((w) => [...w, ...D]), E = D.length), g + E === 0) {
      I({ text: h ?? "Couldn't attach that file.", error: !0 });
      return;
    }
    const Y = [
      g ? `${g} image${g > 1 ? "s" : ""}` : null,
      E ? `${E} video${E > 1 ? "s" : ""}` : null
    ].filter(Boolean);
    I({ text: `${Y.join(" and ")} attached${h ? ` — ${h}` : ""}`, error: !1 });
  }, Mo = async (e) => {
    try {
      const n = await (await fetch(e)).blob();
      await ke([new File([n], "dropped-image", { type: n.type || "image/png" })]);
    } catch {
      I({ text: "Couldn't fetch that image — save it and drop the file instead.", error: !0 });
    }
  }, Ot = async (e) => {
    await nn(e) && (Lt(!0), setTimeout(() => Lt(!1), 1400));
  }, Ft = () => {
    if (R.forEach((g) => void en(g.id, g.blob)), V) {
      const g = [
        ...C,
        {
          id: crypto.randomUUID(),
          page: window.location.pathname,
          locator: { tag: "region", classes: [], textExcerpt: "" },
          region: V,
          comment: oe,
          ...A.length > 0 && { images: A },
          ...R.length > 0 && {
            videos: R.map(({ id: E, name: h, type: _, size: $ }) => ({ id: E, name: h, type: _, size: $ }))
          },
          changes: [],
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          viewport: r,
          allSizes: Be
        }
      ];
      ae(g), Se(g), we();
      return;
    }
    if (!l) return;
    const e = window.location.pathname, t = Z.current ?? vt(l), n = O.current, c = Q(l), s = Array.from(P).map((g) => g === "fontFamily" ? {
      property: g,
      before: se.current.fontFamily ?? "inherit",
      after: Nt
    } : g === "scale" ? { property: g, before: "1x", after: `${De}x` } : {
      property: g,
      before: se.current[g] ?? $e(g, Le(l, g)),
      after: $e(g, St[g] ?? Le(l, g))
    }), u = [
      ...C,
      {
        id: crypto.randomUUID(),
        page: e,
        locator: t,
        comment: oe,
        ...A.length > 0 && { images: A },
        ...R.length > 0 && {
          videos: R.map(({ id: g, name: E, type: h, size: _ }) => ({ id: g, name: E, type: h, size: _ }))
        },
        changes: s,
        ...c !== n && { tagChange: { from: n, to: c } },
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        viewport: r,
        allSizes: Be
      }
    ];
    ae(u), Se(u), j(l, P), we();
  }, Wt = (e) => {
    ae((t) => {
      oo(t.find((c) => c.id === e)?.videos?.map((c) => c.id) ?? []);
      const n = t.filter((c) => c.id !== e);
      return Se(n), n;
    });
  }, Ao = () => {
    oo(C.flatMap((e) => e.videos?.map((t) => t.id) ?? [])), ae([]), Se([]), je(!1);
  }, Yt = (e) => {
    if (e.page !== window.location.pathname) return;
    if (e.region) {
      st({
        top: e.region.y - window.scrollY,
        left: e.region.x - window.scrollX,
        width: e.region.width,
        height: e.region.height,
        bottom: e.region.y - window.scrollY + e.region.height
      }), K(!1);
      return;
    }
    const t = ro(e.locator, e.page);
    t && (it(t), K(!1));
  };
  N(() => {
    je(!1), $t(/* @__PURE__ */ new Set());
  }, [C]), N(() => {
    if (!Ue) return;
    const e = (t) => {
      tt.current && !tt.current.contains(t.target) && K(!1);
    };
    return document.addEventListener("mousedown", e, !0), () => document.removeEventListener("mousedown", e, !0);
  }, [Ue]);
  const Do = U(async () => {
    le.current && clearTimeout(le.current);
    try {
      let e = !1;
      const t = so(C, !0);
      if (t.images.length && typeof ClipboardItem < "u") {
        const n = await rn(t.images);
        if (n)
          try {
            await navigator.clipboard.write([
              new ClipboardItem({
                "text/plain": new Blob([t.markdown], { type: "text/plain" }),
                "image/png": n
              })
            ]), e = !0;
          } catch {
          }
      }
      e || await navigator.clipboard.writeText(so(C, !1).markdown), Xe("idle"), je(!0), $t(new Set(C.map((n) => n.id)));
    } catch {
      Xe("failed"), le.current = setTimeout(() => Xe("idle"), Uo);
    }
  }, [C]), Io = () => {
    K(!0), fe ? Ao() : Do();
  }, lt = (e) => {
    e !== o && ((l || V) && Ro(), y(null), i(e));
  }, Po = !!l && Q(l) !== O.current, Bt = oe.trim().length > 0 || A.length > 0 || R.length > 0 || P.size > 0 || Po, ct = l && Z.current ? (() => {
    const e = window.location.pathname, t = ze(Z.current, e);
    return C.filter((n) => n.page === e && ze(n.locator, e) === t);
  })() : [], L = kt.find((e) => e.id === r) ?? null, dt = C.filter((e) => e.allSizes || e.viewport === r), Ut = C.length - dt.length, Xt = window.location.pathname, ce = /* @__PURE__ */ new Map();
  dt.forEach((e) => {
    const t = new Date(e.createdAt).getTime();
    t > (ce.get(e.page) ?? -1 / 0) && ce.set(e.page, t);
  });
  const ve = Array.from(ce.keys()).sort(
    (e, t) => (ce.get(t) ?? 0) - (ce.get(e) ?? 0)
  ), J = be && (be === "__all__" || ve.includes(be)) ? be : ve.includes(Xt) ? Xt : "__all__", jt = [...dt].sort(
    (e, t) => new Date(t.createdAt).getTime() - new Date(e.createdAt).getTime()
  ), Ht = J === "__all__" ? jt : jt.filter((e) => e.page === J), mt = fe ? go : /* @__PURE__ */ new Set(), Oo = bo === "failed" ? "Couldn't copy" : fe ? "Clear" : "Copy brief", Fo = 200, ye = 60, pt = 6, Wo = wo.map((e) => {
    const t = e.rect.left, n = e.rect.top, c = Math.min(t + 18, window.innerWidth - 210), s = Math.min(Math.max(n, 8), window.innerHeight - 50);
    return { ...e, dotX: t, dotY: n, labelX: c, labelY: s };
  }), Vt = [], ht = [...Wo].sort((e, t) => e.labelY - t.labelY || e.labelX - t.labelX).map((e) => {
    let t = e.labelY, n = !0;
    for (; n; ) {
      n = !1;
      for (const s of Vt) {
        const u = Math.abs(s.labelX - e.labelX) < Fo, g = t < s.labelY + ye + pt && t + ye + pt > s.labelY;
        u && g && (t = s.labelY + ye + pt, n = !0);
      }
    }
    const c = { ...e, labelY: Math.min(t, window.innerHeight - ye - 8) };
    return Vt.push(c), c;
  });
  return /* @__PURE__ */ m("div", { "data-markbot-ui": !0, className: "markbot", children: [
    /* @__PURE__ */ m(
      "div",
      {
        className: "markbot__bar",
        style: { translate: `${Ve.x}px ${Ve.y}px` },
        ref: tt,
        onMouseLeave: () => K(!1),
        children: [
          Ue && /* @__PURE__ */ m(X, { children: [
            /* @__PURE__ */ m("div", { className: "markbot__notes-dropdown", children: [
              Ut > 0 && /* @__PURE__ */ m("p", { className: "markbot__tray-hint", children: [
                "Showing ",
                L ? L.label : "Web",
                " — ",
                Ut,
                " more saved for other sizes."
              ] }),
              ve.length > 1 && /* @__PURE__ */ m("div", { className: "markbot__tray-tabs", role: "tablist", "aria-label": "Notes by page", children: [
                ve.map((e) => /* @__PURE__ */ a(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": J === e,
                    className: `markbot__tray-tab${J === e ? " is-active" : ""}`,
                    onClick: () => Tt(e),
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
                    onClick: () => Tt("__all__"),
                    children: "All"
                  }
                )
              ] }),
              /* @__PURE__ */ a("div", { className: "markbot__tray-list", children: C.length === 0 ? /* @__PURE__ */ a("p", { className: "markbot__tray-empty", children: "No notes yet — switch to Annotate and click something." }) : Ht.length === 0 ? /* @__PURE__ */ m("p", { className: "markbot__tray-empty", children: [
                "Nothing for ",
                L ? L.label : "Web",
                " yet."
              ] }) : Ht.map((e) => {
                const t = e.page === window.location.pathname, n = mt.has(e.id);
                return /* @__PURE__ */ m(
                  "div",
                  {
                    className: `markbot__tray-item${t ? " is-reopenable" : ""}${n ? " is-copied" : ""}`,
                    onClick: t ? () => Yt(e) : void 0,
                    title: t ? "Click to reopen this element's notes" : void 0,
                    children: [
                      /* @__PURE__ */ a(
                        "button",
                        {
                          type: "button",
                          className: "markbot__tray-item-delete",
                          onClick: (c) => {
                            c.stopPropagation(), Wt(e.id);
                          },
                          "aria-label": "Delete annotation",
                          children: "×"
                        }
                      ),
                      /* @__PURE__ */ a("div", { className: "markbot__tray-item-comment", children: e.comment || (e.tagChange ? /* @__PURE__ */ m("em", { children: [
                        "element → <",
                        e.tagChange.to,
                        ">"
                      ] }) : e.images?.length || e.videos?.length ? null : /* @__PURE__ */ a("em", { children: "type change only" })) }),
                      e.videos?.length ? /* @__PURE__ */ a("div", { className: "markbot__thumbs", children: e.videos.map((c) => /* @__PURE__ */ a(no, { meta: c }, c.id)) }) : null,
                      e.images?.length ? /* @__PURE__ */ a("div", { className: "markbot__thumbs", children: e.images.map((c, s) => /* @__PURE__ */ a(
                        "img",
                        {
                          className: "markbot__thumb",
                          src: c,
                          alt: `Attached image ${s + 1}`,
                          title: "Click to copy this image",
                          onClick: (u) => {
                            u.stopPropagation(), Ot(c);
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
          L?.id === "phone" && /* @__PURE__ */ m(X, { children: [
            /* @__PURE__ */ m("div", { className: "markbot__bar-row markbot__bar-row--thumbs", children: [
              /* @__PURE__ */ a("span", { className: "markbot__row-label", children: "Thumb zones" }),
              /* @__PURE__ */ m(
                "div",
                {
                  className: "markbot__modes",
                  ref: Je,
                  role: "group",
                  "aria-label": "Thumb zone overlay",
                  children: [
                    Qe && /* @__PURE__ */ a(
                      "span",
                      {
                        className: "markbot__seg-indicator",
                        style: {
                          transform: `translateX(${Qe.left}px)`,
                          width: Qe.width
                        },
                        "aria-hidden": "true"
                      }
                    ),
                    Go.map((e) => /* @__PURE__ */ a(
                      "button",
                      {
                        type: "button",
                        className: `markbot__mode markbot__mode--sm${f === e.id ? " is-active" : ""}`,
                        "aria-pressed": f === e.id,
                        title: e.title,
                        onClick: () => k(e.id),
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
          /* @__PURE__ */ m("div", { className: "markbot__bar-row markbot__bar-row--main", children: [
            /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                className: "markbot__grip",
                "aria-label": "Move the studio toolbar",
                onPointerDown: (e) => vo(e, Ve, zt, Gt),
                children: /* @__PURE__ */ m("svg", { viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
                  /* @__PURE__ */ a("circle", { cx: "6", cy: "4", r: "1.35", fill: "currentColor" }),
                  /* @__PURE__ */ a("circle", { cx: "10", cy: "4", r: "1.35", fill: "currentColor" }),
                  /* @__PURE__ */ a("circle", { cx: "6", cy: "8", r: "1.35", fill: "currentColor" }),
                  /* @__PURE__ */ a("circle", { cx: "10", cy: "8", r: "1.35", fill: "currentColor" }),
                  /* @__PURE__ */ a("circle", { cx: "6", cy: "12", r: "1.35", fill: "currentColor" }),
                  /* @__PURE__ */ a("circle", { cx: "10", cy: "12", r: "1.35", fill: "currentColor" })
                ] })
              }
            ),
            /* @__PURE__ */ m(
              "button",
              {
                type: "button",
                className: `markbot__phone-toggle${r === "phone" ? " is-active" : ""}`,
                "aria-pressed": r === "phone",
                onClick: () => d((e) => e === "phone" ? null : "phone"),
                "aria-label": "Toggle phone-width preview (390×844)",
                children: [
                  /* @__PURE__ */ m("svg", { viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
                    /* @__PURE__ */ a("rect", { x: "4", y: "1", width: "8", height: "14", rx: "2", stroke: "currentColor", strokeWidth: "1.3" }),
                    /* @__PURE__ */ a("circle", { cx: "8", cy: "12.3", r: "0.7", fill: "currentColor" })
                  ] }),
                  /* @__PURE__ */ a("span", { className: "markbot__hint", "aria-hidden": "true", children: "Tab" })
                ]
              }
            ),
            /* @__PURE__ */ a("span", { className: "markbot__bar-divider", "aria-hidden": "true" }),
            /* @__PURE__ */ m("div", { className: "markbot__modes", ref: Ze, role: "group", "aria-label": "Studio mode", children: [
              qe && /* @__PURE__ */ a(
                "span",
                {
                  className: "markbot__seg-indicator",
                  style: { transform: `translateX(${qe.left}px)`, width: qe.width },
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ m(
                "button",
                {
                  type: "button",
                  className: `markbot__mode${o === "view" ? " is-active" : ""}`,
                  "aria-pressed": o === "view",
                  onClick: () => lt("view"),
                  children: [
                    "View",
                    /* @__PURE__ */ a("span", { className: "markbot__hint", "aria-hidden": "true", children: "Esc" })
                  ]
                }
              ),
              /* @__PURE__ */ m(
                "button",
                {
                  type: "button",
                  className: `markbot__mode${o === "annotate" ? " is-active" : ""}`,
                  "aria-pressed": o === "annotate",
                  onClick: () => lt("annotate"),
                  children: [
                    "Annotate",
                    /* @__PURE__ */ a("span", { className: "markbot__hint", "aria-hidden": "true", children: "Esc" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ a("span", { className: "markbot__bar-divider", "aria-hidden": "true" }),
            /* @__PURE__ */ m(
              "button",
              {
                type: "button",
                className: "markbot__notes-btn",
                onMouseEnter: () => K(!0),
                onClick: Io,
                "aria-label": fe ? `Clear ${C.length} saved notes` : `Copy brief of ${C.length} saved notes`,
                children: [
                  Oo,
                  C.length > 0 && /* @__PURE__ */ a("span", { className: "markbot__badge", "aria-hidden": "true", children: C.length })
                ]
              }
            )
          ] })
        ]
      }
    ),
    L && /* @__PURE__ */ m("div", { className: "markbot__frame-backdrop", children: [
      /* @__PURE__ */ m("div", { className: "markbot__frame-bar", children: [
        /* @__PURE__ */ m("span", { children: [
          L.label,
          " · ",
          L.width,
          "×",
          L.height,
          T < 1 && ` · ${Math.round(T * 100)}%`
        ] }),
        /* @__PURE__ */ a("button", { type: "button", onClick: () => d(null), "aria-label": "Close preview", children: "×" })
      ] }),
      /* @__PURE__ */ a(
        "div",
        {
          className: "markbot__frame-fit",
          style: {
            width: L.width * T,
            height: L.height * T
          },
          children: /* @__PURE__ */ m(
            "div",
            {
              className: "markbot__frame-stage",
              style: {
                width: L.width,
                height: L.height,
                transform: `scale(${T})`
              },
              children: [
                /* @__PURE__ */ a(
                  "iframe",
                  {
                    ref: q,
                    title: `${L.label} preview`,
                    src: So,
                    onLoad: () => No((e) => e + 1)
                  }
                ),
                L.id === "phone" && f !== "off" && /* @__PURE__ */ a(Zo, { mode: f })
              ]
            }
          )
        }
      )
    ] }),
    o === "annotate" && !l && !V && p && /* @__PURE__ */ a(
      "div",
      {
        className: "markbot__highlight",
        style: {
          top: p.top,
          left: p.left,
          width: p.width,
          height: p.height
        }
      }
    ),
    o === "annotate" && te && /* @__PURE__ */ a(
      "div",
      {
        className: "markbot__highlight",
        style: {
          top: te.top,
          left: te.left,
          width: te.width,
          height: te.height
        }
      }
    ),
    (l || V) && M && /* @__PURE__ */ m(X, { children: [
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
      /* @__PURE__ */ m(
        "div",
        {
          className: `markbot__popover${Oe ? " is-dropping" : ""}`,
          onPointerDown: Eo,
          onDoubleClick: (e) => {
            Mt(e.target) || Co();
          },
          onDragEnter: (e) => {
            _t(e) && Fe(!0);
          },
          onDragOver: (e) => {
            _t(e) && (e.preventDefault(), e.dataTransfer.dropEffect = "copy");
          },
          onDragLeave: (e) => {
            e.currentTarget.contains(e.relatedTarget) || Fe(!1);
          },
          onDrop: (e) => {
            if (_t(e))
              if (e.preventDefault(), Fe(!1), e.dataTransfer.files.length > 0)
                ke(e.dataTransfer.files);
              else {
                const t = e.dataTransfer.getData("text/uri-list").split(`
`)[0]?.trim();
                t && Mo(t);
              }
          },
          style: window.innerWidth <= Kt ? void 0 : Ke ? Ge(Ke.left, Ke.top) : {
            top: Math.min(M.bottom + 8, window.innerHeight - 380),
            left: Math.min(
              Math.max(M.left, 8),
              window.innerWidth - 316
            )
          },
          children: [
            ct.length > 0 && /* @__PURE__ */ a("ul", { className: "markbot__existing", children: ct.map((e) => /* @__PURE__ */ m("li", { children: [
              /* @__PURE__ */ m("span", { children: [
                yt(e) && /* @__PURE__ */ m("em", { className: "markbot__scope-badge", children: [
                  yt(e),
                  " — "
                ] }),
                e.comment || (e.tagChange ? /* @__PURE__ */ m("em", { children: [
                  "element → <",
                  e.tagChange.to,
                  ">"
                ] }) : e.images?.length || e.videos?.length ? null : /* @__PURE__ */ a("em", { children: "type change only" })),
                e.videos?.length ? /* @__PURE__ */ a("span", { className: "markbot__thumbs", children: e.videos.map((t) => /* @__PURE__ */ a(no, { meta: t }, t.id)) }) : null,
                e.images?.length ? /* @__PURE__ */ a("span", { className: "markbot__thumbs", children: e.images.map((t, n) => /* @__PURE__ */ a(
                  "img",
                  {
                    className: "markbot__thumb",
                    src: t,
                    alt: `Attached image ${n + 1}`,
                    title: "Click to copy this image",
                    onClick: () => void Ot(t)
                  },
                  n
                )) }) : null
              ] }),
              /* @__PURE__ */ a(
                "button",
                {
                  type: "button",
                  onClick: () => Wt(e.id),
                  "aria-label": "Delete this note",
                  children: "×"
                }
              )
            ] }, e.id)) }),
            /* @__PURE__ */ a(
              "textarea",
              {
                ref: Pt,
                className: "markbot__comment",
                placeholder: ct.length > 0 ? "Add another note…" : "What's wrong with this?",
                value: oe,
                rows: 2,
                onChange: (e) => pe(e.target.value),
                onPaste: (e) => {
                  const t = Array.from(e.clipboardData.files).filter(
                    (n) => n.type.startsWith("image/") || to(n)
                  );
                  t.length !== 0 && (e.preventDefault(), ke(t));
                },
                onKeyDown: (e) => {
                  (e.metaKey || e.ctrlKey) && e.key === "Enter" && (e.preventDefault(), Bt && Ft());
                }
              }
            ),
            /* @__PURE__ */ m("label", { className: "markbot__scope-toggle", children: [
              /* @__PURE__ */ a(
                "input",
                {
                  type: "checkbox",
                  checked: Be,
                  onChange: (e) => ue(e.target.checked)
                }
              ),
              "Applies to all sizes",
              /* @__PURE__ */ m("span", { className: "markbot__scope-toggle-context", children: [
                "— viewing ",
                L ? L.label : "Web"
              ] })
            ] }),
            /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                className: "markbot__save",
                disabled: !Bt,
                onClick: Ft,
                children: "Save note"
              }
            ),
            /* @__PURE__ */ m("label", { className: `markbot__dropzone${Oe ? " is-over" : ""}${A.length + R.length ? " has-images" : ""}`, children: [
              /* @__PURE__ */ a(
                "input",
                {
                  type: "file",
                  accept: "image/*,video/*",
                  multiple: !0,
                  hidden: !0,
                  onChange: (e) => {
                    e.target.files && ke(e.target.files), e.target.value = "";
                  }
                }
              ),
              A.length + R.length > 0 && /* @__PURE__ */ m("span", { className: "markbot__thumbs markbot__thumbs--grid", children: [
                R.map((e) => /* @__PURE__ */ m("span", { className: "markbot__thumb-wrap is-video", children: [
                  /* @__PURE__ */ a("video", { className: "markbot__thumb", src: `${e.url}#t=0.1`, muted: !0, preload: "metadata" }),
                  /* @__PURE__ */ a(
                    "button",
                    {
                      type: "button",
                      className: "markbot__thumb-remove",
                      "aria-label": `Remove ${e.name}`,
                      onClick: (t) => {
                        t.preventDefault(), t.stopPropagation(), URL.revokeObjectURL(e.url), re((n) => n.filter((c) => c.id !== e.id)), I(null);
                      },
                      children: "×"
                    }
                  )
                ] }, e.id)),
                A.map((e, t) => /* @__PURE__ */ m("span", { className: "markbot__thumb-wrap", children: [
                  /* @__PURE__ */ a("img", { className: "markbot__thumb", src: e, alt: `Attached image ${t + 1}` }),
                  /* @__PURE__ */ a(
                    "button",
                    {
                      type: "button",
                      className: "markbot__thumb-remove",
                      "aria-label": `Remove image ${t + 1}`,
                      onClick: (n) => {
                        n.preventDefault(), n.stopPropagation(), ne((c) => c.filter((s, u) => u !== t)), I(null);
                      },
                      children: "×"
                    }
                  )
                ] }, t))
              ] }),
              /* @__PURE__ */ a("span", { className: "markbot__dropzone-text", children: Oe ? "Release to attach" : A.length + R.length === 0 ? "Drop an image or video here, paste, or click to choose" : A.length + R.length < Ne ? "Drop more, or click to add" : "File limit reached" }),
              We && /* @__PURE__ */ a("span", { className: `markbot__attach-note${We.error ? " is-error" : ""}`, children: We.text }),
              fo && /* @__PURE__ */ a("span", { className: "markbot__attach-note", children: "Copied to clipboard" })
            ] }),
            l && /* @__PURE__ */ m(
              "button",
              {
                type: "button",
                "aria-expanded": Ye,
                className: `markbot__tweak${Ye ? " is-on" : ""}`,
                onClick: () => he((e) => !e),
                children: [
                  /* @__PURE__ */ a("span", { children: "Tweak" }),
                  /* @__PURE__ */ a("svg", { className: "markbot__caret", width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true", children: /* @__PURE__ */ a("path", { d: "M3 5.25 L7 9.25 L11 5.25", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" }) })
                ]
              }
            ),
            l && Ye && /* @__PURE__ */ m("div", { className: "markbot__sliders", children: [
              /* @__PURE__ */ m("div", { className: "markbot__scale", children: [
                /* @__PURE__ */ a("span", { className: "markbot__scale-label", children: "scale" }),
                /* @__PURE__ */ a("div", { className: "markbot__scale-steps", children: jo.map((e) => /* @__PURE__ */ m(
                  "button",
                  {
                    type: "button",
                    className: e === De ? "is-on" : void 0,
                    "aria-pressed": e === De,
                    onClick: () => $o(e),
                    children: [
                      e,
                      "x"
                    ]
                  },
                  e
                )) })
              ] }),
              an(l) && /* @__PURE__ */ m(X, { children: [
                /* @__PURE__ */ m("div", { className: "markbot__font-row", children: [
                  /* @__PURE__ */ a("label", { htmlFor: "markbot-element", children: /* @__PURE__ */ a("span", { children: "element" }) }),
                  /* @__PURE__ */ a(
                    "select",
                    {
                      id: "markbot-element",
                      value: uo,
                      onChange: (e) => zo(e.target.value),
                      children: (gt.includes(O.current) ? gt : [O.current, ...gt]).map((e) => /* @__PURE__ */ m("option", { value: e, children: [
                        "<",
                        e,
                        ">",
                        e === O.current ? " — in the source" : ""
                      ] }, e))
                    }
                  )
                ] }),
                /* @__PURE__ */ m("div", { className: "markbot__font-row", children: [
                  /* @__PURE__ */ a("label", { htmlFor: "markbot-font", children: /* @__PURE__ */ a("span", { children: Te.fontFamily }) }),
                  /* @__PURE__ */ m(
                    "select",
                    {
                      id: "markbot-font",
                      value: Nt,
                      onChange: (e) => To(e.target.value),
                      children: [
                        /* @__PURE__ */ m("option", { value: "", children: [
                          "Unchanged — ",
                          se.current.fontFamily ?? "inherit"
                        ] }),
                        /* @__PURE__ */ a("optgroup", { label: "On the site", children: mo.map((e) => /* @__PURE__ */ m("option", { value: `var(${e.token})`, children: [
                          e.label,
                          " (",
                          e.note,
                          ")"
                        ] }, e.token)) }),
                        /* @__PURE__ */ a("optgroup", { label: "Try out — not installed on the site", children: Ho.map((e) => /* @__PURE__ */ m("option", { value: Vo(e.family), children: [
                          e.label,
                          " (variable)"
                        ] }, e.family)) })
                      ]
                    }
                  )
                ] }),
                bt.map((e) => {
                  const t = St[e] ?? 0, n = ho[e] ?? { min: 0, max: 100, step: 1 };
                  return /* @__PURE__ */ m("div", { className: "markbot__slider-row", children: [
                    /* @__PURE__ */ m("label", { children: [
                      /* @__PURE__ */ a("span", { children: Te[e] }),
                      /* @__PURE__ */ a("span", { children: $e(e, t) })
                    ] }),
                    /* @__PURE__ */ a(
                      "input",
                      {
                        type: "range",
                        min: n.min,
                        max: n.max,
                        step: n.step,
                        value: t,
                        onChange: (c) => Lo(e, parseFloat(c.target.value))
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
    He && !l && !V && ht.length > 0 && /* @__PURE__ */ m("div", { className: "markbot__markers", children: [
      /* @__PURE__ */ a("svg", { className: "markbot__markers-svg", children: ht.map((e) => /* @__PURE__ */ a(
        "line",
        {
          className: mt.has(e.id) ? "is-copied" : void 0,
          x1: e.dotX,
          y1: e.dotY,
          x2: e.labelX,
          y2: e.labelY + 10
        },
        e.id
      )) }),
      ht.map((e) => {
        const t = mt.has(e.id), n = (c) => {
          c.stopPropagation();
          const s = C.find((u) => u.id === e.id);
          s && Yt(s);
        };
        return /* @__PURE__ */ m("div", { children: [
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
              onClick: n,
              "aria-label": `Reopen note: ${e.text}`
            }
          ),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: `markbot__marker-dot${t ? " is-copied" : ""}`,
              style: { top: e.dotY, left: e.dotX },
              onClick: n,
              "aria-label": `Reopen note: ${e.text}`
            }
          ),
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: `markbot__marker-label${t ? " is-copied" : ""}`,
              style: { top: e.labelY, left: e.labelX },
              onClick: n,
              children: e.text
            }
          )
        ] }, e.id);
      })
    ] })
  ] });
}
const mn = '.markbot{position:fixed;inset:auto;z-index:2147483647;font-family:ui-sans-serif,system-ui,sans-serif;font-size:13px;color:#1a1a1a}.markbot__bar{position:fixed;bottom:20px;right:20px;z-index:1;display:flex;flex-direction:column;align-items:stretch;gap:4px;padding:5px;background:#ffffffd1;backdrop-filter:blur(20px) saturate(180%);-webkit-backdrop-filter:blur(20px) saturate(180%);border:1px solid rgba(0,0,0,.08);border-top-color:#ffffffb3;border-radius:26px;box-shadow:0 6px 24px #0000002e}.markbot__bar-row{display:flex;align-items:center;gap:6px}.markbot__bar-divider{width:1px;height:22px;flex-shrink:0;background:#00000017}.markbot__modes{position:relative;display:flex;padding:2px;background:#0000000f;border-radius:999px}.markbot__seg-indicator{position:absolute;top:2px;bottom:2px;left:0;border-radius:999px;background:#1a1a1a;transition:transform .28s cubic-bezier(.34,1.56,.64,1),width .28s cubic-bezier(.34,1.56,.64,1);z-index:0}.markbot__mode{position:relative;z-index:1;padding:6px 14px;border:none;border-radius:999px;background:none;color:#52525b;font:inherit;font-weight:600;cursor:pointer;transition:color .15s ease-out}.markbot__mode.is-active{color:#fff}.markbot__phone-toggle{position:relative;display:grid;place-items:center;width:32px;height:32px;padding:0;border:none;border-radius:999px;background:#0000000f;color:#52525b;cursor:pointer;transition:background .15s ease-out,color .15s ease-out}.markbot__hint{position:absolute;bottom:calc(100% + 6px);left:50%;translate:-50% 0;padding:2px 6px;background:#1e1e20eb;color:#d4d4d8;font-size:10px;font-weight:600;letter-spacing:.02em;border-radius:5px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .12s ease-out}.markbot__phone-toggle:hover .markbot__hint,.markbot__mode:hover .markbot__hint{opacity:1}.markbot__phone-toggle svg{width:16px;height:16px}.markbot__phone-toggle:hover{background:#0000001a}.markbot__phone-toggle.is-active{background:#09f;color:#fff}@media(prefers-reduced-motion:reduce){.markbot__seg-indicator{transition:none}}.markbot__grip{display:grid;place-items:center;width:22px;height:28px;flex-shrink:0;padding:0;border:0;background:none;color:#0000004d;cursor:grab;touch-action:none}.markbot__grip:active{cursor:grabbing;color:#0000008c}.markbot__grip svg{width:16px;height:16px}.markbot__markers{position:fixed;inset:0;z-index:1;pointer-events:none}.markbot__markers-svg{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}.markbot__markers-svg line{stroke:#09f;stroke-width:1.5;stroke-dasharray:3 3}.markbot__markers-svg line.is-copied{stroke:#16a34a}.markbot__marker-dot{position:fixed;width:8px;height:8px;margin:-4px 0 0 -4px;padding:0;background:#09f;border:2px solid #fff;border-radius:50%;box-shadow:0 1px 4px #00000059;pointer-events:auto;cursor:pointer}.markbot__marker-dot:hover{transform:scale(1.25)}.markbot__marker-dot.is-copied{background:#16a34a}.markbot__marker-region{position:fixed;padding:0;background:#0099ff0d;border:1.5px dashed #0099ff;border-radius:2px;pointer-events:auto;cursor:pointer}.markbot__marker-region.is-copied{background:#16a34a0d;border-color:#16a34a}.markbot__marker-label{position:fixed;max-width:200px;padding:6px 8px;background:#fffffff7;border:1px solid #0099ff;border-radius:6px;box-shadow:0 4px 14px #0000002e;font-size:11px;line-height:1.35;color:#1a1a1a;text-align:left;font-family:inherit;pointer-events:auto;cursor:pointer}.markbot__marker-label:hover{border-color:#07c}.markbot__marker-label.is-copied{border-color:#16a34a}.markbot__notes-btn{position:relative;padding:6px 14px;border:none;border-radius:999px;background:none;color:#1a1a1a;font:inherit;font-weight:600;cursor:pointer}.markbot__notes-btn:hover{background:#0000000f}.markbot__badge{position:absolute;top:-2px;right:-2px;min-width:17px;height:17px;padding:0 4px;display:inline-flex;align-items:center;justify-content:center;background:#e5484d;color:#fff;border-radius:999px;font-size:11px;font-weight:700;line-height:1}.markbot__notes-dropdown{width:320px;max-height:60vh;display:flex;flex-direction:column;overflow:hidden;border-radius:20px 20px 0 0;animation:markbot-popover-in .18s cubic-bezier(.34,1.56,.64,1)}.markbot__bar-divider--h{height:1px;width:100%;flex-shrink:0;background:#00000017}.markbot__frame-backdrop{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#2a2a2e}.markbot__frame-bar{display:flex;align-items:center;gap:12px;color:#e4e4e7;font-weight:600}.markbot__frame-bar button{width:24px;height:24px;border:none;border-radius:50%;background:#ffffff1f;color:#fff;font-size:16px;line-height:1;cursor:pointer}.markbot__frame-fit{flex-shrink:0;overflow:hidden;border-radius:12px;box-shadow:0 20px 60px #00000073}.markbot__frame-stage{transform-origin:top left;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 20px 60px #00000073;flex-shrink:0}.markbot__frame-stage iframe{width:100%;height:100%;border:0;display:block}.markbot__frame-stage{position:relative}.markbot__thumbzones{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.markbot__thumbzones-labels text{font:600 13px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.01em;fill:#0000006b}.markbot__bar-row--thumbs{justify-content:flex-end;padding-left:8px}.markbot__row-label{margin-right:auto;color:#71717a;font-size:12px;font-weight:600;white-space:nowrap}.markbot__mode--sm{padding:4px 11px;font-size:12px}.markbot__highlight{position:fixed;z-index:50;pointer-events:none;border:2px solid #0099ff;background:#0099ff14;border-radius:2px;transition:none}.markbot__popover{position:fixed;z-index:100;width:280px;max-height:80vh;overflow-y:auto;background:#fff;border:1px solid #d0d0d0;border-radius:10px;box-shadow:0 8px 30px #0003;padding:14px;transform-origin:top left;animation:markbot-popover-in .22s cubic-bezier(.34,1.56,.64,1)}.markbot__popover{cursor:grab}.markbot__popover.is-moving,.markbot__popover.is-moving *{cursor:grabbing;user-select:none}@keyframes markbot-popover-in{0%{opacity:0;transform:scale(.94) translateY(-4px)}to{opacity:1;transform:scale(1) translateY(0)}}@media(prefers-reduced-motion:reduce){.markbot__popover{animation:markbot-popover-fade .15s ease-out}@keyframes markbot-popover-fade{0%{opacity:0}to{opacity:1}}}.markbot__font-row{margin-bottom:10px}.markbot__font-row label{display:block;font-size:12px;color:#444;margin-bottom:3px}.markbot__font-row select{width:100%;box-sizing:border-box;padding:5px 6px;font:inherit;font-size:12px;color:#18181b;background:#fff;border:1px solid #d0d0d0;border-radius:6px;cursor:pointer}.markbot__font-row select:focus-visible{outline:2px solid #0099ff;outline-offset:1px}.markbot__existing{list-style:none;margin:0 0 8px;padding:0;display:flex;flex-direction:column;gap:4px}.markbot__existing li{display:flex;align-items:flex-start;gap:6px;padding:6px 8px;background:#f4f4f5;border-radius:6px;font-size:12px;line-height:1.35}.markbot__existing li span{flex:1}.markbot__existing li em{color:#6b7280}.markbot__existing li button{flex-shrink:0;width:16px;height:16px;border:none;border-radius:50%;background:none;color:#9ca3af;font-size:13px;line-height:1;cursor:pointer}.markbot__existing li button:hover{background:#e5484d;color:#fff}.markbot__tweak{display:flex;align-items:center;justify-content:space-between;width:100%;margin-top:10px;padding:0;border:none;background:none;color:#18181b;font:inherit;font-size:12px;font-weight:600;cursor:pointer}.markbot__caret{flex-shrink:0;color:#b4b4ba;transition:transform .24s cubic-bezier(.34,1.56,.64,1),color .15s ease-out}.markbot__tweak:hover .markbot__caret{color:#8e8e95}.markbot__tweak.is-on .markbot__caret{transform:rotate(180deg)}.markbot__tweak:focus-visible{outline:2px solid #0099ff;outline-offset:3px;border-radius:999px}.markbot__sliders{margin-top:10px;padding-top:10px;border-top:1px solid #e4e4e7}.markbot__comment{overflow:hidden;resize:none;width:100%;box-sizing:border-box;min-height:56px;resize:vertical;font:inherit;padding:6px 8px;border:1px solid #d0d0d0;border-radius:6px;margin-bottom:10px}.markbot__scope-toggle{display:flex;align-items:center;flex-wrap:wrap;gap:4px;margin-bottom:10px;font-size:12px;color:#444;cursor:pointer}.markbot__scope-toggle input{cursor:pointer}.markbot__scope-toggle-context{color:#999}.markbot__scope-badge{color:#09f;font-style:normal;font-weight:600}.markbot__slider-row{margin-bottom:8px}.markbot__slider-row label{display:flex;justify-content:space-between;font-size:12px;color:#444;margin-bottom:2px}.markbot__slider-row input[type=range]{width:100%}.markbot__save{width:100%;margin-top:6px;padding:8px;border-radius:999px;font:inherit;font-weight:600;cursor:pointer;background:#1a1a1a;color:#fff;border:none}.markbot__save:disabled{background:#c4c4c8;cursor:not-allowed}.markbot__scale{display:flex;align-items:center;gap:8px;margin-bottom:10px}.markbot__scale-label{font-size:12px;color:#444}.markbot__scale-steps{display:flex;gap:4px;margin-left:auto}.markbot__scale-steps button{padding:4px 8px;font:inherit;font-size:12px;font-variant-numeric:tabular-nums;color:#18181b;background:#fff;border:1px solid #d0d0d0;border-radius:999px;cursor:pointer}.markbot__scale-steps button:hover{border-color:#a1a1aa}.markbot__scale-steps button.is-on{color:#fff;background:#18181b;border-color:#18181b}.markbot__scale-steps button:focus-visible{outline:2px solid #0099ff;outline-offset:1px}.markbot__tray-hint{margin:0;padding:8px 16px;background:#f0f8ff;border-bottom:1px solid #eee;font-size:11px;color:#07c}.markbot__tray-tabs{display:flex;gap:2px;padding:8px 16px 0;overflow-x:auto;border-bottom:1px solid #eee;scrollbar-width:none}.markbot__tray-tabs::-webkit-scrollbar{display:none}.markbot__tray-tab{flex-shrink:0;padding:6px 10px 8px;border:none;border-bottom:2px solid transparent;background:none;color:#888;font:inherit;font-size:12px;font-weight:600;cursor:pointer;transition:color .15s ease-out,border-color .2s cubic-bezier(.34,1.56,.64,1)}.markbot__tray-tab:hover{color:#52525b}.markbot__tray-tab.is-active{color:#1a1a1a;border-bottom-color:#09f}@media(prefers-reduced-motion:reduce){.markbot__tray-tab{transition:none}}.markbot__tray-list{flex:1;overflow-y:auto;padding:8px 16px}.markbot__tray-group h3{font-size:12px;color:#888;text-transform:uppercase;letter-spacing:.04em;margin:14px 0 6px}.markbot__tray-item{position:relative;padding:10px 28px 10px 10px;margin-bottom:8px;background:#f8f9fb;border-radius:8px;border:1px solid #eee;transition:background .2s ease-out,border-color .2s ease-out}.markbot__tray-item.is-copied{background:#f0fdf4;border-color:transparent}.markbot__tray-item.is-copied .markbot__tray-item-comment{color:#166534}.markbot__tray-item.is-reopenable{cursor:pointer}.markbot__tray-item.is-reopenable:hover{border-color:#09f}.markbot__tray-item-comment{font-size:13px;margin-bottom:0}.markbot__tray-item-delete{position:absolute;top:8px;right:8px;background:none;border:none;color:#999;cursor:pointer;font-size:14px;line-height:1;padding:2px}.markbot__tray-item-delete:hover{color:#e63959}.markbot__tray-empty{color:#999;padding:20px 0;text-align:center}@media(max-width:640px){.markbot__bar{right:8px;left:8px;bottom:calc(8px + env(safe-area-inset-bottom));align-items:center}.markbot__bar-row--main{justify-content:center;width:100%}.markbot__mode,.markbot__notes-btn{padding:9px 14px}.markbot__grip{display:none}.markbot__popover{position:fixed!important;top:auto!important;right:8px!important;bottom:calc(64px + env(safe-area-inset-bottom))!important;left:8px!important;width:auto!important;max-width:none!important;max-height:60vh;overflow-y:auto}.markbot__notes-dropdown{width:100%}}.markbot__popover.is-dropping{outline:2px dashed #3b82f6;outline-offset:-2px;background-color:#f5f9ff}.markbot__dropzone{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;width:100%;min-height:96px;margin:10px 0 0;padding:12px;border:1.5px dashed #c4c4c8;border-radius:8px;background:#fafafa;font-size:12px;color:#6b7280;text-align:center;cursor:pointer;transition:border-color .12s ease-out,background-color .12s ease-out}.markbot__dropzone:hover{border-color:#9ca3af;color:#374151}.markbot__dropzone.is-over{border-color:#3b82f6;background:#eff6ff;color:#1d4ed8}.markbot__dropzone.has-images{border-style:solid;border-color:#d0d0d0}.markbot__attach-note{font-size:12px;color:#16a34a}.markbot__attach-note.is-error{color:#dc2626}.markbot__thumb-wrap{position:relative;display:inline-flex}.markbot__thumbs{position:relative;display:inline-flex;flex-wrap:wrap;gap:4px;margin-top:4px}.markbot__thumb{width:44px;height:44px;object-fit:cover;border:1px solid #d0d0d0;border-radius:5px;cursor:copy}.markbot__thumbs--grid{justify-content:center;gap:8px;margin-top:0}.markbot__dropzone .markbot__thumb{width:72px;height:72px;cursor:default}.markbot__thumb-remove{position:absolute;top:-5px;right:-5px;width:16px;height:16px;padding:0;border:none;border-radius:50%;background:#1f2937;color:#fff;font-size:12px;line-height:1;cursor:pointer}.markbot__thumb-remove:hover{background:#e5484d}.markbot__thumb-wrap.is-video:after{content:"";position:absolute;left:50%;top:50%;width:0;height:0;margin:-7px 0 0 -4px;border-style:solid;border-width:7px 0 7px 12px;border-color:transparent transparent transparent rgba(255,255,255,.95);filter:drop-shadow(0 0 3px rgba(0,0,0,.6));pointer-events:none}.markbot__thumb-wrap.is-video .markbot__thumb{background:#111}.markbot__thumb--missing{display:inline-flex;align-items:center;justify-content:center;font-size:10px;color:#9ca3af;text-align:center;line-height:1.2}.markbot__existing li .markbot__thumbs,.markbot__existing li .markbot__thumb-wrap{flex:none}', lo = "markbot-style", co = "markbot-root";
function pn() {
  try {
    return process.env.NODE_ENV !== "production";
  } catch {
    return !0;
  }
}
function hn() {
  try {
    return new URLSearchParams(window.location.search).has("ds-preview");
  } catch {
    return !1;
  }
}
function gn({ enabled: o } = {}) {
  const i = o ?? pn();
  return N(() => {
    if (!i || hn() || document.getElementById(co)) return;
    const r = document.createElement("div");
    r.id = co, document.body.appendChild(r);
    let d = document.getElementById(lo), f = !1;
    d || (d = document.createElement("style"), d.id = lo, d.textContent = mn, document.head.appendChild(d), f = !0);
    const x = Bo(r);
    return x.render(/* @__PURE__ */ a(dn, {})), () => {
      r.remove(), f && d?.remove(), setTimeout(() => x.unmount());
    };
  }, [i]), null;
}
export {
  gn as Markbot,
  gn as default
};
