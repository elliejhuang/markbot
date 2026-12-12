"use client";
import { jsxs as u, Fragment as st, jsx as l } from "react/jsx-runtime";
import { useState as _, useEffect as N, useRef as M, useLayoutEffect as Yt, useMemo as Do, useCallback as U } from "react";
import { createRoot as Po } from "react-dom/client";
const pt = "markbot:annotations", Ut = 640, Ao = 1500, Xt = "markbot:barpos", lt = "markbot:popos", ct = [
  "fontSize",
  "fontWeight",
  "letterSpacing",
  "lineHeight"
], Ce = {
  fontFamily: "font-family",
  fontSize: "font-size",
  fontWeight: "font-weight",
  letterSpacing: "letter-spacing",
  lineHeight: "line-height",
  scale: "scale"
}, Io = Ce, Oo = [0.25, 0.5, 1, 2, 3], Bt = ["width", "max-width", "height", "margin-inline"], no = [
  { token: "--font-serif", label: "Serif (display)", note: "Iowan / Palatino" },
  { token: "--font-sans", label: "Sans (UI)", note: "system stack" }
], Fo = [];
function Wo(o) {
  return `"${o}", ui-sans-serif, system-ui, sans-serif`;
}
const dt = ["h1", "h2", "h3", "h4", "p", "li", "strong", "em", "span", "div"];
function jt(o, a) {
  const r = o.ownerDocument.createElement(a);
  for (const d of Array.from(o.attributes)) r.setAttribute(d.name, d.value);
  for (; o.firstChild; ) r.appendChild(o.firstChild);
  return o.replaceWith(r), r;
}
function q(o) {
  return o.tagName.toLowerCase();
}
function Ht(o) {
  return (o.split(",")[0] ?? "").replace(/["']/g, "").trim().toLowerCase();
}
function ut(o) {
  return (o.ownerDocument.defaultView ?? window).getComputedStyle(o);
}
function Yo(o) {
  const a = Ht(ut(o).fontFamily), r = ut(o.ownerDocument.documentElement), d = no.find(
    (f) => Ht(r.getPropertyValue(f.token)) === a
  );
  return d ? `var(${d.token})` : a || "inherit";
}
const ht = [
  { id: "phone", label: "Phone", width: 390, height: 844 },
  { id: "narrow", label: "Narrow", width: 1024, height: 768 },
  { id: "wide", label: "Wide", width: 1440, height: 900 }
];
function Uo() {
  try {
    const o = localStorage.getItem(pt);
    return o ? JSON.parse(o).map((r) => ({
      ...r,
      viewport: r.viewport ?? null,
      allSizes: r.allSizes ?? !0
    })) : [];
  } catch {
    return [];
  }
}
function ve(o) {
  try {
    localStorage.setItem(pt, JSON.stringify(o));
  } catch {
    try {
      localStorage.setItem(
        pt,
        JSON.stringify(o.map(({ images: a, ...r }) => r))
      );
    } catch {
    }
  }
}
const ye = 4, Vt = 100 * 1024 * 1024, Xo = /\.(mp4|mov|m4v|webm|ogv)$/i;
function Kt(o) {
  return o.type.startsWith("video/") || Xo.test(o.name);
}
const Bo = "markbot-media", B = "videos";
function bt() {
  return new Promise((o, a) => {
    const r = indexedDB.open(Bo, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(B), r.onsuccess = () => o(r.result), r.onerror = () => a(r.error);
  });
}
async function jo(o, a) {
  const r = await bt();
  await new Promise((d, f) => {
    const x = r.transaction(B, "readwrite");
    x.objectStore(B).put(a, o), x.oncomplete = () => d(), x.onerror = () => f(x.error);
  }), r.close();
}
async function Ho(o) {
  try {
    const a = await bt(), r = await new Promise((d, f) => {
      const x = a.transaction(B).objectStore(B).get(o);
      x.onsuccess = () => d(x.result ?? null), x.onerror = () => f(x.error);
    });
    return a.close(), r;
  } catch {
    return null;
  }
}
function Gt(o) {
  o.length !== 0 && bt().then((a) => {
    const r = a.transaction(B, "readwrite");
    o.forEach((d) => r.objectStore(B).delete(d)), r.oncomplete = () => a.close();
  }).catch(() => {
  });
}
function qt({ meta: o, className: a }) {
  const [r, d] = _(null), [f, x] = _(!1);
  return N(() => {
    let c = !1, m = null;
    return Ho(o.id).then((v) => {
      if (!c) {
        if (!v) {
          x(!0);
          return;
        }
        m = URL.createObjectURL(v), d(m);
      }
    }), () => {
      c = !0, m && URL.revokeObjectURL(m);
    };
  }, [o.id]), f ? /* @__PURE__ */ l("span", { className: "markbot__thumb markbot__thumb--missing", children: "video missing" }) : /* @__PURE__ */ l("span", { className: `markbot__thumb-wrap is-video${a ? ` ${a}` : ""}`, children: r && /* @__PURE__ */ l(
    "video",
    {
      className: "markbot__thumb",
      src: `${r}#t=0.1`,
      muted: !0,
      preload: "metadata",
      title: `Click to download ${o.name}`,
      onClick: (c) => {
        c.stopPropagation();
        const m = document.createElement("a");
        m.href = r, m.download = o.name, m.click();
      }
    }
  ) });
}
const ro = 1280;
function Vo(o) {
  return new Promise((a, r) => {
    const d = URL.createObjectURL(o), f = new Image();
    f.onload = () => {
      const x = Math.min(1, ro / Math.max(f.naturalWidth, f.naturalHeight)), c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(f.naturalWidth * x)), c.height = Math.max(1, Math.round(f.naturalHeight * x));
      const m = c.getContext("2d");
      if (!m) {
        URL.revokeObjectURL(d), r(new Error("no canvas"));
        return;
      }
      m.fillStyle = "#fff", m.fillRect(0, 0, c.width, c.height), m.drawImage(f, 0, 0, c.width, c.height), URL.revokeObjectURL(d), a(c.toDataURL("image/jpeg", 0.85));
    }, f.onerror = () => {
      URL.revokeObjectURL(d), r(new Error("not an image"));
    }, f.src = d;
  });
}
async function Ko(o) {
  try {
    const a = new Image();
    a.src = o, await a.decode();
    const r = document.createElement("canvas");
    r.width = a.naturalWidth, r.height = a.naturalHeight, r.getContext("2d")?.drawImage(a, 0, 0);
    const d = await new Promise((f) => r.toBlob(f, "image/png"));
    return d ? (await navigator.clipboard.write([new ClipboardItem({ "image/png": d })]), !0) : !1;
  } catch {
    return !1;
  }
}
async function Go(o) {
  try {
    const a = await Promise.all(
      o.map(async (g) => {
        const y = new Image();
        return y.src = g, await y.decode(), y;
      })
    ), r = Math.min(ro, Math.max(...a.map((g) => g.naturalWidth))), d = a.length > 1 ? 16 : 0, f = a.map((g) => Math.round(g.naturalHeight * Math.min(1, r / g.naturalWidth))), x = a.map((g) => Math.round(g.naturalWidth * Math.min(1, r / g.naturalWidth))), c = document.createElement("canvas");
    c.width = r, c.height = f.reduce((g, y) => g + y, 0) + d * (a.length - 1);
    const m = c.getContext("2d");
    if (!m) return null;
    m.fillStyle = "#fff", m.fillRect(0, 0, c.width, c.height);
    let v = 0;
    return a.forEach((g, y) => {
      m.drawImage(g, 0, v, x[y], f[y]), a.length > 1 && (m.fillStyle = "#1a1a1a", m.beginPath(), m.arc(26, v + 26, 16, 0, Math.PI * 2), m.fill(), m.fillStyle = "#fff", m.font = "600 18px system-ui, sans-serif", m.textAlign = "center", m.textBaseline = "middle", m.fillText(String(y + 1), 26, v + 27)), v += f[y] + d;
    }), await new Promise((g) => c.toBlob(g, "image/png"));
  } catch {
    return null;
  }
}
function mt(o) {
  const a = Array.from(o.dataTransfer?.types ?? []);
  return a.includes("Files") || a.includes("text/uri-list");
}
function Ne(o, a) {
  return `${a}::${o.tag}.${o.classes.join(".")}::${o.textExcerpt}`;
}
function ft(o) {
  const a = o.tagName.toLowerCase(), r = Array.from(o.classList), d = (o.textContent ?? "").trim().slice(0, 60);
  let f = d;
  if (!f) {
    const m = o.getAttribute("alt") ?? o.querySelector("[alt]")?.getAttribute("alt") ?? null, v = o.getAttribute("aria-label");
    if (m)
      f = `alt:${m}`;
    else if (v)
      f = `aria-label:${v}`;
    else if (o.firstElementChild) {
      const g = o.firstElementChild, y = g.classList[0];
      f = y ? `${g.tagName.toLowerCase()}.${y}` : g.tagName.toLowerCase();
    }
  }
  let x = null;
  const c = r.length ? `${a}.${r.join(".")}` : a;
  try {
    const m = o.ownerDocument, v = Array.from(m.querySelectorAll(c)).filter(
      (g) => (g.textContent ?? "").trim().slice(0, 60) === d
    );
    v.length > 1 && (x = v.indexOf(o));
  } catch {
  }
  return {
    tag: a,
    classes: r,
    textExcerpt: x !== null ? `${f} [#${x + 1}]` : f
  };
}
function Jt(o, a) {
  const r = o.classes.length ? `${o.tag}.${o.classes.join(".")}` : o.tag, d = Ne(o, a);
  try {
    return Array.from(document.querySelectorAll(r)).find((x) => Ne(ft(x), a) === d) ?? null;
  } catch {
    return null;
  }
}
function Qt(o) {
  const a = o.comment || (o.tagChange ? `element → <${o.tagChange.to}>` : "type change only");
  return a.length > 70 ? `${a.slice(0, 67)}...` : a;
}
function qo(o) {
  return Array.from(o.childNodes).some(
    (a) => a.nodeType === Node.TEXT_NODE && (a.textContent ?? "").trim().length > 0
  );
}
function Ee(o, a) {
  const r = ut(o);
  switch (a) {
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
function Zt(o, a) {
  switch (o) {
    case "fontWeight":
      return { min: 100, max: 900, step: 100 };
    case "lineHeight":
      return { min: Math.max(0.8, a - 0.8), max: a + 0.8, step: 0.1 };
    case "letterSpacing":
      return { min: a - 4, max: a + 4, step: 0.1 };
    default: {
      const r = Math.max(a, 8);
      return { min: Math.max(0, a - r), max: a + r, step: 1 };
    }
  }
}
function Jo(o, a, r) {
  switch (a) {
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
function Se(o, a) {
  return o === "fontWeight" || o === "lineHeight" ? String(a) : `${a}px`;
}
function Qo(o) {
  const a = /* @__PURE__ */ new Map();
  return o.forEach((r) => {
    const d = a.get(r.page) ?? [];
    d.push(r), a.set(r.page, d);
  }), a;
}
function Zo(o) {
  const a = o.classes.length ? `.${o.classes.join(".")}` : "";
  return `${o.tag}${a}`;
}
function gt(o) {
  if (!o.viewport) return null;
  const a = ht.find((r) => r.id === o.viewport)?.label ?? o.viewport;
  return o.allSizes ? `${a} (all sizes)` : `${a} only`;
}
function eo(o, a) {
  const d = [`# Studio notes — ${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}`, ""], f = [];
  return Qo(o).forEach((x, c) => {
    d.push(`## ${c}`), x.forEach((m) => {
      if (m.region) {
        const { width: g, height: y } = m.region;
        d.push(`- **drawn area** (${Math.round(g)}×${Math.round(y)})`);
      } else {
        const g = m.locator.textExcerpt ? ` ("${m.locator.textExcerpt}")` : "";
        d.push(`- **${Zo(m.locator)}**${g}`);
      }
      const v = gt(m);
      if (v && d.push(`  Scope: ${v}`), m.comment && d.push(`  Comment: ${m.comment}`), m.videos?.length) {
        const g = m.videos.length;
        d.push(
          `  Video${g > 1 ? "s" : ""}: ${m.videos.map((y) => y.name).join(", ")} — attached to this note, shared separately`
        );
      }
      if (m.images?.length) {
        const g = m.images.length;
        if (a) {
          const y = m.images.map((J) => (f.push(J), `#${f.length}`));
          d.push(`  Image${g > 1 ? "s" : ""}: ${y.join(", ")} — attached to this paste`);
        } else
          d.push(`  Image${g > 1 ? "s" : ""}: ${g} attached to this note — pasted into the chat separately`);
      }
      m.tagChange && d.push(`  - element: <${m.tagChange.from}> → <${m.tagChange.to}>`), m.changes.forEach((g) => {
        d.push(`  - ${Ce[g.property]}: ${g.before} → ${g.after}`);
      }), d.push("");
    });
  }), { markdown: d.join(`
`).trim() + `
`, images: f };
}
function en() {
  const [o, a] = _("view"), [r, d] = _(null), [f, x] = _(null), [c, m] = _(null), [v, g] = _(null), [y, J] = _(null), [Q, _t] = _(null), [A, F] = _(/* @__PURE__ */ new Set()), [xt, le] = _({}), [ao, Le] = _({}), [wt, $e] = _(""), [Te, Re] = _(1), [io, Me] = _(""), [Z, ce] = _(""), [z, ee] = _([]), [R, te] = _([]), [ze, De] = _(!1), [so, kt] = _(!1), [Pe, P] = _(null), [Ae, de] = _(!1), [Ie, me] = _(!0), [Oe, j] = _(!1), [S, oe] = _([]), [lo, Fe] = _("idle"), [pe, We] = _(!1), [co, vt] = _(/* @__PURE__ */ new Set()), [ue, yt] = _(null), [T, mo] = _(1), [Ye, po] = _(!1), [uo, ho] = _([]), [Ue, Et] = _({ x: 0, y: 0 }), H = 12, St = (e, t, n, s, i, h) => ({
    x: Math.min(
      Math.max(e, H - n),
      Math.max(H - n, window.innerWidth - i - H - n)
    ),
    y: Math.min(
      Math.max(t, H - s),
      Math.max(H - s, window.innerHeight - h - H - s)
    )
  }), fo = (e, t, n, s) => {
    const i = e.currentTarget;
    i.setPointerCapture(e.pointerId);
    const h = e.clientX, b = e.clientY, E = { ...t }, w = i.parentElement?.getBoundingClientRect(), L = (w?.left ?? 0) - E.x, C = (w?.top ?? 0) - E.y, D = w?.width ?? 0, W = w?.height ?? 0, k = (Y) => St(
      E.x + (Y.clientX - h),
      E.y + (Y.clientY - b),
      L,
      C,
      D,
      W
    ), se = (Y) => n(k(Y)), we = (Y) => {
      i.removeEventListener("pointermove", se), i.removeEventListener("pointerup", we);
      const ke = k(Y);
      try {
        localStorage.setItem(s, JSON.stringify(ke));
      } catch {
      }
    };
    i.addEventListener("pointermove", se), i.addEventListener("pointerup", we);
  };
  N(() => {
    const e = document.querySelector(".markbot__bar")?.getBoundingClientRect();
    try {
      const t = localStorage.getItem(Xt);
      if (t && e) {
        const n = JSON.parse(t);
        Et(St(n.x, n.y, e.left, e.top, e.width, e.height));
      }
    } catch {
    }
  }, []);
  const go = 280, ne = 8, [Xe, he] = _(null), Be = (e, t) => ({
    left: Math.min(Math.max(e, ne), Math.max(ne, window.innerWidth - go - ne)),
    // Only the handle has to stay reachable, not the whole panel.
    top: Math.min(Math.max(t, ne), Math.max(ne, window.innerHeight - 60))
  });
  N(() => {
    try {
      const e = localStorage.getItem(lt);
      if (e) {
        const t = JSON.parse(e);
        typeof t.left == "number" && typeof t.top == "number" && he(Be(t.left, t.top));
      }
    } catch {
    }
  }, []);
  const Ct = (e) => e instanceof Element && !!e.closest('textarea, input, select, button, a, label, video, img, [contenteditable="true"]'), bo = (e) => {
    if (e.button !== 0 || Ct(e.target) || window.innerWidth <= Ut) return;
    const t = e.currentTarget, n = t.getBoundingClientRect(), s = e.clientX, i = e.clientY, h = s - n.left, b = i - n.top;
    let E = !1;
    const p = (C) => Be(C.clientX - h, C.clientY - b), w = (C) => {
      if (!E) {
        if (Math.hypot(C.clientX - s, C.clientY - i) < 4) return;
        E = !0, t.setPointerCapture(C.pointerId), t.classList.add("is-moving");
      }
      window.getSelection()?.removeAllRanges(), he(p(C));
    }, L = (C) => {
      if (t.removeEventListener("pointermove", w), t.removeEventListener("pointerup", L), t.removeEventListener("pointercancel", L), t.classList.remove("is-moving"), !E) return;
      const D = p(C);
      he(D);
      try {
        localStorage.setItem(lt, JSON.stringify(D));
      } catch {
      }
    };
    t.addEventListener("pointermove", w), t.addEventListener("pointerup", L), t.addEventListener("pointercancel", L);
  }, _o = () => {
    he(null);
    try {
      localStorage.removeItem(lt);
    } catch {
    }
  }, je = M(null), [He, Nt] = _(null), Lt = (e) => {
    const t = e?.querySelector(".is-active");
    return t ? { left: t.offsetLeft, width: t.offsetWidth } : null;
  };
  Yt(() => {
    Nt(Lt(je.current));
  }, [o]), N(() => {
    const e = () => Nt(Lt(je.current));
    return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []);
  const re = M({}), I = M(""), V = M(null), $t = M(0), fe = M(
    null
  ), Ve = M(!1), ae = M(null), Tt = M(null), Ke = M(null), K = M(null), xo = Do(() => {
    if (!r) return "";
    const { pathname: e, search: t, hash: n } = window.location;
    return `${e}${t ? `${t}&` : "?"}ds-preview=1${n}`;
  }, [r !== null]), [Ge, wo] = _(0), qe = M([]);
  N(() => {
    oe(Uo());
  }, []), N(
    () => () => {
      ae.current && clearTimeout(ae.current);
    },
    []
  ), Yt(() => {
    const e = Tt.current;
    e && (e.style.height = "auto", e.style.height = `${e.scrollHeight}px`);
  }, [Z, c]);
  const Je = (e) => e instanceof Element && !!e.closest("[data-markbot-ui]"), O = U(
    (e) => {
      const t = e.getBoundingClientRect();
      if (e.ownerDocument === document) return t;
      const n = K.current;
      if (!n) return t;
      const s = n.getBoundingClientRect(), i = s.top + t.top * T, h = t.height * T;
      return {
        top: i,
        left: s.left + t.left * T,
        width: t.width * T,
        height: h,
        bottom: i + h
      };
    },
    [T]
  ), Qe = U(
    (e, t, n) => {
      if (e === document) return { x: t, y: n };
      const s = K.current;
      if (!s) return { x: t, y: n };
      const i = s.getBoundingClientRect();
      return { x: i.left + t * T, y: i.top + n * T };
    },
    [T]
  ), X = U((e, t) => {
    t.forEach((s) => {
      s === "scale" ? Bt.forEach((i) => e.style.removeProperty(i)) : e.style.removeProperty(Io[s]);
    });
    const n = I.current;
    n && q(e) !== n && jt(e, n);
  }, []), ge = U(() => {
    m(null), J(null), g(null), F(/* @__PURE__ */ new Set()), le({}), Le({}), $e(""), Re(1), Me(""), ce(""), ee([]), te([]), P(null), de(!1), me(!0), re.current = {}, I.current = "", V.current = null;
  }, []), Ze = U(
    (e) => {
      c && c !== e && X(c, A);
      const t = {}, n = {}, s = {};
      ct.forEach((i) => {
        const h = Ee(e, i);
        t[i] = Se(i, h), n[i] = h, s[i] = Zt(i, h);
      }), t.fontFamily = Yo(e), t.scale = "1x", re.current = t, I.current = q(e), V.current = ft(e), $t.current = e.getBoundingClientRect().width, F(/* @__PURE__ */ new Set()), le(n), Le(s), $e(""), Re(1), Me(q(e)), ce(""), ee([]), te([]), P(null), de(!1), me(r !== "phone"), J(null), m(e), g(O(e)), x(null);
    },
    [c, A, X, O, r]
  ), et = U(
    (e) => {
      c && X(c, A), V.current = null, I.current = "", F(/* @__PURE__ */ new Set()), ce(""), ee([]), te([]), P(null), de(!1), me(r !== "phone"), m(null), J({
        x: e.left + window.scrollX,
        y: e.top + window.scrollY,
        width: e.width,
        height: e.height
      }), g(e), x(null);
    },
    [c, A, X, r]
  );
  N(() => {
    if (o !== "annotate") return;
    const e = 6, t = (p, w, L, C, D) => {
      const W = Qe(p, w, L), k = Qe(p, C, D), se = Math.min(W.y, k.y), we = Math.min(W.x, k.x), Y = Math.abs(k.x - W.x), ke = Math.abs(k.y - W.y);
      return { top: se, left: we, width: Y, height: ke, bottom: se + ke };
    }, n = (p) => {
      const w = fe.current;
      if (w) {
        const L = t(w.doc, w.startX, w.startY, p.clientX, p.clientY);
        (L.width > e || L.height > e) && (w.isDragging = !0, x(null), _t(L));
        return;
      }
      if (Je(p.target)) {
        x(null);
        return;
      }
      x(O(p.target));
    }, s = (p) => {
      Je(p.target) || p.button !== 0 || (fe.current = {
        doc: p.currentTarget,
        startX: p.clientX,
        startY: p.clientY,
        isDragging: !1
      });
    }, i = (p) => {
      const w = fe.current;
      fe.current = null, _t(null), !(!w || !w.isDragging) && (p.preventDefault(), p.stopImmediatePropagation(), Ve.current = !0, et(t(w.doc, w.startX, w.startY, p.clientX, p.clientY)));
    }, h = (p) => {
      if (Je(p.target)) return;
      if (p.preventDefault(), p.stopImmediatePropagation(), Ve.current) {
        Ve.current = !1;
        return;
      }
      const w = p.target, L = p.altKey && w.parentElement ? w.parentElement : w;
      Ze(L);
    }, b = [document], E = r ? K.current?.contentDocument : null;
    return E && b.push(E), b.forEach((p) => {
      p.addEventListener("mousemove", n, !0), p.addEventListener("mousedown", s, !0), p.addEventListener("mouseup", i, !0), p.addEventListener("click", h, !0);
    }), () => {
      b.forEach((p) => {
        p.removeEventListener("mousemove", n, !0), p.removeEventListener("mousedown", s, !0), p.removeEventListener("mouseup", i, !0), p.removeEventListener("click", h, !0);
      });
    };
  }, [o, Ze, et, O, Qe, r, Ge]), N(() => {
    if (o !== "annotate") return;
    const e = r ? K.current?.contentDocument : null;
    return document.documentElement.style.cursor = "crosshair", e && (e.documentElement.style.cursor = "crosshair"), () => {
      document.documentElement.style.cursor = "", e && (e.documentElement.style.cursor = "");
    };
  }, [o, r, Ge]), N(() => {
    if (!c) return;
    const e = () => g(O(c)), t = new ResizeObserver(e);
    t.observe(c), window.addEventListener("scroll", e, { passive: !0, capture: !0 }), window.addEventListener("resize", e);
    const n = c.ownerDocument.defaultView;
    return n && n !== window && n.addEventListener("scroll", e, { passive: !0, capture: !0 }), () => {
      t.disconnect(), window.removeEventListener("scroll", e, !0), window.removeEventListener("resize", e), n && n !== window && n.removeEventListener("scroll", e, !0);
    };
  }, [c, O]), N(() => {
    if (!r) return;
    const e = ht.find((n) => n.id === r);
    if (!e) return;
    const t = () => {
      const n = window.innerWidth - 64, s = window.innerHeight - 128;
      mo(Math.min(1, n / e.width, s / e.height));
    };
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, [r]), N(() => {
    const e = (t) => {
      t.key !== "Escape" || t.repeat || (t.preventDefault(), t.stopImmediatePropagation(), tt(o === "view" ? "annotate" : "view"));
    };
    return window.addEventListener("keydown", e, !0), () => window.removeEventListener("keydown", e, !0);
  }), N(() => {
    const e = (t) => {
      if (t.key.toLowerCase() !== "c" || t.ctrlKey || t.metaKey || t.altKey) return;
      const n = document.activeElement;
      n instanceof HTMLElement && (n.tagName === "INPUT" || n.tagName === "TEXTAREA" || n.isContentEditable) || po((i) => !i);
    };
    return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
  }, []), N(() => {
    if (!v) return;
    const e = (t) => {
      Array.from(t.dataTransfer?.types ?? []).includes("Files") && t.preventDefault();
    };
    return window.addEventListener("dragover", e), window.addEventListener("drop", e), () => {
      window.removeEventListener("dragover", e), window.removeEventListener("drop", e);
    };
  }, [v]), N(() => {
    const e = (s) => {
      if (s.key !== "Tab" || s.ctrlKey || s.metaKey || s.altKey) return;
      const i = s.target?.ownerDocument ?? document, h = i.activeElement, b = ["text", "search", "email", "url", "tel", "password", "number", ""];
      h instanceof (i.defaultView?.HTMLElement ?? HTMLElement) && (h.tagName === "TEXTAREA" || h.isContentEditable || h.tagName === "INPUT" && b.includes(h.type)) || (s.preventDefault(), s.stopPropagation(), h instanceof HTMLElement && h !== i.body && h.blur(), d((p) => p === "phone" ? null : "phone"));
    }, t = [document], n = r ? K.current?.contentDocument : null;
    return n && t.push(n), t.forEach((s) => s.addEventListener("keydown", e, !0)), () => t.forEach((s) => s.removeEventListener("keydown", e, !0));
  }, [r, Ge]), N(() => {
    if (!Ye) {
      qe.current = [];
      return;
    }
    const e = window.location.pathname;
    qe.current = S.filter((i) => i.page === e && (i.allSizes || i.viewport === r)).map((i) => {
      if (i.region) return { id: i.id, text: Qt(i), region: i.region };
      const h = Jt(i.locator, e);
      return h ? { id: i.id, text: Qt(i), el: h } : null;
    }).filter(
      (i) => i !== null
    );
    let t = 0;
    const n = () => {
      ho(
        qe.current.map((i) => ({
          id: i.id,
          text: i.text,
          isRegion: "region" in i,
          rect: "region" in i ? {
            top: i.region.y - window.scrollY,
            left: i.region.x - window.scrollX,
            width: i.region.width,
            height: i.region.height,
            bottom: i.region.y - window.scrollY + i.region.height
          } : O(i.el)
        }))
      );
    };
    n();
    const s = () => {
      t || (t = requestAnimationFrame(() => {
        t = 0, n();
      }));
    };
    return window.addEventListener("scroll", s, { passive: !0, capture: !0 }), window.addEventListener("resize", s), () => {
      t && cancelAnimationFrame(t), window.removeEventListener("scroll", s, !0), window.removeEventListener("resize", s);
    };
  }, [Ye, S, r, O]);
  const ko = (e, t) => {
    c && (F((n) => new Set(n).add(e)), Jo(c, e, t), le((n) => ({ ...n, [e]: t })));
  }, vo = (e) => {
    if (!c) return;
    if (Re(e), e === 1) {
      Bt.forEach((n) => c.style.removeProperty(n)), F((n) => {
        const s = new Set(n);
        return s.delete("scale"), s;
      });
      return;
    }
    const t = $t.current * e;
    c.style.width = `${Math.round(t)}px`, c.style.maxWidth = "none", c.style.height = "auto", c.style.marginInline = "auto", F((n) => new Set(n).add("scale"));
  }, yo = (e) => {
    c && ($e(e), e ? (c.style.fontFamily = e, F((t) => new Set(t).add("fontFamily"))) : (c.style.removeProperty("font-family"), F((t) => {
      const n = new Set(t);
      return n.delete("fontFamily"), n;
    })));
  }, Eo = (e) => {
    if (!c || e === q(c)) return;
    const t = jt(c, e);
    Me(e), m(t), g(O(t));
    const n = {}, s = {};
    ct.forEach((i) => {
      const h = Ee(t, i);
      n[i] = h, s[i] = Zt(i, h);
    }), le(n), Le(s);
  }, So = U(() => {
    c && X(c, A), ge();
  }, [c, A, X, ge]), be = async (e) => {
    const t = Array.from(e), n = (k) => k.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|avif|bmp|svg)$/i.test(k.name), s = t.filter(n), i = t.filter((k) => !n(k) && Kt(k));
    if (s.length + i.length === 0) {
      P({ text: "That isn't an image or video file.", error: !0 });
      return;
    }
    let h = ye - z.length - R.length;
    if (h <= 0) {
      P({ text: `Up to ${ye} files per note.`, error: !0 });
      return;
    }
    let b = 0, E = 0, p = null;
    const w = s.slice(0, h);
    h -= w.length;
    const C = (await Promise.all(w.map((k) => Vo(k).catch(() => null)))).filter((k) => !!k);
    C.length < w.length && (p = "Couldn't read that image (try a PNG or JPEG)."), C.length && (ee((k) => [...k, ...C].slice(0, ye)), b = C.length);
    const D = [];
    for (const k of i.slice(0, Math.max(0, h))) {
      if (k.size > Vt) {
        p = `${k.name} is over ${Vt / 1024 / 1024}MB.`;
        continue;
      }
      D.push({
        id: crypto.randomUUID(),
        name: k.name,
        type: k.type || "video/mp4",
        size: k.size,
        blob: k,
        url: URL.createObjectURL(k)
      });
    }
    if (D.length && (te((k) => [...k, ...D]), E = D.length), b + E === 0) {
      P({ text: p ?? "Couldn't attach that file.", error: !0 });
      return;
    }
    const W = [
      b ? `${b} image${b > 1 ? "s" : ""}` : null,
      E ? `${E} video${E > 1 ? "s" : ""}` : null
    ].filter(Boolean);
    P({ text: `${W.join(" and ")} attached${p ? ` — ${p}` : ""}`, error: !1 });
  }, Co = async (e) => {
    try {
      const n = await (await fetch(e)).blob();
      await be([new File([n], "dropped-image", { type: n.type || "image/png" })]);
    } catch {
      P({ text: "Couldn't fetch that image — save it and drop the file instead.", error: !0 });
    }
  }, Rt = async (e) => {
    await Ko(e) && (kt(!0), setTimeout(() => kt(!1), 1400));
  }, Mt = () => {
    if (R.forEach((b) => void jo(b.id, b.blob)), y) {
      const b = [
        ...S,
        {
          id: crypto.randomUUID(),
          page: window.location.pathname,
          locator: { tag: "region", classes: [], textExcerpt: "" },
          region: y,
          comment: Z,
          ...z.length > 0 && { images: z },
          ...R.length > 0 && {
            videos: R.map(({ id: E, name: p, type: w, size: L }) => ({ id: E, name: p, type: w, size: L }))
          },
          changes: [],
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          viewport: r,
          allSizes: Ie
        }
      ];
      oe(b), ve(b), ge();
      return;
    }
    if (!c) return;
    const e = window.location.pathname, t = V.current ?? ft(c), n = I.current, s = q(c), i = Array.from(A).map((b) => b === "fontFamily" ? {
      property: b,
      before: re.current.fontFamily ?? "inherit",
      after: wt
    } : b === "scale" ? { property: b, before: "1x", after: `${Te}x` } : {
      property: b,
      before: re.current[b] ?? Se(b, Ee(c, b)),
      after: Se(b, xt[b] ?? Ee(c, b))
    }), h = [
      ...S,
      {
        id: crypto.randomUUID(),
        page: e,
        locator: t,
        comment: Z,
        ...z.length > 0 && { images: z },
        ...R.length > 0 && {
          videos: R.map(({ id: b, name: E, type: p, size: w }) => ({ id: b, name: E, type: p, size: w }))
        },
        changes: i,
        ...s !== n && { tagChange: { from: n, to: s } },
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        viewport: r,
        allSizes: Ie
      }
    ];
    oe(h), ve(h), X(c, A), ge();
  }, zt = (e) => {
    oe((t) => {
      Gt(t.find((s) => s.id === e)?.videos?.map((s) => s.id) ?? []);
      const n = t.filter((s) => s.id !== e);
      return ve(n), n;
    });
  }, No = () => {
    Gt(S.flatMap((e) => e.videos?.map((t) => t.id) ?? [])), oe([]), ve([]), We(!1);
  }, Dt = (e) => {
    if (e.page !== window.location.pathname) return;
    if (e.region) {
      et({
        top: e.region.y - window.scrollY,
        left: e.region.x - window.scrollX,
        width: e.region.width,
        height: e.region.height,
        bottom: e.region.y - window.scrollY + e.region.height
      }), j(!1);
      return;
    }
    const t = Jt(e.locator, e.page);
    t && (Ze(t), j(!1));
  };
  N(() => {
    We(!1), vt(/* @__PURE__ */ new Set());
  }, [S]), N(() => {
    if (!Oe) return;
    const e = (t) => {
      Ke.current && !Ke.current.contains(t.target) && j(!1);
    };
    return document.addEventListener("mousedown", e, !0), () => document.removeEventListener("mousedown", e, !0);
  }, [Oe]);
  const Lo = U(async () => {
    ae.current && clearTimeout(ae.current);
    try {
      let e = !1;
      const t = eo(S, !0);
      if (t.images.length && typeof ClipboardItem < "u") {
        const n = await Go(t.images);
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
      e || await navigator.clipboard.writeText(eo(S, !1).markdown), Fe("idle"), We(!0), vt(new Set(S.map((n) => n.id)));
    } catch {
      Fe("failed"), ae.current = setTimeout(() => Fe("idle"), Ao);
    }
  }, [S]), $o = () => {
    j(!0), pe ? No() : Lo();
  }, tt = (e) => {
    e !== o && ((c || y) && So(), x(null), a(e));
  }, To = !!c && q(c) !== I.current, Pt = Z.trim().length > 0 || z.length > 0 || R.length > 0 || A.size > 0 || To, ot = c && V.current ? (() => {
    const e = window.location.pathname, t = Ne(V.current, e);
    return S.filter((n) => n.page === e && Ne(n.locator, e) === t);
  })() : [], $ = ht.find((e) => e.id === r) ?? null, nt = S.filter((e) => e.allSizes || e.viewport === r), At = S.length - nt.length, It = window.location.pathname, ie = /* @__PURE__ */ new Map();
  nt.forEach((e) => {
    const t = new Date(e.createdAt).getTime();
    t > (ie.get(e.page) ?? -1 / 0) && ie.set(e.page, t);
  });
  const _e = Array.from(ie.keys()).sort(
    (e, t) => (ie.get(t) ?? 0) - (ie.get(e) ?? 0)
  ), G = ue && (ue === "__all__" || _e.includes(ue)) ? ue : _e.includes(It) ? It : "__all__", Ot = [...nt].sort(
    (e, t) => new Date(t.createdAt).getTime() - new Date(e.createdAt).getTime()
  ), Ft = G === "__all__" ? Ot : Ot.filter((e) => e.page === G), rt = pe ? co : /* @__PURE__ */ new Set(), Ro = lo === "failed" ? "Couldn't copy" : pe ? "Clear" : "Copy brief", Mo = 200, xe = 60, at = 6, zo = uo.map((e) => {
    const t = e.rect.left, n = e.rect.top, s = Math.min(t + 18, window.innerWidth - 210), i = Math.min(Math.max(n, 8), window.innerHeight - 50);
    return { ...e, dotX: t, dotY: n, labelX: s, labelY: i };
  }), Wt = [], it = [...zo].sort((e, t) => e.labelY - t.labelY || e.labelX - t.labelX).map((e) => {
    let t = e.labelY, n = !0;
    for (; n; ) {
      n = !1;
      for (const i of Wt) {
        const h = Math.abs(i.labelX - e.labelX) < Mo, b = t < i.labelY + xe + at && t + xe + at > i.labelY;
        h && b && (t = i.labelY + xe + at, n = !0);
      }
    }
    const s = { ...e, labelY: Math.min(t, window.innerHeight - xe - 8) };
    return Wt.push(s), s;
  });
  return /* @__PURE__ */ u("div", { "data-markbot-ui": !0, className: "markbot", children: [
    /* @__PURE__ */ u(
      "div",
      {
        className: "markbot__bar",
        style: { translate: `${Ue.x}px ${Ue.y}px` },
        ref: Ke,
        onMouseLeave: () => j(!1),
        children: [
          Oe && /* @__PURE__ */ u(st, { children: [
            /* @__PURE__ */ u("div", { className: "markbot__notes-dropdown", children: [
              At > 0 && /* @__PURE__ */ u("p", { className: "markbot__tray-hint", children: [
                "Showing ",
                $ ? $.label : "Web",
                " — ",
                At,
                " more saved for other sizes."
              ] }),
              _e.length > 1 && /* @__PURE__ */ u("div", { className: "markbot__tray-tabs", role: "tablist", "aria-label": "Notes by page", children: [
                _e.map((e) => /* @__PURE__ */ l(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": G === e,
                    className: `markbot__tray-tab${G === e ? " is-active" : ""}`,
                    onClick: () => yt(e),
                    title: e,
                    children: e.replace(/^\//, "").replace(/\/$/, "") || "/"
                  },
                  e
                )),
                /* @__PURE__ */ l(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": G === "__all__",
                    className: `markbot__tray-tab${G === "__all__" ? " is-active" : ""}`,
                    onClick: () => yt("__all__"),
                    children: "All"
                  }
                )
              ] }),
              /* @__PURE__ */ l("div", { className: "markbot__tray-list", children: S.length === 0 ? /* @__PURE__ */ l("p", { className: "markbot__tray-empty", children: "No notes yet — switch to Annotate and click something." }) : Ft.length === 0 ? /* @__PURE__ */ u("p", { className: "markbot__tray-empty", children: [
                "Nothing for ",
                $ ? $.label : "Web",
                " yet."
              ] }) : Ft.map((e) => {
                const t = e.page === window.location.pathname, n = rt.has(e.id);
                return /* @__PURE__ */ u(
                  "div",
                  {
                    className: `markbot__tray-item${t ? " is-reopenable" : ""}${n ? " is-copied" : ""}`,
                    onClick: t ? () => Dt(e) : void 0,
                    title: t ? "Click to reopen this element's notes" : void 0,
                    children: [
                      /* @__PURE__ */ l(
                        "button",
                        {
                          type: "button",
                          className: "markbot__tray-item-delete",
                          onClick: (s) => {
                            s.stopPropagation(), zt(e.id);
                          },
                          "aria-label": "Delete annotation",
                          children: "×"
                        }
                      ),
                      /* @__PURE__ */ l("div", { className: "markbot__tray-item-comment", children: e.comment || (e.tagChange ? /* @__PURE__ */ u("em", { children: [
                        "element → <",
                        e.tagChange.to,
                        ">"
                      ] }) : e.images?.length || e.videos?.length ? null : /* @__PURE__ */ l("em", { children: "type change only" })) }),
                      e.videos?.length ? /* @__PURE__ */ l("div", { className: "markbot__thumbs", children: e.videos.map((s) => /* @__PURE__ */ l(qt, { meta: s }, s.id)) }) : null,
                      e.images?.length ? /* @__PURE__ */ l("div", { className: "markbot__thumbs", children: e.images.map((s, i) => /* @__PURE__ */ l(
                        "img",
                        {
                          className: "markbot__thumb",
                          src: s,
                          alt: `Attached image ${i + 1}`,
                          title: "Click to copy this image",
                          onClick: (h) => {
                            h.stopPropagation(), Rt(s);
                          }
                        },
                        i
                      )) }) : null
                    ]
                  },
                  e.id
                );
              }) })
            ] }),
            /* @__PURE__ */ l("span", { className: "markbot__bar-divider--h", "aria-hidden": "true" })
          ] }),
          /* @__PURE__ */ u("div", { className: "markbot__bar-row markbot__bar-row--main", children: [
            /* @__PURE__ */ l(
              "button",
              {
                type: "button",
                className: "markbot__grip",
                "aria-label": "Move the studio toolbar",
                onPointerDown: (e) => fo(e, Ue, Et, Xt),
                children: /* @__PURE__ */ u("svg", { viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
                  /* @__PURE__ */ l("circle", { cx: "6", cy: "4", r: "1.35", fill: "currentColor" }),
                  /* @__PURE__ */ l("circle", { cx: "10", cy: "4", r: "1.35", fill: "currentColor" }),
                  /* @__PURE__ */ l("circle", { cx: "6", cy: "8", r: "1.35", fill: "currentColor" }),
                  /* @__PURE__ */ l("circle", { cx: "10", cy: "8", r: "1.35", fill: "currentColor" }),
                  /* @__PURE__ */ l("circle", { cx: "6", cy: "12", r: "1.35", fill: "currentColor" }),
                  /* @__PURE__ */ l("circle", { cx: "10", cy: "12", r: "1.35", fill: "currentColor" })
                ] })
              }
            ),
            /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: `markbot__phone-toggle${r === "phone" ? " is-active" : ""}`,
                "aria-pressed": r === "phone",
                onClick: () => d((e) => e === "phone" ? null : "phone"),
                "aria-label": "Toggle phone-width preview (390×844)",
                children: [
                  /* @__PURE__ */ u("svg", { viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", children: [
                    /* @__PURE__ */ l("rect", { x: "4", y: "1", width: "8", height: "14", rx: "2", stroke: "currentColor", strokeWidth: "1.3" }),
                    /* @__PURE__ */ l("circle", { cx: "8", cy: "12.3", r: "0.7", fill: "currentColor" })
                  ] }),
                  /* @__PURE__ */ l("span", { className: "markbot__hint", "aria-hidden": "true", children: "Tab" })
                ]
              }
            ),
            /* @__PURE__ */ l("span", { className: "markbot__bar-divider", "aria-hidden": "true" }),
            /* @__PURE__ */ u("div", { className: "markbot__modes", ref: je, role: "group", "aria-label": "Studio mode", children: [
              He && /* @__PURE__ */ l(
                "span",
                {
                  className: "markbot__seg-indicator",
                  style: { transform: `translateX(${He.left}px)`, width: He.width },
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ u(
                "button",
                {
                  type: "button",
                  className: `markbot__mode${o === "view" ? " is-active" : ""}`,
                  "aria-pressed": o === "view",
                  onClick: () => tt("view"),
                  children: [
                    "View",
                    /* @__PURE__ */ l("span", { className: "markbot__hint", "aria-hidden": "true", children: "Esc" })
                  ]
                }
              ),
              /* @__PURE__ */ u(
                "button",
                {
                  type: "button",
                  className: `markbot__mode${o === "annotate" ? " is-active" : ""}`,
                  "aria-pressed": o === "annotate",
                  onClick: () => tt("annotate"),
                  children: [
                    "Annotate",
                    /* @__PURE__ */ l("span", { className: "markbot__hint", "aria-hidden": "true", children: "Esc" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ l("span", { className: "markbot__bar-divider", "aria-hidden": "true" }),
            /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                className: "markbot__notes-btn",
                onMouseEnter: () => j(!0),
                onClick: $o,
                "aria-label": pe ? `Clear ${S.length} saved notes` : `Copy brief of ${S.length} saved notes`,
                children: [
                  Ro,
                  S.length > 0 && /* @__PURE__ */ l("span", { className: "markbot__badge", "aria-hidden": "true", children: S.length })
                ]
              }
            )
          ] })
        ]
      }
    ),
    $ && /* @__PURE__ */ u("div", { className: "markbot__frame-backdrop", children: [
      /* @__PURE__ */ u("div", { className: "markbot__frame-bar", children: [
        /* @__PURE__ */ u("span", { children: [
          $.label,
          " · ",
          $.width,
          "×",
          $.height,
          T < 1 && ` · ${Math.round(T * 100)}%`
        ] }),
        /* @__PURE__ */ l("button", { type: "button", onClick: () => d(null), "aria-label": "Close preview", children: "×" })
      ] }),
      /* @__PURE__ */ l(
        "div",
        {
          className: "markbot__frame-fit",
          style: {
            width: $.width * T,
            height: $.height * T
          },
          children: /* @__PURE__ */ l(
            "div",
            {
              className: "markbot__frame-stage",
              style: {
                width: $.width,
                height: $.height,
                transform: `scale(${T})`
              },
              children: /* @__PURE__ */ l(
                "iframe",
                {
                  ref: K,
                  title: `${$.label} preview`,
                  src: xo,
                  onLoad: () => wo((e) => e + 1)
                }
              )
            }
          )
        }
      )
    ] }),
    o === "annotate" && !c && !y && f && /* @__PURE__ */ l(
      "div",
      {
        className: "markbot__highlight",
        style: {
          top: f.top,
          left: f.left,
          width: f.width,
          height: f.height
        }
      }
    ),
    o === "annotate" && Q && /* @__PURE__ */ l(
      "div",
      {
        className: "markbot__highlight",
        style: {
          top: Q.top,
          left: Q.left,
          width: Q.width,
          height: Q.height
        }
      }
    ),
    (c || y) && v && /* @__PURE__ */ u(st, { children: [
      /* @__PURE__ */ l(
        "div",
        {
          className: "markbot__highlight",
          style: {
            top: v.top,
            left: v.left,
            width: v.width,
            height: v.height
          }
        }
      ),
      /* @__PURE__ */ u(
        "div",
        {
          className: `markbot__popover${ze ? " is-dropping" : ""}`,
          onPointerDown: bo,
          onDoubleClick: (e) => {
            Ct(e.target) || _o();
          },
          onDragEnter: (e) => {
            mt(e) && De(!0);
          },
          onDragOver: (e) => {
            mt(e) && (e.preventDefault(), e.dataTransfer.dropEffect = "copy");
          },
          onDragLeave: (e) => {
            e.currentTarget.contains(e.relatedTarget) || De(!1);
          },
          onDrop: (e) => {
            if (mt(e))
              if (e.preventDefault(), De(!1), e.dataTransfer.files.length > 0)
                be(e.dataTransfer.files);
              else {
                const t = e.dataTransfer.getData("text/uri-list").split(`
`)[0]?.trim();
                t && Co(t);
              }
          },
          style: window.innerWidth <= Ut ? void 0 : Xe ? Be(Xe.left, Xe.top) : {
            top: Math.min(v.bottom + 8, window.innerHeight - 380),
            left: Math.min(
              Math.max(v.left, 8),
              window.innerWidth - 316
            )
          },
          children: [
            ot.length > 0 && /* @__PURE__ */ l("ul", { className: "markbot__existing", children: ot.map((e) => /* @__PURE__ */ u("li", { children: [
              /* @__PURE__ */ u("span", { children: [
                gt(e) && /* @__PURE__ */ u("em", { className: "markbot__scope-badge", children: [
                  gt(e),
                  " — "
                ] }),
                e.comment || (e.tagChange ? /* @__PURE__ */ u("em", { children: [
                  "element → <",
                  e.tagChange.to,
                  ">"
                ] }) : e.images?.length || e.videos?.length ? null : /* @__PURE__ */ l("em", { children: "type change only" })),
                e.videos?.length ? /* @__PURE__ */ l("span", { className: "markbot__thumbs", children: e.videos.map((t) => /* @__PURE__ */ l(qt, { meta: t }, t.id)) }) : null,
                e.images?.length ? /* @__PURE__ */ l("span", { className: "markbot__thumbs", children: e.images.map((t, n) => /* @__PURE__ */ l(
                  "img",
                  {
                    className: "markbot__thumb",
                    src: t,
                    alt: `Attached image ${n + 1}`,
                    title: "Click to copy this image",
                    onClick: () => void Rt(t)
                  },
                  n
                )) }) : null
              ] }),
              /* @__PURE__ */ l(
                "button",
                {
                  type: "button",
                  onClick: () => zt(e.id),
                  "aria-label": "Delete this note",
                  children: "×"
                }
              )
            ] }, e.id)) }),
            /* @__PURE__ */ l(
              "textarea",
              {
                ref: Tt,
                className: "markbot__comment",
                placeholder: ot.length > 0 ? "Add another note…" : "What's wrong with this?",
                value: Z,
                rows: 2,
                onChange: (e) => ce(e.target.value),
                onPaste: (e) => {
                  const t = Array.from(e.clipboardData.files).filter(
                    (n) => n.type.startsWith("image/") || Kt(n)
                  );
                  t.length !== 0 && (e.preventDefault(), be(t));
                },
                onKeyDown: (e) => {
                  (e.metaKey || e.ctrlKey) && e.key === "Enter" && (e.preventDefault(), Pt && Mt());
                }
              }
            ),
            /* @__PURE__ */ u("label", { className: "markbot__scope-toggle", children: [
              /* @__PURE__ */ l(
                "input",
                {
                  type: "checkbox",
                  checked: Ie,
                  onChange: (e) => me(e.target.checked)
                }
              ),
              "Applies to all sizes",
              /* @__PURE__ */ u("span", { className: "markbot__scope-toggle-context", children: [
                "— viewing ",
                $ ? $.label : "Web"
              ] })
            ] }),
            /* @__PURE__ */ l(
              "button",
              {
                type: "button",
                className: "markbot__save",
                disabled: !Pt,
                onClick: Mt,
                children: "Save note"
              }
            ),
            /* @__PURE__ */ u("label", { className: `markbot__dropzone${ze ? " is-over" : ""}${z.length + R.length ? " has-images" : ""}`, children: [
              /* @__PURE__ */ l(
                "input",
                {
                  type: "file",
                  accept: "image/*,video/*",
                  multiple: !0,
                  hidden: !0,
                  onChange: (e) => {
                    e.target.files && be(e.target.files), e.target.value = "";
                  }
                }
              ),
              z.length + R.length > 0 && /* @__PURE__ */ u("span", { className: "markbot__thumbs markbot__thumbs--grid", children: [
                R.map((e) => /* @__PURE__ */ u("span", { className: "markbot__thumb-wrap is-video", children: [
                  /* @__PURE__ */ l("video", { className: "markbot__thumb", src: `${e.url}#t=0.1`, muted: !0, preload: "metadata" }),
                  /* @__PURE__ */ l(
                    "button",
                    {
                      type: "button",
                      className: "markbot__thumb-remove",
                      "aria-label": `Remove ${e.name}`,
                      onClick: (t) => {
                        t.preventDefault(), t.stopPropagation(), URL.revokeObjectURL(e.url), te((n) => n.filter((s) => s.id !== e.id)), P(null);
                      },
                      children: "×"
                    }
                  )
                ] }, e.id)),
                z.map((e, t) => /* @__PURE__ */ u("span", { className: "markbot__thumb-wrap", children: [
                  /* @__PURE__ */ l("img", { className: "markbot__thumb", src: e, alt: `Attached image ${t + 1}` }),
                  /* @__PURE__ */ l(
                    "button",
                    {
                      type: "button",
                      className: "markbot__thumb-remove",
                      "aria-label": `Remove image ${t + 1}`,
                      onClick: (n) => {
                        n.preventDefault(), n.stopPropagation(), ee((s) => s.filter((i, h) => h !== t)), P(null);
                      },
                      children: "×"
                    }
                  )
                ] }, t))
              ] }),
              /* @__PURE__ */ l("span", { className: "markbot__dropzone-text", children: ze ? "Release to attach" : z.length + R.length === 0 ? "Drop an image or video here, paste, or click to choose" : z.length + R.length < ye ? "Drop more, or click to add" : "File limit reached" }),
              Pe && /* @__PURE__ */ l("span", { className: `markbot__attach-note${Pe.error ? " is-error" : ""}`, children: Pe.text }),
              so && /* @__PURE__ */ l("span", { className: "markbot__attach-note", children: "Copied to clipboard" })
            ] }),
            c && /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                "aria-expanded": Ae,
                className: `markbot__tweak${Ae ? " is-on" : ""}`,
                onClick: () => de((e) => !e),
                children: [
                  /* @__PURE__ */ l("span", { children: "Tweak" }),
                  /* @__PURE__ */ l("svg", { className: "markbot__caret", width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true", children: /* @__PURE__ */ l("path", { d: "M3 5.25 L7 9.25 L11 5.25", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" }) })
                ]
              }
            ),
            c && Ae && /* @__PURE__ */ u("div", { className: "markbot__sliders", children: [
              /* @__PURE__ */ u("div", { className: "markbot__scale", children: [
                /* @__PURE__ */ l("span", { className: "markbot__scale-label", children: "scale" }),
                /* @__PURE__ */ l("div", { className: "markbot__scale-steps", children: Oo.map((e) => /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    className: e === Te ? "is-on" : void 0,
                    "aria-pressed": e === Te,
                    onClick: () => vo(e),
                    children: [
                      e,
                      "x"
                    ]
                  },
                  e
                )) })
              ] }),
              qo(c) && /* @__PURE__ */ u(st, { children: [
                /* @__PURE__ */ u("div", { className: "markbot__font-row", children: [
                  /* @__PURE__ */ l("label", { htmlFor: "markbot-element", children: /* @__PURE__ */ l("span", { children: "element" }) }),
                  /* @__PURE__ */ l(
                    "select",
                    {
                      id: "markbot-element",
                      value: io,
                      onChange: (e) => Eo(e.target.value),
                      children: (dt.includes(I.current) ? dt : [I.current, ...dt]).map((e) => /* @__PURE__ */ u("option", { value: e, children: [
                        "<",
                        e,
                        ">",
                        e === I.current ? " — in the source" : ""
                      ] }, e))
                    }
                  )
                ] }),
                /* @__PURE__ */ u("div", { className: "markbot__font-row", children: [
                  /* @__PURE__ */ l("label", { htmlFor: "markbot-font", children: /* @__PURE__ */ l("span", { children: Ce.fontFamily }) }),
                  /* @__PURE__ */ u(
                    "select",
                    {
                      id: "markbot-font",
                      value: wt,
                      onChange: (e) => yo(e.target.value),
                      children: [
                        /* @__PURE__ */ u("option", { value: "", children: [
                          "Unchanged — ",
                          re.current.fontFamily ?? "inherit"
                        ] }),
                        /* @__PURE__ */ l("optgroup", { label: "On the site", children: no.map((e) => /* @__PURE__ */ u("option", { value: `var(${e.token})`, children: [
                          e.label,
                          " (",
                          e.note,
                          ")"
                        ] }, e.token)) }),
                        /* @__PURE__ */ l("optgroup", { label: "Try out — not installed on the site", children: Fo.map((e) => /* @__PURE__ */ u("option", { value: Wo(e.family), children: [
                          e.label,
                          " (variable)"
                        ] }, e.family)) })
                      ]
                    }
                  )
                ] }),
                ct.map((e) => {
                  const t = xt[e] ?? 0, n = ao[e] ?? { min: 0, max: 100, step: 1 };
                  return /* @__PURE__ */ u("div", { className: "markbot__slider-row", children: [
                    /* @__PURE__ */ u("label", { children: [
                      /* @__PURE__ */ l("span", { children: Ce[e] }),
                      /* @__PURE__ */ l("span", { children: Se(e, t) })
                    ] }),
                    /* @__PURE__ */ l(
                      "input",
                      {
                        type: "range",
                        min: n.min,
                        max: n.max,
                        step: n.step,
                        value: t,
                        onChange: (s) => ko(e, parseFloat(s.target.value))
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
    Ye && !c && !y && it.length > 0 && /* @__PURE__ */ u("div", { className: "markbot__markers", children: [
      /* @__PURE__ */ l("svg", { className: "markbot__markers-svg", children: it.map((e) => /* @__PURE__ */ l(
        "line",
        {
          className: rt.has(e.id) ? "is-copied" : void 0,
          x1: e.dotX,
          y1: e.dotY,
          x2: e.labelX,
          y2: e.labelY + 10
        },
        e.id
      )) }),
      it.map((e) => {
        const t = rt.has(e.id), n = (s) => {
          s.stopPropagation();
          const i = S.find((h) => h.id === e.id);
          i && Dt(i);
        };
        return /* @__PURE__ */ u("div", { children: [
          e.isRegion && /* @__PURE__ */ l(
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
          /* @__PURE__ */ l(
            "button",
            {
              type: "button",
              className: `markbot__marker-dot${t ? " is-copied" : ""}`,
              style: { top: e.dotY, left: e.dotX },
              onClick: n,
              "aria-label": `Reopen note: ${e.text}`
            }
          ),
          /* @__PURE__ */ l(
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
const tn = '.markbot{position:fixed;inset:auto;z-index:2147483647;font-family:ui-sans-serif,system-ui,sans-serif;font-size:13px;color:#1a1a1a}.markbot__bar{position:fixed;bottom:20px;right:20px;z-index:1;display:flex;flex-direction:column;align-items:stretch;gap:4px;padding:5px;background:#ffffffd1;backdrop-filter:blur(20px) saturate(180%);-webkit-backdrop-filter:blur(20px) saturate(180%);border:1px solid rgba(0,0,0,.08);border-top-color:#ffffffb3;border-radius:26px;box-shadow:0 6px 24px #0000002e}.markbot__bar-row{display:flex;align-items:center;gap:6px}.markbot__bar-divider{width:1px;height:22px;flex-shrink:0;background:#00000017}.markbot__modes{position:relative;display:flex;padding:2px;background:#0000000f;border-radius:999px}.markbot__seg-indicator{position:absolute;top:2px;bottom:2px;left:0;border-radius:999px;background:#1a1a1a;transition:transform .28s cubic-bezier(.34,1.56,.64,1),width .28s cubic-bezier(.34,1.56,.64,1);z-index:0}.markbot__mode{position:relative;z-index:1;padding:6px 14px;border:none;border-radius:999px;background:none;color:#52525b;font:inherit;font-weight:600;cursor:pointer;transition:color .15s ease-out}.markbot__mode.is-active{color:#fff}.markbot__phone-toggle{position:relative;display:grid;place-items:center;width:32px;height:32px;padding:0;border:none;border-radius:999px;background:#0000000f;color:#52525b;cursor:pointer;transition:background .15s ease-out,color .15s ease-out}.markbot__hint{position:absolute;bottom:calc(100% + 6px);left:50%;translate:-50% 0;padding:2px 6px;background:#1e1e20eb;color:#d4d4d8;font-size:10px;font-weight:600;letter-spacing:.02em;border-radius:5px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .12s ease-out}.markbot__phone-toggle:hover .markbot__hint,.markbot__mode:hover .markbot__hint{opacity:1}.markbot__phone-toggle svg{width:16px;height:16px}.markbot__phone-toggle:hover{background:#0000001a}.markbot__phone-toggle.is-active{background:#09f;color:#fff}@media(prefers-reduced-motion:reduce){.markbot__seg-indicator{transition:none}}.markbot__grip{display:grid;place-items:center;width:22px;height:28px;flex-shrink:0;padding:0;border:0;background:none;color:#0000004d;cursor:grab;touch-action:none}.markbot__grip:active{cursor:grabbing;color:#0000008c}.markbot__grip svg{width:16px;height:16px}.markbot__markers{position:fixed;inset:0;z-index:1;pointer-events:none}.markbot__markers-svg{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}.markbot__markers-svg line{stroke:#09f;stroke-width:1.5;stroke-dasharray:3 3}.markbot__markers-svg line.is-copied{stroke:#16a34a}.markbot__marker-dot{position:fixed;width:8px;height:8px;margin:-4px 0 0 -4px;padding:0;background:#09f;border:2px solid #fff;border-radius:50%;box-shadow:0 1px 4px #00000059;pointer-events:auto;cursor:pointer}.markbot__marker-dot:hover{transform:scale(1.25)}.markbot__marker-dot.is-copied{background:#16a34a}.markbot__marker-region{position:fixed;padding:0;background:#0099ff0d;border:1.5px dashed #0099ff;border-radius:2px;pointer-events:auto;cursor:pointer}.markbot__marker-region.is-copied{background:#16a34a0d;border-color:#16a34a}.markbot__marker-label{position:fixed;max-width:200px;padding:6px 8px;background:#fffffff7;border:1px solid #0099ff;border-radius:6px;box-shadow:0 4px 14px #0000002e;font-size:11px;line-height:1.35;color:#1a1a1a;text-align:left;font-family:inherit;pointer-events:auto;cursor:pointer}.markbot__marker-label:hover{border-color:#07c}.markbot__marker-label.is-copied{border-color:#16a34a}.markbot__notes-btn{position:relative;padding:6px 14px;border:none;border-radius:999px;background:none;color:#1a1a1a;font:inherit;font-weight:600;cursor:pointer}.markbot__notes-btn:hover{background:#0000000f}.markbot__badge{position:absolute;top:-2px;right:-2px;min-width:17px;height:17px;padding:0 4px;display:inline-flex;align-items:center;justify-content:center;background:#e5484d;color:#fff;border-radius:999px;font-size:11px;font-weight:700;line-height:1}.markbot__notes-dropdown{width:320px;max-height:60vh;display:flex;flex-direction:column;overflow:hidden;border-radius:20px 20px 0 0;animation:markbot-popover-in .18s cubic-bezier(.34,1.56,.64,1)}.markbot__bar-divider--h{height:1px;width:100%;flex-shrink:0;background:#00000017}.markbot__frame-backdrop{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#2a2a2e}.markbot__frame-bar{display:flex;align-items:center;gap:12px;color:#e4e4e7;font-weight:600}.markbot__frame-bar button{width:24px;height:24px;border:none;border-radius:50%;background:#ffffff1f;color:#fff;font-size:16px;line-height:1;cursor:pointer}.markbot__frame-fit{flex-shrink:0;overflow:hidden;border-radius:12px;box-shadow:0 20px 60px #00000073}.markbot__frame-stage{transform-origin:top left;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 20px 60px #00000073;flex-shrink:0}.markbot__frame-stage iframe{width:100%;height:100%;border:0;display:block}.markbot__highlight{position:fixed;z-index:50;pointer-events:none;border:2px solid #0099ff;background:#0099ff14;border-radius:2px;transition:none}.markbot__popover{position:fixed;z-index:100;width:280px;max-height:80vh;overflow-y:auto;background:#fff;border:1px solid #d0d0d0;border-radius:10px;box-shadow:0 8px 30px #0003;padding:14px;transform-origin:top left;animation:markbot-popover-in .22s cubic-bezier(.34,1.56,.64,1)}.markbot__popover{cursor:grab}.markbot__popover.is-moving,.markbot__popover.is-moving *{cursor:grabbing;user-select:none}@keyframes markbot-popover-in{0%{opacity:0;transform:scale(.94) translateY(-4px)}to{opacity:1;transform:scale(1) translateY(0)}}@media(prefers-reduced-motion:reduce){.markbot__popover{animation:markbot-popover-fade .15s ease-out}@keyframes markbot-popover-fade{0%{opacity:0}to{opacity:1}}}.markbot__font-row{margin-bottom:10px}.markbot__font-row label{display:block;font-size:12px;color:#444;margin-bottom:3px}.markbot__font-row select{width:100%;box-sizing:border-box;padding:5px 6px;font:inherit;font-size:12px;color:#18181b;background:#fff;border:1px solid #d0d0d0;border-radius:6px;cursor:pointer}.markbot__font-row select:focus-visible{outline:2px solid #0099ff;outline-offset:1px}.markbot__existing{list-style:none;margin:0 0 8px;padding:0;display:flex;flex-direction:column;gap:4px}.markbot__existing li{display:flex;align-items:flex-start;gap:6px;padding:6px 8px;background:#f4f4f5;border-radius:6px;font-size:12px;line-height:1.35}.markbot__existing li span{flex:1}.markbot__existing li em{color:#6b7280}.markbot__existing li button{flex-shrink:0;width:16px;height:16px;border:none;border-radius:50%;background:none;color:#9ca3af;font-size:13px;line-height:1;cursor:pointer}.markbot__existing li button:hover{background:#e5484d;color:#fff}.markbot__tweak{display:flex;align-items:center;justify-content:space-between;width:100%;margin-top:10px;padding:0;border:none;background:none;color:#18181b;font:inherit;font-size:12px;font-weight:600;cursor:pointer}.markbot__caret{flex-shrink:0;color:#b4b4ba;transition:transform .24s cubic-bezier(.34,1.56,.64,1),color .15s ease-out}.markbot__tweak:hover .markbot__caret{color:#8e8e95}.markbot__tweak.is-on .markbot__caret{transform:rotate(180deg)}.markbot__tweak:focus-visible{outline:2px solid #0099ff;outline-offset:3px;border-radius:999px}.markbot__sliders{margin-top:10px;padding-top:10px;border-top:1px solid #e4e4e7}.markbot__comment{overflow:hidden;resize:none;width:100%;box-sizing:border-box;min-height:56px;resize:vertical;font:inherit;padding:6px 8px;border:1px solid #d0d0d0;border-radius:6px;margin-bottom:10px}.markbot__scope-toggle{display:flex;align-items:center;flex-wrap:wrap;gap:4px;margin-bottom:10px;font-size:12px;color:#444;cursor:pointer}.markbot__scope-toggle input{cursor:pointer}.markbot__scope-toggle-context{color:#999}.markbot__scope-badge{color:#09f;font-style:normal;font-weight:600}.markbot__slider-row{margin-bottom:8px}.markbot__slider-row label{display:flex;justify-content:space-between;font-size:12px;color:#444;margin-bottom:2px}.markbot__slider-row input[type=range]{width:100%}.markbot__save{width:100%;margin-top:6px;padding:8px;border-radius:999px;font:inherit;font-weight:600;cursor:pointer;background:#1a1a1a;color:#fff;border:none}.markbot__save:disabled{background:#c4c4c8;cursor:not-allowed}.markbot__scale{display:flex;align-items:center;gap:8px;margin-bottom:10px}.markbot__scale-label{font-size:12px;color:#444}.markbot__scale-steps{display:flex;gap:4px;margin-left:auto}.markbot__scale-steps button{padding:4px 8px;font:inherit;font-size:12px;font-variant-numeric:tabular-nums;color:#18181b;background:#fff;border:1px solid #d0d0d0;border-radius:999px;cursor:pointer}.markbot__scale-steps button:hover{border-color:#a1a1aa}.markbot__scale-steps button.is-on{color:#fff;background:#18181b;border-color:#18181b}.markbot__scale-steps button:focus-visible{outline:2px solid #0099ff;outline-offset:1px}.markbot__tray-hint{margin:0;padding:8px 16px;background:#f0f8ff;border-bottom:1px solid #eee;font-size:11px;color:#07c}.markbot__tray-tabs{display:flex;gap:2px;padding:8px 16px 0;overflow-x:auto;border-bottom:1px solid #eee;scrollbar-width:none}.markbot__tray-tabs::-webkit-scrollbar{display:none}.markbot__tray-tab{flex-shrink:0;padding:6px 10px 8px;border:none;border-bottom:2px solid transparent;background:none;color:#888;font:inherit;font-size:12px;font-weight:600;cursor:pointer;transition:color .15s ease-out,border-color .2s cubic-bezier(.34,1.56,.64,1)}.markbot__tray-tab:hover{color:#52525b}.markbot__tray-tab.is-active{color:#1a1a1a;border-bottom-color:#09f}@media(prefers-reduced-motion:reduce){.markbot__tray-tab{transition:none}}.markbot__tray-list{flex:1;overflow-y:auto;padding:8px 16px}.markbot__tray-group h3{font-size:12px;color:#888;text-transform:uppercase;letter-spacing:.04em;margin:14px 0 6px}.markbot__tray-item{position:relative;padding:10px 28px 10px 10px;margin-bottom:8px;background:#f8f9fb;border-radius:8px;border:1px solid #eee;transition:background .2s ease-out,border-color .2s ease-out}.markbot__tray-item.is-copied{background:#f0fdf4;border-color:transparent}.markbot__tray-item.is-copied .markbot__tray-item-comment{color:#166534}.markbot__tray-item.is-reopenable{cursor:pointer}.markbot__tray-item.is-reopenable:hover{border-color:#09f}.markbot__tray-item-comment{font-size:13px;margin-bottom:0}.markbot__tray-item-delete{position:absolute;top:8px;right:8px;background:none;border:none;color:#999;cursor:pointer;font-size:14px;line-height:1;padding:2px}.markbot__tray-item-delete:hover{color:#e63959}.markbot__tray-empty{color:#999;padding:20px 0;text-align:center}@media(max-width:640px){.markbot__bar{right:8px;left:8px;bottom:calc(8px + env(safe-area-inset-bottom));align-items:center}.markbot__bar-row--main{justify-content:center;width:100%}.markbot__mode,.markbot__notes-btn{padding:9px 14px}.markbot__grip{display:none}.markbot__popover{position:fixed!important;top:auto!important;right:8px!important;bottom:calc(64px + env(safe-area-inset-bottom))!important;left:8px!important;width:auto!important;max-width:none!important;max-height:60vh;overflow-y:auto}.markbot__notes-dropdown{width:100%}}.markbot__popover.is-dropping{outline:2px dashed #3b82f6;outline-offset:-2px;background-color:#f5f9ff}.markbot__dropzone{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;width:100%;min-height:96px;margin:10px 0 0;padding:12px;border:1.5px dashed #c4c4c8;border-radius:8px;background:#fafafa;font-size:12px;color:#6b7280;text-align:center;cursor:pointer;transition:border-color .12s ease-out,background-color .12s ease-out}.markbot__dropzone:hover{border-color:#9ca3af;color:#374151}.markbot__dropzone.is-over{border-color:#3b82f6;background:#eff6ff;color:#1d4ed8}.markbot__dropzone.has-images{border-style:solid;border-color:#d0d0d0}.markbot__attach-note{font-size:12px;color:#16a34a}.markbot__attach-note.is-error{color:#dc2626}.markbot__thumb-wrap{position:relative;display:inline-flex}.markbot__thumbs{position:relative;display:inline-flex;flex-wrap:wrap;gap:4px;margin-top:4px}.markbot__thumb{width:44px;height:44px;object-fit:cover;border:1px solid #d0d0d0;border-radius:5px;cursor:copy}.markbot__thumbs--grid{justify-content:center;gap:8px;margin-top:0}.markbot__dropzone .markbot__thumb{width:72px;height:72px;cursor:default}.markbot__thumb-remove{position:absolute;top:-5px;right:-5px;width:16px;height:16px;padding:0;border:none;border-radius:50%;background:#1f2937;color:#fff;font-size:12px;line-height:1;cursor:pointer}.markbot__thumb-remove:hover{background:#e5484d}.markbot__thumb-wrap.is-video:after{content:"";position:absolute;left:50%;top:50%;width:0;height:0;margin:-7px 0 0 -4px;border-style:solid;border-width:7px 0 7px 12px;border-color:transparent transparent transparent rgba(255,255,255,.95);filter:drop-shadow(0 0 3px rgba(0,0,0,.6));pointer-events:none}.markbot__thumb-wrap.is-video .markbot__thumb{background:#111}.markbot__thumb--missing{display:inline-flex;align-items:center;justify-content:center;font-size:10px;color:#9ca3af;text-align:center;line-height:1.2}.markbot__existing li .markbot__thumbs,.markbot__existing li .markbot__thumb-wrap{flex:none}', to = "markbot-style", oo = "markbot-root";
function on() {
  try {
    return process.env.NODE_ENV !== "production";
  } catch {
    return !0;
  }
}
function nn() {
  try {
    return new URLSearchParams(window.location.search).has("ds-preview");
  } catch {
    return !1;
  }
}
function ln({ enabled: o } = {}) {
  const a = o ?? on();
  return N(() => {
    if (!a || nn() || document.getElementById(oo)) return;
    const r = document.createElement("div");
    r.id = oo, document.body.appendChild(r);
    let d = document.getElementById(to), f = !1;
    d || (d = document.createElement("style"), d.id = to, d.textContent = tn, document.head.appendChild(d), f = !0);
    const x = Po(r);
    return x.render(/* @__PURE__ */ l(en, {})), () => {
      r.remove(), f && d?.remove(), setTimeout(() => x.unmount());
    };
  }, [a]), null;
}
export {
  ln as Markbot,
  ln as default
};
