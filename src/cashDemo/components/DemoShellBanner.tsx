import React, { useEffect, useState } from 'react';
import { AlertTriangle, RotateCcw, Home, User, Truck, Shield } from 'lucide-react';
import { CashDemoState } from '../types';
import { loadDemoState, resetDemoState } from '../store';

export type AppRoute = '/' | '/worker' | '/agent' | '/admin';

export function getNormalizedRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/worker' || clean === '/agent' || clean === '/admin') {
    return clean;
  }
  return '/';
}

export function navigateTo(route: AppRoute) {
  if (typeof window === 'undefined') return;
  if (window.location.pathname !== route) {
    window.history.pushState({}, '', route);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function useCashDemoState(): CashDemoState {
  const [state, setState] = useState<CashDemoState>(() => loadDemoState());

  useEffect(() => {
    const sync = () => setState(loadDemoState());
    window.addEventListener('taskoo-cash-demo-change', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('taskoo-cash-demo-change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return state;
}

interface DemoShellBannerProps {
  currentRoute: AppRoute;
}

export const DemoShellBanner: React.FC<DemoShellBannerProps> = ({ currentRoute }) => {
  const links: Array<{ route: AppRoute; label: string; icon: React.ReactNode }> = [
    { route: '/', label: 'TASKOO Home', icon: <Home className="h-3.5 w-3.5" /> },
    { route: '/worker', label: 'Worker (/worker)', icon: <User className="h-3.5 w-3.5" /> },
    { route: '/agent', label: 'Collection Agent (/agent)', icon: <Truck className="h-3.5 w-3.5" /> },
    { route: '/admin', label: 'Admin (/admin)', icon: <Shield className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="border-b border-amber-300 bg-amber-50 text-taskoo-navy">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-start gap-2 text-xs font-bold">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <span>
            DEMO MODE — TASKOO CASH COLLECTION SYSTEM. No production financial transactions are being
            processed.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {links.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => navigateTo(item.route)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? 'border-taskoo-navy bg-taskoo-navy text-white'
                    : 'border-amber-300 bg-white text-taskoo-navy hover:bg-amber-100'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => resetDemoState()}
            title="Reset demo records back to sample scenario"
            className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-2.5 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Demo</span>
          </button>
        </div>
      </div>
    </div>
  );
};
