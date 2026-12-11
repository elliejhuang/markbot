import type { ReactElement } from "react";

export interface MarkbotProps {
  /**
   * Turn the overlay on or off. Defaults to on everywhere except a production
   * build, so `<Markbot />` is safe to leave at the root of your app.
   */
  enabled?: boolean;
}

/** Dev-only annotation overlay. Renders nothing on the server or in production. */
export function Markbot(props?: MarkbotProps): ReactElement | null;
export default Markbot;
