import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

export default function nextConfig(phase) {
  return {
    // Keep the live preview cache separate so production builds never break refresh.
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next-production"
  };
}
