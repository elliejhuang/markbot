"use client";
import { jsxs as p, Fragment as Q, jsx as a } from "react/jsx-runtime";
import { useState as g, useEffect as L, useRef as R, useLayoutEffect as jt, useMemo as Bo, useCallback as U } from "react";
import { createRoot as Uo } from "react-dom/client";
const bt = "markbot:annotations", Ht = 640, Xo = 1500, Vt = "markbot:barpos", mt = "markbot:popos", pt = [
  "fontSize",
  "fontWeight",
  "letterSpacing",
  "lineHeight"
], $e = {
  fontFamily: "font-family",
  fontSize: "font-size",
  fontWeight: "font-weight",
  letterSpacing: "letter-spacing",
  lineHeight: "line-height",
  scale: "scale"
}, jo = $e, Ho = [0.25, 0.5, 1, 2, 3], Kt = ["width", "max-width", "height", "margin-inline"], mo = [
  { token: "--font-serif", label: "Serif (display)", note: "Iowan / Palatino" },
  { token: "--font-sans", label: "Sans (UI)", note: "system stack" }
], Vo = [];
function Ko(o) {
  return `"${o}", ui-sans-serif, system-ui, sans-serif`;
}
const ut = ["h1", "h2", "h3", "h4", "p", "li", "strong", "em", "span", "div"];
function Gt(o, i) {
  const n = o.ownerDocument.createElement(i);
  for (const d of Array.from(o.attributes)) n.setAttribute(d.name, d.value);
  for (; o.firstChild; ) n.appendChild(o.firstChild);
  return o.replaceWith(n), n;
}
function J(o) {
  return o.tagName.toLowerCase();
}
function Zt(o) {
  return (o.split(",")[0] ?? "").replace(/["']/g, "").trim().toLowerCase();
}
function gt(o) {
  return (o.ownerDocument.defaultView ?? window).getComputedStyle(o);
}
function Go(o) {
  const i = Zt(gt(o).fontFamily), n = gt(o.ownerDocument.documentElement), d = mo.find(
    (u) => Zt(n.getPropertyValue(u.token)) === i
  );
  return d ? `var(${d.token})` : i || "inherit";
}
const _t = [
  { id: "phone", label: "Phone", width: 390, height: 844 },
  { id: "narrow", label: "Narrow", width: 1024, height: 768 },
  { id: "wide", label: "Wide", width: 1440, height: 900 }
], qt = "markbot:thumbs", ht = ["off", "one", "two"], Jt = {
  off: "Thumb zones off",
  one: "One thumb",
  two: "Two thumbs"
}, po = { risk: "#e5483f", stretch: "#fbbd2c", comfort: "#3a9b37" };
function Qt({ mode: o, visible: i }) {
  const { risk: n, stretch: d, comfort: u } = po;
  return /* @__PURE__ */ a(
    "svg",
    {
      className: `markbot__thumbzones${i ? " is-on" : ""}`,
      viewBox: "0 0 390 844",
      preserveAspectRatio: "none",
      "aria-hidden": "true",
      children: /* @__PURE__ */ p("g", { opacity: "0.3", children: [
        /* @__PURE__ */ a("rect", { width: "390", height: "844", fill: n }),
        o === "one" ? /* @__PURE__ */ p(Q, { children: [
          /* @__PURE__ */ a(
            "path",
            {
              fill: d,
              d: "M390 150 C260 185 80 330 0 525 L0 735 C35 790 75 825 125 844 L335 844 C362 822 380 805 390 792 Z"
            }
          ),
          /* @__PURE__ */ a(
            "path",
            {
              fill: u,
              d: "M390 468 C300 476 140 530 52 628 C8 678 18 752 88 794 C170 838 300 818 355 770 C374 754 386 742 390 734 Z"
            }
          )
        ] }) : /* @__PURE__ */ p(Q, { children: [
          /* @__PURE__ */ a("path", { fill: d, d: "M0 285 C110 245 280 245 390 285 L390 844 L0 844 Z" }),
          /* @__PURE__ */ a(
            "path",
            {
              fill: u,
              d: "M0 430 C95 440 175 530 178 640 C180 735 135 805 70 844 L0 844 Z"
            }
          ),
          /* @__PURE__ */ a(
            "path",
            {
              fill: u,
              d: "M390 430 C295 440 215 530 212 640 C210 735 255 805 320 844 L390 844 Z"
            }
          )
        ] })
      ] })
    }
  );
}
function Zo() {
  try {
    const o = localStorage.getItem(bt);
    return o ? JSON.parse(o).map((n) => ({
      ...n,
      viewport: n.viewport ?? null,
      allSizes: n.allSizes ?? !0
    })) : [];
  } catch {
    return [];
  }
}
function Ce(o) {
  try {
    localStorage.setItem(bt, JSON.stringify(o));
  } catch {
    try {
      localStorage.setItem(
        bt,
        JSON.stringify(o.map(({ images: i, ...n }) => n))
      );
    } catch {
    }
  }
}
const Se = 4, eo = 100 * 1024 * 1024, qo = /\.(mp4|mov|m4v|webm|ogv)$/i;
function to(o) {
  return o.type.startsWith("video/") || qo.test(o.name);
}
const Jo = "markbot-media", j = "videos";
function wt() {
  return new Promise((o, i) => {
    const n = indexedDB.open(Jo, 1);
    n.onupgradeneeded = () => n.result.createObjectStore(j), n.onsuccess = () => o(n.result), n.onerror = () => i(n.error);
  });
}
async function Qo(o, i) {
  const n = await wt();
  await new Promise((d, u) => {
    const k = n.transaction(j, "readwrite");
    k.objectStore(j).put(i, o), k.oncomplete = () => d(), k.onerror = () => u(k.error);
  }), n.close();
}
async function er(o) {
  try {
    const i = await wt(), n = await new Promise((d, u) => {
      const k = i.transaction(j).objectStore(j).get(o);
      k.onsuccess = () => d(k.result ?? null), k.onerror = () => u(k.error);
    });
    return i.close(), n;
  } catch {
    return null;
  }
}
function oo(o) {
  o.length !== 0 && wt().then((i) => {
    const n = i.transaction(j, "readwrite");
    o.forEach((d) => n.objectStore(j).delete(d)), n.oncomplete = () => i.close();
  }).catch(() => {
  });
}
function ro({ meta: o, className: i }) {
  const [n, d] = g(null), [u, k] = g(!1);
  return L(() => {
    let w = !1, m = null;
    return er(o.id).then((y) => {
      if (!w) {
        if (!y) {
          k(!0);
          return;
        }
        m = URL.createObjectURL(y), d(m);
      }
    }), () => {
      w = !0, m && URL.revokeObjectURL(m);
    };
  }, [o.id]), u ? /* @__PURE__ */ a("span", { className: "markbot__thumb markbot__thumb--missing", children: "video missing" }) : /* @__PURE__ */ a("span", { className: `markbot__thumb-wrap is-video${i ? ` ${i}` : ""}`, children: n && /* @__PURE__ */ a(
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
const uo = 1280;
function tr(o) {
  return new Promise((i, n) => {
    const d = URL.createObjectURL(o), u = new Image();
    u.onload = () => {
      const k = Math.min(1, uo / Math.max(u.naturalWidth, u.naturalHeight)), w = document.createElement("canvas");
      w.width = Math.max(1, Math.round(u.naturalWidth * k)), w.height = Math.max(1, Math.round(u.naturalHeight * k));
      const m = w.getContext("2d");
      if (!m) {
        URL.revokeObjectURL(d), n(new Error("no canvas"));
        return;
      }
      m.fillStyle = "#fff", m.fillRect(0, 0, w.width, w.height), m.drawImage(u, 0, 0, w.width, w.height), URL.revokeObjectURL(d), i(w.toDataURL("image/jpeg", 0.85));
    }, u.onerror = () => {
      URL.revokeObjectURL(d), n(new Error("not an image"));
    }, u.src = d;
  });
}
async function or(o) {
  try {
    const i = new Image();
    i.src = o, await i.decode();
    const n = document.createElement("canvas");
    n.width = i.naturalWidth, n.height = i.naturalHeight, n.getContext("2d")?.drawImage(i, 0, 0);
    const d = await new Promise((u) => n.toBlob(u, "image/png"));
    return d ? (await navigator.clipboard.write([new ClipboardItem({ "image/png": d })]), !0) : !1;
  } catch {
    return !1;
  }
}
async function rr(o) {
  try {
    const i = await Promise.all(
      o.map(async (l) => {
        const v = new Image();
        return v.src = l, await v.decode(), v;
      })
    ), n = Math.min(uo, Math.max(...i.map((l) => l.naturalWidth))), d = i.length > 1 ? 16 : 0, u = i.map((l) => Math.round(l.naturalHeight * Math.min(1, n / l.naturalWidth))), k = i.map((l) => Math.round(l.naturalWidth * Math.min(1, n / l.naturalWidth))), w = document.createElement("canvas");
    w.width = n, w.height = u.reduce((l, v) => l + v, 0) + d * (i.length - 1);
    const m = w.getContext("2d");
    if (!m) return null;
    m.fillStyle = "#fff", m.fillRect(0, 0, w.width, w.height);
    let y = 0;
    return i.forEach((l, v) => {
      m.drawImage(l, 0, y, k[v], u[v]), i.length > 1 && (m.fillStyle = "#1a1a1a", m.beginPath(), m.arc(26, y + 26, 16, 0, Math.PI * 2), m.fill(), m.fillStyle = "#fff", m.font = "600 18px system-ui, sans-serif", m.textAlign = "center", m.textBaseline = "middle", m.fillText(String(v + 1), 26, y + 27)), y += u[v] + d;
    }), await new Promise((l) => w.toBlob(l, "image/png"));
  } catch {
    return null;
  }
}
function ft(o) {
  const i = Array.from(o.dataTransfer?.types ?? []);
  return i.includes("Files") || i.includes("text/uri-list");
}
function Te(o, i) {
  return `${i}::${o.tag}.${o.classes.join(".")}::${o.textExcerpt}`;
}
function kt(o) {
  const i = o.tagName.toLowerCase(), n = Array.from(o.classList), d = (o.textContent ?? "").trim().slice(0, 60);
  let u = d;
  if (!u) {
    const m = o.getAttribute("alt") ?? o.querySelector("[alt]")?.getAttribute("alt") ?? null, y = o.getAttribute("aria-label");
    if (m)
      u = `alt:${m}`;
    else if (y)
      u = `aria-label:${y}`;
    else if (o.firstElementChild) {
      const l = o.firstElementChild, v = l.classList[0];
      u = v ? `${l.tagName.toLowerCase()}.${v}` : l.tagName.toLowerCase();
    }
  }
  let k = null;
  const w = n.length ? `${i}.${n.join(".")}` : i;
  try {
    const m = o.ownerDocument, y = Array.from(m.querySelectorAll(w)).filter(
      (l) => (l.textContent ?? "").trim().slice(0, 60) === d
    );
    y.length > 1 && (k = y.indexOf(o));
  } catch {
  }
  return {
    tag: i,
    classes: n,
    textExcerpt: k !== null ? `${u} [#${k + 1}]` : u
  };
}
function no(o, i) {
  const n = o.classes.length ? `${o.tag}.${o.classes.join(".")}` : o.tag, d = Te(o, i);
  try {
    return Array.from(document.querySelectorAll(n)).find((k) => Te(kt(k), i) === d) ?? null;
  } catch {
    return null;
  }
}
function ao(o) {
  const i = o.comment || (o.tagChange ? `element → <${o.tagChange.to}>` : "type change only");
  return i.length > 70 ? `${i.slice(0, 67)}...` : i;
}
function nr(o) {
  return Array.from(o.childNodes).some(
    (i) => i.nodeType === Node.TEXT_NODE && (i.textContent ?? "").trim().length > 0
  );
}
function Ne(o, i) {
  const n = gt(o);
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
function io(o, i) {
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
function ar(o, i, n) {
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
function ir(o) {
  const i = /* @__PURE__ */ new Map();
  return o.forEach((n) => {
    const d = i.get(n.page) ?? [];
    d.push(n), i.set(n.page, d);
  }), i;
}
function sr(o) {
  const i = o.classes.length ? `.${o.classes.join(".")}` : "";
  return `${o.tag}${i}`;
}
function xt(o) {
  if (!o.viewport) return null;
  const i = _t.find((n) => n.id === o.viewport)?.label ?? o.viewport;
  return o.allSizes ? `${i} (all sizes)` : `${i} only`;
}
function so(o, i) {
  const d = [`# Studio notes — ${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}`, ""], u = [];
  return ir(o).forEach((k, w) => {
    d.push(`## ${w}`), k.forEach((m) => {
      if (m.region) {
        const { width: l, height: v } = m.region;
        d.push(`- **drawn area** (${Math.round(l)}×${Math.round(v)})`);
      } else {
        const l = m.locator.textExcerpt ? ` ("${m.locator.textExcerpt}")` : "";
        d.push(`- **${sr(m.locator)}**${l}`);
      }
      const y = xt(m);
      if (y && d.push(`  Scope: ${y}`), m.comment && d.push(`  Comment: ${m.comment}`), m.videos?.length) {
        const l = m.videos.length;
        d.push(
          `  Video${l > 1 ? "s" : ""}: ${m.videos.map((v) => v.name).join(", ")} — attached to this note, shared separately`
        );
      }
      if (m.images?.length) {
        const l = m.images.length;
        if (i) {
          const v = m.images.map((z) => (u.push(z), `#${u.length}`));
          d.push(`  Image${l > 1 ? "s" : ""}: ${v.join(", ")} — attached to this paste`);
        } else
          d.push(`  Image${l > 1 ? "s" : ""}: ${l} attached to this note — pasted into the chat separately`);
      }
      m.tagChange && d.push(`  - element: <${m.tagChange.from}> → <${m.tagChange.to}>`), m.changes.forEach((l) => {
        d.push(`  - ${$e[l.property]}: ${l.before} → ${l.after}`);
      }), d.push("");
    });
  }), { markdown: d.join(`
`).trim() + `
`, images: u };
}
function lr() {
  const [o, i] = g("view"), [n, d] = g(null), [u, k] = g(() => {
    try {
      const e = localStorage.getItem(qt);
      return e === "one" || e === "two" ? e : "off";
    } catch {
      return "off";
    }
  }), w = () => {
    const e = ht[(ht.indexOf(u) + 1) % ht.length];
    k(e);
    try {
      localStorage.setItem(qt, e);
    } catch {
    }
  }, [m, y] = g(null), [l, v] = g(null), [z, ee] = g(null), [H, Me] = g(null), [te, vt] = g(null), [I, W] = g(/* @__PURE__ */ new Set()), [yt, me] = g({}), [ho, Re] = g({}), [Et, ze] = g(""), [De, Ae] = g(1), [fo, Pe] = g(""), [oe, pe] = g(""), [D, re] = g([]), [M, ne] = g([]), [Ie, Oe] = g(!1), [bo, Ct] = g(!1), [Fe, P] = g(null), [We, ue] = g(!1), [Ye, he] = g(!0), [Be, V] = g(!1), [C, ae] = g([]), [go, Ue] = g("idle"), [fe, Xe] = g(!1), [_o, St] = g(/* @__PURE__ */ new Set()), [be, Nt] = g(null), [T, ko] = g(1), [je, xo] = g(!1), [wo, vo] = g([]), [He, Lt] = g({ x: 0, y: 0 }), K = 12, $t = (e, t, r, c, s, f) => ({
    x: Math.min(
      Math.max(e, K - r),
      Math.max(K - r, window.innerWidth - s - K - r)
    ),
    y: Math.min(
      Math.max(t, K - c),
      Math.max(K - c, window.innerHeight - f - K - c)
    )
  }), yo = (e, t, r, c) => {
    const s = e.currentTarget;
    s.setPointerCapture(e.pointerId);
    const f = e.clientX, b = e.clientY, E = { ...t }, _ = s.parentElement?.getBoundingClientRect(), $ = (_?.left ?? 0) - E.x, N = (_?.top ?? 0) - E.y, A = _?.width ?? 0, Y = _?.height ?? 0, x = (B) => $t(
      E.x + (B.clientX - f),
      E.y + (B.clientY - b),
      $,
      N,
      A,
      Y
    ), de = (B) => r(x(B)), ye = (B) => {
      s.removeEventListener("pointermove", de), s.removeEventListener("pointerup", ye);
      const Ee = x(B);
      try {
        localStorage.setItem(c, JSON.stringify(Ee));
      } catch {
      }
    };
    s.addEventListener("pointermove", de), s.addEventListener("pointerup", ye);
  };
  L(() => {
    const e = document.querySelector(".markbot__bar")?.getBoundingClientRect();
    try {
      const t = localStorage.getItem(Vt);
      if (t && e) {
        const r = JSON.parse(t);
        Lt($t(r.x, r.y, e.left, e.top, e.width, e.height));
      }
    } catch {
    }
  }, []);
  const Eo = 280, ie = 8, [Ve, ge] = g(null), Ke = (e, t) => ({
    left: Math.min(Math.max(e, ie), Math.max(ie, window.innerWidth - Eo - ie)),
    // Only the handle has to stay reachable, not the whole panel.
    top: Math.min(Math.max(t, ie), Math.max(ie, window.innerHeight - 60))
  });
  L(() => {
    try {
      const e = localStorage.getItem(mt);
      if (e) {
        const t = JSON.parse(e);
        typeof t.left == "number" && typeof t.top == "number" && ge(Ke(t.left, t.top));
      }
    } catch {
    }
  }, []);
  const Tt = (e) => e instanceof Element && !!e.closest('textarea, input, select, button, a, label, video, img, [contenteditable="true"]'), Co = (e) => {
    if (e.button !== 0 || Tt(e.target) || window.innerWidth <= Ht) return;
    const t = e.currentTarget, r = t.getBoundingClientRect(), c = e.clientX, s = e.clientY, f = c - r.left, b = s - r.top;
    let E = !1;
    const h = (N) => Ke(N.clientX - f, N.clientY - b), _ = (N) => {
      if (!E) {
        if (Math.hypot(N.clientX - c, N.clientY - s) < 4) return;
        E = !0, t.setPointerCapture(N.pointerId), t.classList.add("is-moving");
      }
      window.getSelection()?.removeAllRanges(), ge(h(N));
    }, $ = (N) => {
      if (t.removeEventListener("pointermove", _), t.removeEventListener("pointerup", $), t.removeEventListener("pointercancel", $), t.classList.remove("is-moving"), !E) return;
      const A = h(N);
      ge(A);
      try {
        localStorage.setItem(mt, JSON.stringify(A));
      } catch {
      }
    };
    t.addEventListener("pointermove", _), t.addEventListener("pointerup", $), t.addEventListener("pointercancel", $);
  }, So = () => {
    ge(null);
    try {
      localStorage.removeItem(mt);
    } catch {
    }
  }, Ge = R(null), [Ze, Mt] = g(null), Rt = (e) => {
    const t = e?.querySelector(".is-active");
    return t ? { left: t.offsetLeft, width: t.offsetWidth } : null;
  };
  jt(() => {
    Mt(Rt(Ge.current));
  }, [o]), L(() => {
    const e = () => Mt(Rt(Ge.current));
    return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
  }, []);
  const se = R({}), O = R(""), G = R(null), zt = R(0), _e = R(
    null
  ), qe = R(!1), le = R(null), Dt = R(null), Je = R(null), Z = R(null), No = Bo(() => {
    if (!n) return "";
    const { pathname: e, search: t, hash: r } = window.location;
    return `${e}${t ? `${t}&` : "?"}ds-preview=1${r}`;
  }, [n !== null]), [Qe, Lo] = g(0), et = R([]);
  L(() => {
    ae(Zo());
  }, []), L(
    () => () => {
      le.current && clearTimeout(le.current);
    },
    []
  ), jt(() => {
    const e = Dt.current;
    e && (e.style.height = "auto", e.style.height = `${e.scrollHeight}px`);
  }, [oe, l]);
  const tt = (e) => e instanceof Element && !!e.closest("[data-markbot-ui]"), F = U(
    (e) => {
      const t = e.getBoundingClientRect();
      if (e.ownerDocument === document) return t;
      const r = Z.current;
      if (!r) return t;
      const c = r.getBoundingClientRect(), s = c.top + t.top * T, f = t.height * T;
      return {
        top: s,
        left: c.left + t.left * T,
        width: t.width * T,
        height: f,
        bottom: s + f
      };
    },
    [T]
  ), ot = U(
    (e, t, r) => {
      if (e === document) return { x: t, y: r };
      const c = Z.current;
      if (!c) return { x: t, y: r };
      const s = c.getBoundingClientRect();
      return { x: s.left + t * T, y: s.top + r * T };
    },
    [T]
  ), X = U((e, t) => {
    t.forEach((c) => {
      c === "scale" ? Kt.forEach((s) => e.style.removeProperty(s)) : e.style.removeProperty(jo[c]);
    });
    const r = O.current;
    r && J(e) !== r && Gt(e, r);
  }, []), ke = U(() => {
    v(null), Me(null), ee(null), W(/* @__PURE__ */ new Set()), me({}), Re({}), ze(""), Ae(1), Pe(""), pe(""), re([]), ne([]), P(null), ue(!1), he(!0), se.current = {}, O.current = "", G.current = null;
  }, []), rt = U(
    (e) => {
      l && l !== e && X(l, I);
      const t = {}, r = {}, c = {};
      pt.forEach((s) => {
        const f = Ne(e, s);
        t[s] = Le(s, f), r[s] = f, c[s] = io(s, f);
      }), t.fontFamily = Go(e), t.scale = "1x", se.current = t, O.current = J(e), G.current = kt(e), zt.current = e.getBoundingClientRect().width, W(/* @__PURE__ */ new Set()), me(r), Re(c), ze(""), Ae(1), Pe(J(e)), pe(""), re([]), ne([]), P(null), ue(!1), he(n !== "phone"), Me(null), v(e), ee(F(e)), y(null);
    },
    [l, I, X, F, n]
  ), nt = U(
    (e) => {
      l && X(l, I), G.current = null, O.current = "", W(/* @__PURE__ */ new Set()), pe(""), re([]), ne([]), P(null), ue(!1), he(n !== "phone"), v(null), Me({
        x: e.left + window.scrollX,
        y: e.top + window.scrollY,
        width: e.width,
        height: e.height
      }), ee(e), y(null);
    },
    [l, I, X, n]
  );
  L(() => {
    if (o !== "annotate") return;
    const e = 6, t = (h, _, $, N, A) => {
      const Y = ot(h, _, $), x = ot(h, N, A), de = Math.min(Y.y, x.y), ye = Math.min(Y.x, x.x), B = Math.abs(x.x - Y.x), Ee = Math.abs(x.y - Y.y);
      return { top: de, left: ye, width: B, height: Ee, bottom: de + Ee };
    }, r = (h) => {
      const _ = _e.current;
      if (_) {
        const $ = t(_.doc, _.startX, _.startY, h.clientX, h.clientY);
        ($.width > e || $.height > e) && (_.isDragging = !0, y(null), vt($));
        return;
      }
      if (tt(h.target)) {
        y(null);
        return;
      }
      y(F(h.target));
    }, c = (h) => {
      tt(h.target) || h.button !== 0 || (_e.current = {
        doc: h.currentTarget,
        startX: h.clientX,
        startY: h.clientY,
        isDragging: !1
      });
    }, s = (h) => {
      const _ = _e.current;
      _e.current = null, vt(null), !(!_ || !_.isDragging) && (h.preventDefault(), h.stopImmediatePropagation(), qe.current = !0, nt(t(_.doc, _.startX, _.startY, h.clientX, h.clientY)));
    }, f = (h) => {
      if (tt(h.target)) return;
      if (h.preventDefault(), h.stopImmediatePropagation(), qe.current) {
        qe.current = !1;
        return;
      }
      const _ = h.target, $ = h.altKey && _.parentElement ? _.parentElement : _;
      rt($);
    }, b = [document], E = n ? Z.current?.contentDocument : null;
    return E && b.push(E), b.forEach((h) => {
      h.addEventListener("mousemove", r, !0), h.addEventListener("mousedown", c, !0), h.addEventListener("mouseup", s, !0), h.addEventListener("click", f, !0);
    }), () => {
      b.forEach((h) => {
        h.removeEventListener("mousemove", r, !0), h.removeEventListener("mousedown", c, !0), h.removeEventListener("mouseup", s, !0), h.removeEventListener("click", f, !0);
      });
    };
  }, [o, rt, nt, F, ot, n, Qe]), L(() => {
    if (o !== "annotate") return;
    const e = n ? Z.current?.contentDocument : null;
    return document.documentElement.style.cursor = "crosshair", e && (e.documentElement.style.cursor = "crosshair"), () => {
      document.documentElement.style.cursor = "", e && (e.documentElement.style.cursor = "");
    };
  }, [o, n, Qe]), L(() => {
    if (!l) return;
    const e = () => ee(F(l)), t = new ResizeObserver(e);
    t.observe(l), window.addEventListener("scroll", e, { passive: !0, capture: !0 }), window.addEventListener("resize", e);
    const r = l.ownerDocument.defaultView;
    return r && r !== window && r.addEventListener("scroll", e, { passive: !0, capture: !0 }), () => {
      t.disconnect(), window.removeEventListener("scroll", e, !0), window.removeEventListener("resize", e), r && r !== window && r.removeEventListener("scroll", e, !0);
    };
  }, [l, F]), L(() => {
    if (!n) return;
    const e = _t.find((r) => r.id === n);
    if (!e) return;
    const t = () => {
      const r = window.innerWidth - 64, c = window.innerHeight - 128;
      ko(Math.min(1, r / e.width, c / e.height));
    };
    return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
  }, [n]), L(() => {
    const e = (t) => {
      t.key !== "Escape" || t.repeat || (t.preventDefault(), t.stopImmediatePropagation(), at(o === "view" ? "annotate" : "view"));
    };
    return window.addEventListener("keydown", e, !0), () => window.removeEventListener("keydown", e, !0);
  }), L(() => {
    const e = (t) => {
      if (t.key.toLowerCase() !== "c" || t.ctrlKey || t.metaKey || t.altKey) return;
      const r = document.activeElement;
      r instanceof HTMLElement && (r.tagName === "INPUT" || r.tagName === "TEXTAREA" || r.isContentEditable) || xo((s) => !s);
    };
    return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
  }, []), L(() => {
    if (!z) return;
    const e = (t) => {
      Array.from(t.dataTransfer?.types ?? []).includes("Files") && t.preventDefault();
    };
    return window.addEventListener("dragover", e), window.addEventListener("drop", e), () => {
      window.removeEventListener("dragover", e), window.removeEventListener("drop", e);
    };
  }, [z]), L(() => {
    const e = (c) => {
      if (c.key !== "Tab" || c.ctrlKey || c.metaKey || c.altKey) return;
      const s = c.target?.ownerDocument ?? document, f = s.activeElement, b = ["text", "search", "email", "url", "tel", "password", "number", ""];
      f instanceof (s.defaultView?.HTMLElement ?? HTMLElement) && (f.tagName === "TEXTAREA" || f.isContentEditable || f.tagName === "INPUT" && b.includes(f.type)) || (c.preventDefault(), c.stopPropagation(), f instanceof HTMLElement && f !== s.body && f.blur(), d((h) => h === "phone" ? null : "phone"));
    }, t = [document], r = n ? Z.current?.contentDocument : null;
    return r && t.push(r), t.forEach((c) => c.addEventListener("keydown", e, !0)), () => t.forEach((c) => c.removeEventListener("keydown", e, !0));
  }, [n, Qe]), L(() => {
    if (!je) {
      et.current = [];
      return;
    }
    const e = window.location.pathname;
    et.current = C.filter((s) => s.page === e && (s.allSizes || s.viewport === n)).map((s) => {
      if (s.region) return { id: s.id, text: ao(s), region: s.region };
      const f = no(s.locator, e);
      return f ? { id: s.id, text: ao(s), el: f } : null;
    }).filter(
      (s) => s !== null
    );
    let t = 0;
    const r = () => {
      vo(
        et.current.map((s) => ({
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
  }, [je, C, n, F]);
  const $o = (e, t) => {
    l && (W((r) => new Set(r).add(e)), ar(l, e, t), me((r) => ({ ...r, [e]: t })));
  }, To = (e) => {
    if (!l) return;
    if (Ae(e), e === 1) {
      Kt.forEach((r) => l.style.removeProperty(r)), W((r) => {
        const c = new Set(r);
        return c.delete("scale"), c;
      });
      return;
    }
    const t = zt.current * e;
    l.style.width = `${Math.round(t)}px`, l.style.maxWidth = "none", l.style.height = "auto", l.style.marginInline = "auto", W((r) => new Set(r).add("scale"));
  }, Mo = (e) => {
    l && (ze(e), e ? (l.style.fontFamily = e, W((t) => new Set(t).add("fontFamily"))) : (l.style.removeProperty("font-family"), W((t) => {
      const r = new Set(t);
      return r.delete("fontFamily"), r;
    })));
  }, Ro = (e) => {
    if (!l || e === J(l)) return;
    const t = Gt(l, e);
    Pe(e), v(t), ee(F(t));
    const r = {}, c = {};
    pt.forEach((s) => {
      const f = Ne(t, s);
      r[s] = f, c[s] = io(s, f);
    }), me(r), Re(c);
  }, zo = U(() => {
    l && X(l, I), ke();
  }, [l, I, X, ke]), xe = async (e) => {
    const t = Array.from(e), r = (x) => x.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|avif|bmp|svg)$/i.test(x.name), c = t.filter(r), s = t.filter((x) => !r(x) && to(x));
    if (c.length + s.length === 0) {
      P({ text: "That isn't an image or video file.", error: !0 });
      return;
    }
    let f = Se - D.length - M.length;
    if (f <= 0) {
      P({ text: `Up to ${Se} files per note.`, error: !0 });
      return;
    }
    let b = 0, E = 0, h = null;
    const _ = c.slice(0, f);
    f -= _.length;
    const N = (await Promise.all(_.map((x) => tr(x).catch(() => null)))).filter((x) => !!x);
    N.length < _.length && (h = "Couldn't read that image (try a PNG or JPEG)."), N.length && (re((x) => [...x, ...N].slice(0, Se)), b = N.length);
    const A = [];
    for (const x of s.slice(0, Math.max(0, f))) {
      if (x.size > eo) {
        h = `${x.name} is over ${eo / 1024 / 1024}MB.`;
        continue;
      }
      A.push({
        id: crypto.randomUUID(),
        name: x.name,
        type: x.type || "video/mp4",
        size: x.size,
        blob: x,
        url: URL.createObjectURL(x)
      });
    }
    if (A.length && (ne((x) => [...x, ...A]), E = A.length), b + E === 0) {
      P({ text: h ?? "Couldn't attach that file.", error: !0 });
      return;
    }
    const Y = [
      b ? `${b} image${b > 1 ? "s" : ""}` : null,
      E ? `${E} video${E > 1 ? "s" : ""}` : null
    ].filter(Boolean);
    P({ text: `${Y.join(" and ")} attached${h ? ` — ${h}` : ""}`, error: !1 });
  }, Do = async (e) => {
    try {
      const r = await (await fetch(e)).blob();
      await xe([new File([r], "dropped-image", { type: r.type || "image/png" })]);
    } catch {
      P({ text: "Couldn't fetch that image — save it and drop the file instead.", error: !0 });
    }
  }, At = async (e) => {
    await or(e) && (Ct(!0), setTimeout(() => Ct(!1), 1400));
  }, Pt = () => {
    if (M.forEach((b) => void Qo(b.id, b.blob)), H) {
      const b = [
        ...C,
        {
          id: crypto.randomUUID(),
          page: window.location.pathname,
          locator: { tag: "region", classes: [], textExcerpt: "" },
          region: H,
          comment: oe,
          ...D.length > 0 && { images: D },
          ...M.length > 0 && {
            videos: M.map(({ id: E, name: h, type: _, size: $ }) => ({ id: E, name: h, type: _, size: $ }))
          },
          changes: [],
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          viewport: n,
          allSizes: Ye
        }
      ];
      ae(b), Ce(b), ke();
      return;
    }
    if (!l) return;
    const e = window.location.pathname, t = G.current ?? kt(l), r = O.current, c = J(l), s = Array.from(I).map((b) => b === "fontFamily" ? {
      property: b,
      before: se.current.fontFamily ?? "inherit",
      after: Et
    } : b === "scale" ? { property: b, before: "1x", after: `${De}x` } : {
      property: b,
      before: se.current[b] ?? Le(b, Ne(l, b)),
      after: Le(b, yt[b] ?? Ne(l, b))
    }), f = [
      ...C,
      {
        id: crypto.randomUUID(),
        page: e,
        locator: t,
        comment: oe,
        ...D.length > 0 && { images: D },
        ...M.length > 0 && {
          videos: M.map(({ id: b, name: E, type: h, size: _ }) => ({ id: b, name: E, type: h, size: _ }))
        },
        changes: s,
        ...c !== r && { tagChange: { from: r, to: c } },
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        viewport: n,
        allSizes: Ye
      }
    ];
    ae(f), Ce(f), X(l, I), ke();
  }, It = (e) => {
    ae((t) => {
      oo(t.find((c) => c.id === e)?.videos?.map((c) => c.id) ?? []);
      const r = t.filter((c) => c.id !== e);
      return Ce(r), r;
    });
  }, Ao = () => {
    oo(C.flatMap((e) => e.videos?.map((t) => t.id) ?? [])), ae([]), Ce([]), Xe(!1);
  }, Ot = (e) => {
    if (e.page !== window.location.pathname) return;
    if (e.region) {
      nt({
        top: e.region.y - window.scrollY,
        left: e.region.x - window.scrollX,
        width: e.region.width,
        height: e.region.height,
        bottom: e.region.y - window.scrollY + e.region.height
      }), V(!1);
      return;
    }
    const t = no(e.locator, e.page);
    t && (rt(t), V(!1));
  };
  L(() => {
    Xe(!1), St(/* @__PURE__ */ new Set());
  }, [C]), L(() => {
    if (!Be) return;
    const e = (t) => {
      Je.current && !Je.current.contains(t.target) && V(!1);
    };
    return document.addEventListener("mousedown", e, !0), () => document.removeEventListener("mousedown", e, !0);
  }, [Be]);
  const Po = U(async () => {
    le.current && clearTimeout(le.current);
    try {
      let e = !1;
      const t = so(C, !0);
      if (t.images.length && typeof ClipboardItem < "u") {
        const r = await rr(t.images);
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
      e || await navigator.clipboard.writeText(so(C, !1).markdown), Ue("idle"), Xe(!0), St(new Set(C.map((r) => r.id)));
    } catch {
      Ue("failed"), le.current = setTimeout(() => Ue("idle"), Xo);
    }
  }, [C]), Io = () => {
    V(!0), fe ? Ao() : Po();
  }, at = (e) => {
    e !== o && ((l || H) && zo(), y(null), i(e));
  }, Oo = !!l && J(l) !== O.current, Ft = oe.trim().length > 0 || D.length > 0 || M.length > 0 || I.size > 0 || Oo, it = l && G.current ? (() => {
    const e = window.location.pathname, t = Te(G.current, e);
    return C.filter((r) => r.page === e && Te(r.locator, e) === t);
  })() : [], S = _t.find((e) => e.id === n) ?? null, st = C.filter((e) => e.allSizes || e.viewport === n), Wt = C.length - st.length, Yt = window.location.pathname, ce = /* @__PURE__ */ new Map();
  st.forEach((e) => {
    const t = new Date(e.createdAt).getTime();
    t > (ce.get(e.page) ?? -1 / 0) && ce.set(e.page, t);
  });
  const we = Array.from(ce.keys()).sort(
    (e, t) => (ce.get(t) ?? 0) - (ce.get(e) ?? 0)
  ), q = be && (be === "__all__" || we.includes(be)) ? be : we.includes(Yt) ? Yt : "__all__", Bt = [...st].sort(
    (e, t) => new Date(t.createdAt).getTime() - new Date(e.createdAt).getTime()
  ), Ut = q === "__all__" ? Bt : Bt.filter((e) => e.page === q), lt = fe ? _o : /* @__PURE__ */ new Set(), Fo = go === "failed" ? "Couldn't copy" : fe ? "Clear" : "Copy brief", Wo = 200, ve = 60, ct = 6, Yo = wo.map((e) => {
    const t = e.rect.left, r = e.rect.top, c = Math.min(t + 18, window.innerWidth - 210), s = Math.min(Math.max(r, 8), window.innerHeight - 50);
    return { ...e, dotX: t, dotY: r, labelX: c, labelY: s };
  }), Xt = [], dt = [...Yo].sort((e, t) => e.labelY - t.labelY || e.labelX - t.labelX).map((e) => {
    let t = e.labelY, r = !0;
    for (; r; ) {
      r = !1;
      for (const s of Xt) {
        const f = Math.abs(s.labelX - e.labelX) < Wo, b = t < s.labelY + ve + ct && t + ve + ct > s.labelY;
        f && b && (t = s.labelY + ve + ct, r = !0);
      }
    }
    const c = { ...e, labelY: Math.min(t, window.innerHeight - ve - 8) };
    return Xt.push(c), c;
  });
  return /* @__PURE__ */ p("div", { "data-markbot-ui": !0, className: "markbot", children: [
    /* @__PURE__ */ p(
      "div",
      {
        className: "markbot__bar",
        style: { translate: `${He.x}px ${He.y}px` },
        ref: Je,
        onMouseLeave: () => V(!1),
        children: [
          Be && /* @__PURE__ */ p(Q, { children: [
            /* @__PURE__ */ p("div", { className: "markbot__notes-dropdown", children: [
              Wt > 0 && /* @__PURE__ */ p("p", { className: "markbot__tray-hint", children: [
                "Showing ",
                S ? S.label : "Web",
                " — ",
                Wt,
                " more saved for other sizes."
              ] }),
              we.length > 1 && /* @__PURE__ */ p("div", { className: "markbot__tray-tabs", role: "tablist", "aria-label": "Notes by page", children: [
                we.map((e) => /* @__PURE__ */ a(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": q === e,
                    className: `markbot__tray-tab${q === e ? " is-active" : ""}`,
                    onClick: () => Nt(e),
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
                    "aria-selected": q === "__all__",
                    className: `markbot__tray-tab${q === "__all__" ? " is-active" : ""}`,
                    onClick: () => Nt("__all__"),
                    children: "All"
                  }
                )
              ] }),
              /* @__PURE__ */ a("div", { className: "markbot__tray-list", children: C.length === 0 ? /* @__PURE__ */ a("p", { className: "markbot__tray-empty", children: "No notes yet — switch to Annotate and click something." }) : Ut.length === 0 ? /* @__PURE__ */ p("p", { className: "markbot__tray-empty", children: [
                "Nothing for ",
                S ? S.label : "Web",
                " yet."
              ] }) : Ut.map((e) => {
                const t = e.page === window.location.pathname, r = lt.has(e.id);
                return /* @__PURE__ */ p(
                  "div",
                  {
                    className: `markbot__tray-item${t ? " is-reopenable" : ""}${r ? " is-copied" : ""}`,
                    onClick: t ? () => Ot(e) : void 0,
                    title: t ? "Click to reopen this element's notes" : void 0,
                    children: [
                      /* @__PURE__ */ a(
                        "button",
                        {
                          type: "button",
                          className: "markbot__tray-item-delete",
                          onClick: (c) => {
                            c.stopPropagation(), It(e.id);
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
                      e.videos?.length ? /* @__PURE__ */ a("div", { className: "markbot__thumbs", children: e.videos.map((c) => /* @__PURE__ */ a(ro, { meta: c }, c.id)) }) : null,
                      e.images?.length ? /* @__PURE__ */ a("div", { className: "markbot__thumbs", children: e.images.map((c, s) => /* @__PURE__ */ a(
                        "img",
                        {
                          className: "markbot__thumb",
                          src: c,
                          alt: `Attached image ${s + 1}`,
                          title: "Click to copy this image",
                          onClick: (f) => {
                            f.stopPropagation(), At(c);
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
          /* @__PURE__ */ p("div", { className: "markbot__bar-row markbot__bar-row--main", children: [
            /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                className: "markbot__grip",
                "aria-label": "Move the studio toolbar",
                onPointerDown: (e) => yo(e, He, Lt, Vt),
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
            S?.id === "phone" && /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                className: `markbot__thumb-toggle${u !== "off" ? " is-active" : ""}`,
                onClick: w,
                "aria-label": `${Jt[u]}. Click to change.`,
                children: [
                  /* @__PURE__ */ a("svg", { viewBox: "0 0 32 32", fill: "none", "aria-hidden": "true", children: (u === "two" ? ["translate(10.5 8.5) rotate(25) scale(0.8)", "translate(21.5 8.5) rotate(-25) scale(0.8)"] : ["translate(14.5 6.5) rotate(-26)"]).map((e) => /* @__PURE__ */ p("g", { transform: e, opacity: u === "off" ? 0.6 : 1, children: [
                    /* @__PURE__ */ a(
                      "path",
                      {
                        d: "M-5.4 32 L-5 7 C-5 1 -3 -3.4 0.2 -3.4 C3.4 -3.4 5.2 1 5.4 7 L6 32 Z",
                        stroke: "currentColor",
                        strokeWidth: "2.4",
                        strokeLinejoin: "round",
                        fill: "currentColor",
                        fillOpacity: u === "off" ? 0 : 0.28
                      }
                    ),
                    /* @__PURE__ */ a(
                      "path",
                      {
                        d: "M-2.7 8V3.4a2.7 2.7 0 0 1 5.4 0V8",
                        stroke: "currentColor",
                        strokeWidth: "1.7",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                      }
                    )
                  ] }, e)) }),
                  /* @__PURE__ */ a("span", { className: "markbot__hint", "aria-hidden": "true", children: Jt[u] })
                ]
              }
            ),
            /* @__PURE__ */ a("span", { className: "markbot__bar-divider", "aria-hidden": "true" }),
            /* @__PURE__ */ p("div", { className: "markbot__modes", ref: Ge, role: "group", "aria-label": "Studio mode", children: [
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
                  onClick: () => at("view"),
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
                  onClick: () => at("annotate"),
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
                onClick: Io,
                "aria-label": fe ? `Clear ${C.length} saved notes` : `Copy brief of ${C.length} saved notes`,
                children: [
                  Fo,
                  C.length > 0 && /* @__PURE__ */ a("span", { className: "markbot__badge", "aria-hidden": "true", children: C.length })
                ]
              }
            )
          ] })
        ]
      }
    ),
    S && /* @__PURE__ */ p("div", { className: "markbot__frame-backdrop", children: [
      /* @__PURE__ */ p("div", { className: "markbot__frame-bar", children: [
        /* @__PURE__ */ p("span", { children: [
          S.label,
          " · ",
          S.width,
          "×",
          S.height,
          T < 1 && ` · ${Math.round(T * 100)}%`
        ] }),
        /* @__PURE__ */ a("button", { type: "button", onClick: () => d(null), "aria-label": "Close preview", children: "×" }),
        S.id === "phone" && /* @__PURE__ */ a(
          "span",
          {
            className: `markbot__legend${u !== "off" ? " is-on" : ""}`,
            "aria-hidden": u === "off",
            children: ["comfort", "stretch", "risk"].map((e) => /* @__PURE__ */ p("span", { className: "markbot__legend-item", children: [
              /* @__PURE__ */ a("i", { style: { background: po[e] } }),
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
            width: S.width * T,
            height: S.height * T
          },
          children: /* @__PURE__ */ p(
            "div",
            {
              className: "markbot__frame-stage",
              style: {
                width: S.width,
                height: S.height,
                transform: `scale(${T})`
              },
              children: [
                /* @__PURE__ */ a(
                  "iframe",
                  {
                    ref: Z,
                    title: `${S.label} preview`,
                    src: No,
                    onLoad: () => Lo((e) => e + 1)
                  }
                ),
                S.id === "phone" && /* @__PURE__ */ p(Q, { children: [
                  /* @__PURE__ */ a(Qt, { mode: "one", visible: u === "one" }),
                  /* @__PURE__ */ a(Qt, { mode: "two", visible: u === "two" })
                ] })
              ]
            }
          )
        }
      )
    ] }),
    o === "annotate" && !l && !H && m && /* @__PURE__ */ a(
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
    (l || H) && z && /* @__PURE__ */ p(Q, { children: [
      /* @__PURE__ */ a(
        "div",
        {
          className: "markbot__highlight",
          style: {
            top: z.top,
            left: z.left,
            width: z.width,
            height: z.height
          }
        }
      ),
      /* @__PURE__ */ p(
        "div",
        {
          className: `markbot__popover${Ie ? " is-dropping" : ""}`,
          onPointerDown: Co,
          onDoubleClick: (e) => {
            Tt(e.target) || So();
          },
          onDragEnter: (e) => {
            ft(e) && Oe(!0);
          },
          onDragOver: (e) => {
            ft(e) && (e.preventDefault(), e.dataTransfer.dropEffect = "copy");
          },
          onDragLeave: (e) => {
            e.currentTarget.contains(e.relatedTarget) || Oe(!1);
          },
          onDrop: (e) => {
            if (ft(e))
              if (e.preventDefault(), Oe(!1), e.dataTransfer.files.length > 0)
                xe(e.dataTransfer.files);
              else {
                const t = e.dataTransfer.getData("text/uri-list").split(`
`)[0]?.trim();
                t && Do(t);
              }
          },
          style: window.innerWidth <= Ht ? void 0 : Ve ? Ke(Ve.left, Ve.top) : {
            top: Math.min(z.bottom + 8, window.innerHeight - 380),
            left: Math.min(
              Math.max(z.left, 8),
              window.innerWidth - 316
            )
          },
          children: [
            it.length > 0 && /* @__PURE__ */ a("ul", { className: "markbot__existing", children: it.map((e) => /* @__PURE__ */ p("li", { children: [
              /* @__PURE__ */ p("span", { children: [
                xt(e) && /* @__PURE__ */ p("em", { className: "markbot__scope-badge", children: [
                  xt(e),
                  " — "
                ] }),
                e.comment || (e.tagChange ? /* @__PURE__ */ p("em", { children: [
                  "element → <",
                  e.tagChange.to,
                  ">"
                ] }) : e.images?.length || e.videos?.length ? null : /* @__PURE__ */ a("em", { children: "type change only" })),
                e.videos?.length ? /* @__PURE__ */ a("span", { className: "markbot__thumbs", children: e.videos.map((t) => /* @__PURE__ */ a(ro, { meta: t }, t.id)) }) : null,
                e.images?.length ? /* @__PURE__ */ a("span", { className: "markbot__thumbs", children: e.images.map((t, r) => /* @__PURE__ */ a(
                  "img",
                  {
                    className: "markbot__thumb",
                    src: t,
                    alt: `Attached image ${r + 1}`,
                    title: "Click to copy this image",
                    onClick: () => void At(t)
                  },
                  r
                )) }) : null
              ] }),
              /* @__PURE__ */ a(
                "button",
                {
                  type: "button",
                  onClick: () => It(e.id),
                  "aria-label": "Delete this note",
                  children: "×"
                }
              )
            ] }, e.id)) }),
            /* @__PURE__ */ a(
              "textarea",
              {
                ref: Dt,
                className: "markbot__comment",
                placeholder: it.length > 0 ? "Add another note…" : "What's wrong with this?",
                value: oe,
                rows: 2,
                onChange: (e) => pe(e.target.value),
                onPaste: (e) => {
                  const t = Array.from(e.clipboardData.files).filter(
                    (r) => r.type.startsWith("image/") || to(r)
                  );
                  t.length !== 0 && (e.preventDefault(), xe(t));
                },
                onKeyDown: (e) => {
                  (e.metaKey || e.ctrlKey) && e.key === "Enter" && (e.preventDefault(), Ft && Pt());
                }
              }
            ),
            /* @__PURE__ */ p("label", { className: "markbot__scope-toggle", children: [
              /* @__PURE__ */ a(
                "input",
                {
                  type: "checkbox",
                  checked: Ye,
                  onChange: (e) => he(e.target.checked)
                }
              ),
              "Applies to all sizes",
              /* @__PURE__ */ p("span", { className: "markbot__scope-toggle-context", children: [
                "— viewing ",
                S ? S.label : "Web"
              ] })
            ] }),
            /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                className: "markbot__save",
                disabled: !Ft,
                onClick: Pt,
                children: "Save note"
              }
            ),
            /* @__PURE__ */ p("label", { className: `markbot__dropzone${Ie ? " is-over" : ""}${D.length + M.length ? " has-images" : ""}`, children: [
              /* @__PURE__ */ a(
                "input",
                {
                  type: "file",
                  accept: "image/*,video/*",
                  multiple: !0,
                  hidden: !0,
                  onChange: (e) => {
                    e.target.files && xe(e.target.files), e.target.value = "";
                  }
                }
              ),
              D.length + M.length > 0 && /* @__PURE__ */ p("span", { className: "markbot__thumbs markbot__thumbs--grid", children: [
                M.map((e) => /* @__PURE__ */ p("span", { className: "markbot__thumb-wrap is-video", children: [
                  /* @__PURE__ */ a("video", { className: "markbot__thumb", src: `${e.url}#t=0.1`, muted: !0, preload: "metadata" }),
                  /* @__PURE__ */ a(
                    "button",
                    {
                      type: "button",
                      className: "markbot__thumb-remove",
                      "aria-label": `Remove ${e.name}`,
                      onClick: (t) => {
                        t.preventDefault(), t.stopPropagation(), URL.revokeObjectURL(e.url), ne((r) => r.filter((c) => c.id !== e.id)), P(null);
                      },
                      children: "×"
                    }
                  )
                ] }, e.id)),
                D.map((e, t) => /* @__PURE__ */ p("span", { className: "markbot__thumb-wrap", children: [
                  /* @__PURE__ */ a("img", { className: "markbot__thumb", src: e, alt: `Attached image ${t + 1}` }),
                  /* @__PURE__ */ a(
                    "button",
                    {
                      type: "button",
                      className: "markbot__thumb-remove",
                      "aria-label": `Remove image ${t + 1}`,
                      onClick: (r) => {
                        r.preventDefault(), r.stopPropagation(), re((c) => c.filter((s, f) => f !== t)), P(null);
                      },
                      children: "×"
                    }
                  )
                ] }, t))
              ] }),
              /* @__PURE__ */ a("span", { className: "markbot__dropzone-text", children: Ie ? "Release to attach" : D.length + M.length === 0 ? "Drop an image or video here, paste, or click to choose" : D.length + M.length < Se ? "Drop more, or click to add" : "File limit reached" }),
              Fe && /* @__PURE__ */ a("span", { className: `markbot__attach-note${Fe.error ? " is-error" : ""}`, children: Fe.text }),
              bo && /* @__PURE__ */ a("span", { className: "markbot__attach-note", children: "Copied to clipboard" })
            ] }),
            l && /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                "aria-expanded": We,
                className: `markbot__tweak${We ? " is-on" : ""}`,
                onClick: () => ue((e) => !e),
                children: [
                  /* @__PURE__ */ a("span", { children: "Tweak" }),
                  /* @__PURE__ */ a("svg", { className: "markbot__caret", width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true", children: /* @__PURE__ */ a("path", { d: "M3 5.25 L7 9.25 L11 5.25", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" }) })
                ]
              }
            ),
            l && We && /* @__PURE__ */ p("div", { className: "markbot__sliders", children: [
              /* @__PURE__ */ p("div", { className: "markbot__scale", children: [
                /* @__PURE__ */ a("span", { className: "markbot__scale-label", children: "scale" }),
                /* @__PURE__ */ a("div", { className: "markbot__scale-steps", children: Ho.map((e) => /* @__PURE__ */ p(
                  "button",
                  {
                    type: "button",
                    className: e === De ? "is-on" : void 0,
                    "aria-pressed": e === De,
                    onClick: () => To(e),
                    children: [
                      e,
                      "x"
                    ]
                  },
                  e
                )) })
              ] }),
              nr(l) && /* @__PURE__ */ p(Q, { children: [
                /* @__PURE__ */ p("div", { className: "markbot__font-row", children: [
                  /* @__PURE__ */ a("label", { htmlFor: "markbot-element", children: /* @__PURE__ */ a("span", { children: "element" }) }),
                  /* @__PURE__ */ a(
                    "select",
                    {
                      id: "markbot-element",
                      value: fo,
                      onChange: (e) => Ro(e.target.value),
                      children: (ut.includes(O.current) ? ut : [O.current, ...ut]).map((e) => /* @__PURE__ */ p("option", { value: e, children: [
                        "<",
                        e,
                        ">",
                        e === O.current ? " — in the source" : ""
                      ] }, e))
                    }
                  )
                ] }),
                /* @__PURE__ */ p("div", { className: "markbot__font-row", children: [
                  /* @__PURE__ */ a("label", { htmlFor: "markbot-font", children: /* @__PURE__ */ a("span", { children: $e.fontFamily }) }),
                  /* @__PURE__ */ p(
                    "select",
                    {
                      id: "markbot-font",
                      value: Et,
                      onChange: (e) => Mo(e.target.value),
                      children: [
                        /* @__PURE__ */ p("option", { value: "", children: [
                          "Unchanged — ",
                          se.current.fontFamily ?? "inherit"
                        ] }),
                        /* @__PURE__ */ a("optgroup", { label: "On the site", children: mo.map((e) => /* @__PURE__ */ p("option", { value: `var(${e.token})`, children: [
                          e.label,
                          " (",
                          e.note,
                          ")"
                        ] }, e.token)) }),
                        /* @__PURE__ */ a("optgroup", { label: "Try out — not installed on the site", children: Vo.map((e) => /* @__PURE__ */ p("option", { value: Ko(e.family), children: [
                          e.label,
                          " (variable)"
                        ] }, e.family)) })
                      ]
                    }
                  )
                ] }),
                pt.map((e) => {
                  const t = yt[e] ?? 0, r = ho[e] ?? { min: 0, max: 100, step: 1 };
                  return /* @__PURE__ */ p("div", { className: "markbot__slider-row", children: [
                    /* @__PURE__ */ p("label", { children: [
                      /* @__PURE__ */ a("span", { children: $e[e] }),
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
                        onChange: (c) => $o(e, parseFloat(c.target.value))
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
    je && !l && !H && dt.length > 0 && /* @__PURE__ */ p("div", { className: "markbot__markers", children: [
      /* @__PURE__ */ a("svg", { className: "markbot__markers-svg", children: dt.map((e) => /* @__PURE__ */ a(
        "line",
        {
          className: lt.has(e.id) ? "is-copied" : void 0,
          x1: e.dotX,
          y1: e.dotY,
          x2: e.labelX,
          y2: e.labelY + 10
        },
        e.id
      )) }),
      dt.map((e) => {
        const t = lt.has(e.id), r = (c) => {
          c.stopPropagation();
          const s = C.find((f) => f.id === e.id);
          s && Ot(s);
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
const cr = '.markbot{position:fixed;inset:auto;z-index:2147483647;font-family:ui-sans-serif,system-ui,sans-serif;font-size:13px;color:#1a1a1a}.markbot__bar{position:fixed;bottom:20px;right:20px;z-index:1;display:flex;flex-direction:column;align-items:stretch;gap:4px;padding:5px;background:#ffffffd1;backdrop-filter:blur(20px) saturate(180%);-webkit-backdrop-filter:blur(20px) saturate(180%);border:1px solid rgba(0,0,0,.08);border-top-color:#ffffffb3;border-radius:26px;box-shadow:0 6px 24px #0000002e}.markbot__bar-row{display:flex;align-items:center;gap:6px}.markbot__bar-divider{width:1px;height:22px;flex-shrink:0;background:#00000017}.markbot__modes{position:relative;display:flex;padding:2px;background:#0000000f;border-radius:999px}.markbot__seg-indicator{position:absolute;top:2px;bottom:2px;left:0;border-radius:999px;background:#1a1a1a;transition:transform .28s cubic-bezier(.34,1.56,.64,1),width .28s cubic-bezier(.34,1.56,.64,1);z-index:0}.markbot__mode{position:relative;z-index:1;padding:6px 14px;border:none;border-radius:999px;background:none;color:#52525b;font:inherit;font-weight:600;cursor:pointer;transition:color .15s ease-out}.markbot__mode.is-active{color:#fff}.markbot__mode{transition:color .15s ease-out,transform .16s cubic-bezier(.23,1,.32,1)}.markbot__mode:active{transform:scale(.97)}.markbot__phone-toggle{position:relative;display:grid;place-items:center;width:32px;height:32px;padding:0;border:none;border-radius:999px;background:#0000000f;color:#52525b;cursor:pointer;transition:background .15s ease-out,color .15s ease-out}.markbot__hint{position:absolute;bottom:calc(100% + 6px);left:50%;translate:-50% 0;padding:2px 6px;background:#1e1e20eb;color:#d4d4d8;font-size:10px;font-weight:600;letter-spacing:.02em;border-radius:5px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .12s ease-out}.markbot__phone-toggle:hover .markbot__hint,.markbot__mode:hover .markbot__hint{opacity:1}.markbot__phone-toggle svg{width:16px;height:16px}.markbot__phone-toggle:hover{background:#0000001a}.markbot__phone-toggle.is-active{background:#09f;color:#fff}@media(prefers-reduced-motion:reduce){.markbot__seg-indicator{transition:none}.markbot__mode:active,.markbot__thumb-toggle:active{transform:none}}.markbot__grip{display:grid;place-items:center;width:22px;height:28px;flex-shrink:0;padding:0;border:0;background:none;color:#0000004d;cursor:grab;touch-action:none}.markbot__grip:active{cursor:grabbing;color:#0000008c}.markbot__grip svg{width:16px;height:16px}.markbot__markers{position:fixed;inset:0;z-index:1;pointer-events:none}.markbot__markers-svg{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}.markbot__markers-svg line{stroke:#09f;stroke-width:1.5;stroke-dasharray:3 3}.markbot__markers-svg line.is-copied{stroke:#16a34a}.markbot__marker-dot{position:fixed;width:8px;height:8px;margin:-4px 0 0 -4px;padding:0;background:#09f;border:2px solid #fff;border-radius:50%;box-shadow:0 1px 4px #00000059;pointer-events:auto;cursor:pointer}.markbot__marker-dot:hover{transform:scale(1.25)}.markbot__marker-dot.is-copied{background:#16a34a}.markbot__marker-region{position:fixed;padding:0;background:#0099ff0d;border:1.5px dashed #0099ff;border-radius:2px;pointer-events:auto;cursor:pointer}.markbot__marker-region.is-copied{background:#16a34a0d;border-color:#16a34a}.markbot__marker-label{position:fixed;max-width:200px;padding:6px 8px;background:#fffffff7;border:1px solid #0099ff;border-radius:6px;box-shadow:0 4px 14px #0000002e;font-size:11px;line-height:1.35;color:#1a1a1a;text-align:left;font-family:inherit;pointer-events:auto;cursor:pointer}.markbot__marker-label:hover{border-color:#07c}.markbot__marker-label.is-copied{border-color:#16a34a}.markbot__notes-btn{position:relative;padding:6px 14px;border:none;border-radius:999px;background:none;color:#1a1a1a;font:inherit;font-weight:600;cursor:pointer}.markbot__notes-btn:hover{background:#0000000f}.markbot__badge{position:absolute;top:-2px;right:-2px;min-width:17px;height:17px;padding:0 4px;display:inline-flex;align-items:center;justify-content:center;background:#e5484d;color:#fff;border-radius:999px;font-size:11px;font-weight:700;line-height:1}.markbot__notes-dropdown{width:320px;max-height:60vh;display:flex;flex-direction:column;overflow:hidden;border-radius:20px 20px 0 0;animation:markbot-popover-in .18s cubic-bezier(.34,1.56,.64,1)}.markbot__bar-divider--h{height:1px;width:100%;flex-shrink:0;background:#00000017}.markbot__frame-backdrop{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#2a2a2e}.markbot__frame-bar{display:flex;align-items:center;gap:12px;color:#e4e4e7;font-weight:600}.markbot__frame-bar button{width:24px;height:24px;border:none;border-radius:50%;background:#ffffff1f;color:#fff;font-size:16px;line-height:1;cursor:pointer}.markbot__frame-fit{flex-shrink:0;overflow:hidden;border-radius:12px;box-shadow:0 20px 60px #00000073}.markbot__frame-stage{transform-origin:top left;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 20px 60px #00000073;flex-shrink:0}.markbot__frame-stage iframe{width:100%;height:100%;border:0;display:block}.markbot__frame-stage{position:relative}.markbot__thumbzones{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .2s cubic-bezier(.23,1,.32,1)}.markbot__thumbzones.is-on{opacity:1}.markbot__frame-bar{position:relative}.markbot__legend{position:absolute;left:calc(100% + 18px);top:50%;translate:0 -50%;display:flex;gap:12px;color:#a1a1aa;font-size:12px;font-weight:500;white-space:nowrap;opacity:0;transition:opacity .2s cubic-bezier(.23,1,.32,1)}.markbot__legend.is-on{opacity:1}.markbot__legend-item{display:inline-flex;align-items:center;gap:6px}.markbot__legend-item i{width:7px;height:7px;border-radius:50%}.markbot__thumb-toggle{position:relative;display:grid;place-items:center;width:32px;height:32px;padding:0;border:none;border-radius:999px;background:#0000000f;color:#52525b;cursor:pointer;transition:background .15s ease-out,color .15s ease-out,transform .16s cubic-bezier(.23,1,.32,1)}.markbot__thumb-toggle svg{width:32px;height:32px;border-radius:50%}.markbot__thumb-toggle:hover{background:#0000001a}.markbot__thumb-toggle:active{transform:scale(.95)}.markbot__thumb-toggle.is-active{background:#1a1a1a;color:#fff}.markbot__thumb-toggle:hover .markbot__hint{opacity:1}.markbot__highlight{position:fixed;z-index:50;pointer-events:none;border:2px solid #0099ff;background:#0099ff14;border-radius:2px;transition:none}.markbot__popover{position:fixed;z-index:100;width:280px;max-height:80vh;overflow-y:auto;background:#fff;border:1px solid #d0d0d0;border-radius:10px;box-shadow:0 8px 30px #0003;padding:14px;transform-origin:top left;animation:markbot-popover-in .22s cubic-bezier(.34,1.56,.64,1)}.markbot__popover{cursor:grab}.markbot__popover.is-moving,.markbot__popover.is-moving *{cursor:grabbing;user-select:none}@keyframes markbot-popover-in{0%{opacity:0;transform:scale(.94) translateY(-4px)}to{opacity:1;transform:scale(1) translateY(0)}}@media(prefers-reduced-motion:reduce){.markbot__popover{animation:markbot-popover-fade .15s ease-out}@keyframes markbot-popover-fade{0%{opacity:0}to{opacity:1}}}.markbot__font-row{margin-bottom:10px}.markbot__font-row label{display:block;font-size:12px;color:#444;margin-bottom:3px}.markbot__font-row select{width:100%;box-sizing:border-box;padding:5px 6px;font:inherit;font-size:12px;color:#18181b;background:#fff;border:1px solid #d0d0d0;border-radius:6px;cursor:pointer}.markbot__font-row select:focus-visible{outline:2px solid #0099ff;outline-offset:1px}.markbot__existing{list-style:none;margin:0 0 8px;padding:0;display:flex;flex-direction:column;gap:4px}.markbot__existing li{display:flex;align-items:flex-start;gap:6px;padding:6px 8px;background:#f4f4f5;border-radius:6px;font-size:12px;line-height:1.35}.markbot__existing li span{flex:1}.markbot__existing li em{color:#6b7280}.markbot__existing li button{flex-shrink:0;width:16px;height:16px;border:none;border-radius:50%;background:none;color:#9ca3af;font-size:13px;line-height:1;cursor:pointer}.markbot__existing li button:hover{background:#e5484d;color:#fff}.markbot__tweak{display:flex;align-items:center;justify-content:space-between;width:100%;margin-top:10px;padding:0;border:none;background:none;color:#18181b;font:inherit;font-size:12px;font-weight:600;cursor:pointer}.markbot__caret{flex-shrink:0;color:#b4b4ba;transition:transform .24s cubic-bezier(.34,1.56,.64,1),color .15s ease-out}.markbot__tweak:hover .markbot__caret{color:#8e8e95}.markbot__tweak.is-on .markbot__caret{transform:rotate(180deg)}.markbot__tweak:focus-visible{outline:2px solid #0099ff;outline-offset:3px;border-radius:999px}.markbot__sliders{margin-top:10px;padding-top:10px;border-top:1px solid #e4e4e7}.markbot__comment{overflow:hidden;resize:none;width:100%;box-sizing:border-box;min-height:56px;resize:vertical;font:inherit;padding:6px 8px;border:1px solid #d0d0d0;border-radius:6px;margin-bottom:10px}.markbot__scope-toggle{display:flex;align-items:center;flex-wrap:wrap;gap:4px;margin-bottom:10px;font-size:12px;color:#444;cursor:pointer}.markbot__scope-toggle input{cursor:pointer}.markbot__scope-toggle-context{color:#999}.markbot__scope-badge{color:#09f;font-style:normal;font-weight:600}.markbot__slider-row{margin-bottom:8px}.markbot__slider-row label{display:flex;justify-content:space-between;font-size:12px;color:#444;margin-bottom:2px}.markbot__slider-row input[type=range]{width:100%}.markbot__save{width:100%;margin-top:6px;padding:8px;border-radius:999px;font:inherit;font-weight:600;cursor:pointer;background:#1a1a1a;color:#fff;border:none}.markbot__save:disabled{background:#c4c4c8;cursor:not-allowed}.markbot__scale{display:flex;align-items:center;gap:8px;margin-bottom:10px}.markbot__scale-label{font-size:12px;color:#444}.markbot__scale-steps{display:flex;gap:4px;margin-left:auto}.markbot__scale-steps button{padding:4px 8px;font:inherit;font-size:12px;font-variant-numeric:tabular-nums;color:#18181b;background:#fff;border:1px solid #d0d0d0;border-radius:999px;cursor:pointer}.markbot__scale-steps button:hover{border-color:#a1a1aa}.markbot__scale-steps button.is-on{color:#fff;background:#18181b;border-color:#18181b}.markbot__scale-steps button:focus-visible{outline:2px solid #0099ff;outline-offset:1px}.markbot__tray-hint{margin:0;padding:8px 16px;background:#f0f8ff;border-bottom:1px solid #eee;font-size:11px;color:#07c}.markbot__tray-tabs{display:flex;gap:2px;padding:8px 16px 0;overflow-x:auto;border-bottom:1px solid #eee;scrollbar-width:none}.markbot__tray-tabs::-webkit-scrollbar{display:none}.markbot__tray-tab{flex-shrink:0;padding:6px 10px 8px;border:none;border-bottom:2px solid transparent;background:none;color:#888;font:inherit;font-size:12px;font-weight:600;cursor:pointer;transition:color .15s ease-out,border-color .2s cubic-bezier(.34,1.56,.64,1)}.markbot__tray-tab:hover{color:#52525b}.markbot__tray-tab.is-active{color:#1a1a1a;border-bottom-color:#09f}@media(prefers-reduced-motion:reduce){.markbot__tray-tab{transition:none}}.markbot__tray-list{flex:1;overflow-y:auto;padding:8px 16px}.markbot__tray-group h3{font-size:12px;color:#888;text-transform:uppercase;letter-spacing:.04em;margin:14px 0 6px}.markbot__tray-item{position:relative;padding:10px 28px 10px 10px;margin-bottom:8px;background:#f8f9fb;border-radius:8px;border:1px solid #eee;transition:background .2s ease-out,border-color .2s ease-out}.markbot__tray-item.is-copied{background:#f0fdf4;border-color:transparent}.markbot__tray-item.is-copied .markbot__tray-item-comment{color:#166534}.markbot__tray-item.is-reopenable{cursor:pointer}.markbot__tray-item.is-reopenable:hover{border-color:#09f}.markbot__tray-item-comment{font-size:13px;margin-bottom:0}.markbot__tray-item-delete{position:absolute;top:8px;right:8px;background:none;border:none;color:#999;cursor:pointer;font-size:14px;line-height:1;padding:2px}.markbot__tray-item-delete:hover{color:#e63959}.markbot__tray-empty{color:#999;padding:20px 0;text-align:center}@media(max-width:640px){.markbot__bar{right:8px;left:8px;bottom:calc(8px + env(safe-area-inset-bottom));align-items:center}.markbot__bar-row--main{justify-content:center;width:100%}.markbot__mode,.markbot__notes-btn{padding:9px 14px}.markbot__grip{display:none}.markbot__popover{position:fixed!important;top:auto!important;right:8px!important;bottom:calc(64px + env(safe-area-inset-bottom))!important;left:8px!important;width:auto!important;max-width:none!important;max-height:60vh;overflow-y:auto}.markbot__notes-dropdown{width:100%}}.markbot__popover.is-dropping{outline:2px dashed #3b82f6;outline-offset:-2px;background-color:#f5f9ff}.markbot__dropzone{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;box-sizing:border-box;width:100%;min-height:96px;margin:10px 0 0;padding:12px;border:1.5px dashed #c4c4c8;border-radius:8px;background:#fafafa;font-size:12px;color:#6b7280;text-align:center;cursor:pointer;transition:border-color .12s ease-out,background-color .12s ease-out}.markbot__dropzone:hover{border-color:#9ca3af;color:#374151}.markbot__dropzone.is-over{border-color:#3b82f6;background:#eff6ff;color:#1d4ed8}.markbot__dropzone.has-images{border-style:solid;border-color:#d0d0d0}.markbot__attach-note{font-size:12px;color:#16a34a}.markbot__attach-note.is-error{color:#dc2626}.markbot__thumb-wrap{position:relative;display:inline-flex}.markbot__thumbs{position:relative;display:inline-flex;flex-wrap:wrap;gap:4px;margin-top:4px}.markbot__thumb{width:44px;height:44px;object-fit:cover;border:1px solid #d0d0d0;border-radius:5px;cursor:copy}.markbot__thumbs--grid{justify-content:center;gap:8px;margin-top:0}.markbot__dropzone .markbot__thumb{width:72px;height:72px;cursor:default}.markbot__thumb-remove{position:absolute;top:-5px;right:-5px;width:16px;height:16px;padding:0;border:none;border-radius:50%;background:#1f2937;color:#fff;font-size:12px;line-height:1;cursor:pointer}.markbot__thumb-remove:hover{background:#e5484d}.markbot__thumb-wrap.is-video:after{content:"";position:absolute;left:50%;top:50%;width:0;height:0;margin:-7px 0 0 -4px;border-style:solid;border-width:7px 0 7px 12px;border-color:transparent transparent transparent rgba(255,255,255,.95);filter:drop-shadow(0 0 3px rgba(0,0,0,.6));pointer-events:none}.markbot__thumb-wrap.is-video .markbot__thumb{background:#111}.markbot__thumb--missing{display:inline-flex;align-items:center;justify-content:center;font-size:10px;color:#9ca3af;text-align:center;line-height:1.2}.markbot__existing li .markbot__thumbs,.markbot__existing li .markbot__thumb-wrap{flex:none}', lo = "markbot-style", co = "markbot-root";
function dr() {
  try {
    return process.env.NODE_ENV !== "production";
  } catch {
    return !0;
  }
}
function mr() {
  try {
    return new URLSearchParams(window.location.search).has("ds-preview");
  } catch {
    return !1;
  }
}
function fr({ enabled: o } = {}) {
  const i = o ?? dr();
  return L(() => {
    if (!i || mr() || document.getElementById(co)) return;
    const n = document.createElement("div");
    n.id = co, document.body.appendChild(n);
    let d = document.getElementById(lo), u = !1;
    d || (d = document.createElement("style"), d.id = lo, d.textContent = cr, document.head.appendChild(d), u = !0);
    const k = Uo(n);
    return k.render(/* @__PURE__ */ a(lr, {})), () => {
      n.remove(), u && d?.remove(), setTimeout(() => k.unmount());
    };
  }, [i]), null;
}
export {
  fr as Markbot,
  fr as default
};
