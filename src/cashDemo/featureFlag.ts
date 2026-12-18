/// <reference types="vite/client" />

/**
 * Feature flag isolating the TASKOO COD-Style Cash Collection Demo module.
 * Set VITE_TASKOO_CASH_COLLECTION_DEMO_ENABLED=false in .env / Vercel env vars
 * to completely hide the demo banner, /worker, /agent, /admin portals, and cash options.
 */
export const TASKOO_CASH_COLLECTION_DEMO_ENABLED: boolean =
  import.meta.env.VITE_TASKOO_CASH_COLLECTION_DEMO_ENABLED !== 'false';

export function isCashCollectionDemoEnabled(): boolean {
  if (!TASKOO_CASH_COLLECTION_DEMO_ENABLED) return false;
  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search).get('cashDemo');
    if (param === '0' || param === 'false') return false;
  }
  return true;
}
