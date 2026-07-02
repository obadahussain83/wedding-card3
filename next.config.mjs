import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

export default function nextConfig(phase) {
  // Keep the local dev cache separate; production/Vercel builds must use the default ".next".
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return {
      distDir: ".next-dev"
    };
  }
  return {};
}
