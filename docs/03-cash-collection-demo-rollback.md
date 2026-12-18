# TASKOO Cash Collection Demo — Rollback & Removal Guide

## 1. Architecture Note & Scope
The COD-style Cash Collection Demo (`TASKOO_CASH_COLLECTION_DEMO_ENABLED`) is implemented inside the existing `taskoo-website` Vite + React SPA and stays completely isolated under `src/cashDemo/`.
- **Consumer (`customer`) and Supplier (`supplier`) registration flows** were not modified.
- **Demo Data Isolation**: All demo records include `demoMode: true` and are stored locally under `localStorage['taskoo_cash_demo_state_v1']` and `sessionStorage['taskoo_cash_demo_session_v1']` so existing TASKOO code and external systems remain untouched.

## 2. Quick Disable (Zero Code Deletion, Preserves Data)
To hide the demo banner, `/worker`, `/agent`, `/admin` portals, and the cash payment step immediately:

1. Set the environment variable in `.env` or Vercel Project Environment Variables:
   ```bash
   VITE_TASKOO_CASH_COLLECTION_DEMO_ENABLED=false
   ```
2. Redeploy (`npm run build`).
3. Verify:
   - Demo banner no longer renders.
   - `/worker`, `/agent`, `/admin` routes fall back to the main TASKOO homepage (`/`).
   - Worker modal reverts strictly to its original free registration UI without touching any stored browser data.

You can also temporarily preview the disabled state in the browser by appending `?cashDemo=0` to any URL.

## 3. Permanent Code Removal (Safe Rollback Without Deleting Data)
Once the demonstration concludes and you want to remove the module cleanly:

1. Revert or remove the demo integration blocks in:
   - `src/App.tsx` (remove `DemoShellBanner`, `WorkerPortal`, `AgentPortal`, `AdminPortal`, and `isCashCollectionDemoEnabled` route check).
   - `src/components/modals/InterestModal.tsx` (remove the `cashDemoActive` cash payment box and `registerWorkerWithCash` call).
2. Delete the isolated `src/cashDemo/` directory:
   - `src/cashDemo/featureFlag.ts`
   - `src/cashDemo/types.ts`
   - `src/cashDemo/store.ts`
   - `src/cashDemo/components/DemoShellBanner.tsx`
   - `src/cashDemo/components/StatusBadge.tsx`
   - `src/cashDemo/components/ReceiptModal.tsx`
   - `src/cashDemo/components/WorkerPortal.tsx`
   - `src/cashDemo/components/AgentPortal.tsx`
   - `src/cashDemo/components/AdminPortal.tsx`
3. Do **not** run any destructive storage purge if you wish to inspect or export existing `taskoo_cash_demo_state_v1` JSON records beforehand.
4. Run `npx tsc --noEmit && npm run build` to confirm a clean build.
