import { useEffect } from "react";
import { createRoot } from "react-dom/client";

import Overlay from "./Markbot";
// ?inline hands the stylesheet over as a string. The component injects it once
// on mount, so there is no CSS file for the consumer to import or forget.
import css from "./markbot.css?inline";

const STYLE_ID = "markbot-style";
const MOUNT_ID = "markbot-root";

export interface MarkbotProps {
  /**
   * Turn the overlay on or off. Defaults to on everywhere except a production
   * build (`process.env.NODE_ENV !== "production"`), so
   * `<Markbot />` is safe to leave at the root of your app.
   * Pass `enabled` yourself to override, e.g. `enabled={isStaging}`.
   */
  enabled?: boolean;
}

declare const process: { env: { NODE_ENV?: string } };

function defaultEnabled(): boolean {
  // Bundlers swap process.env.NODE_ENV for a string at build time. If nothing
  // does, a browser has no `process` and this throws, which means "not a
  // production build we know about": stay on. (A typeof guard would be wrong:
  // after the swap it would still see no `process` and always say on.)
  try {
    return process.env.NODE_ENV !== "production";
  } catch {
    return true;
  }
}

/** The overlay's own breakpoint iframe loads the page with this flag. Mounting
 *  inside it would draw a second toolbar over the preview. */
function insideOwnPreview(): boolean {
  try {
    return new URLSearchParams(window.location.search).has("ds-preview");
  } catch {
    return false;
  }
}

/**
 * Markbot as a React component. Drop it anywhere in your app, ideally at the
 * root:
 *
 *   import { Markbot } from "markbot";
 *   <Markbot />
 *
 * It renders nothing on the server and in production, so it never appears in
 * server HTML and doesn't hydrate-mismatch. Unlike the script-tag build it
 * uses your copy of React; the overlay still gets its own <body>-level
 * container and its own React root, same as the script tag, so nothing of it
 * leaks into your tree.
 */
export function Markbot({ enabled }: MarkbotProps = {}) {
  const on = enabled ?? defaultEnabled();

  useEffect(() => {
    if (!on) return;
    // A second overlay (the script tag, or another <Markbot />) would double
    // every toolbar and note. Whichever got there first wins.
    if (insideOwnPreview() || document.getElementById(MOUNT_ID)) return;

    const el = document.createElement("div");
    el.id = MOUNT_ID;
    document.body.appendChild(el);

    let style = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
    let ownsStyle = false;
    if (!style) {
      style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = css;
      document.head.appendChild(style);
      ownsStyle = true;
    }

    // Its own React root, like the script-tag build. A portal would keep the
    // overlay in your tree, and React would then bubble its clicks and keys up
    // to any component wrapped around <Markbot />, and hand it your context.
    const root = createRoot(el);
    root.render(<Overlay />);

    return () => {
      // Take the DOM out now, so a StrictMode re-run of this effect sees a
      // clean page and mounts again. Only the unmount itself is deferred:
      // unmounting a root while React is still rendering is an error.
      el.remove();
      if (ownsStyle) style?.remove();
      setTimeout(() => root.unmount());
    };
  }, [on]);

  return null;
}

export default Markbot;
