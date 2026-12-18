import React, { useEffect, useState } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { TaskooLogo } from '../../components/brand/TaskooLogo';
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
  const links: Array<{ route: AppRoute; label: string }> = [
    { route: '/', label: 'Home' },
    { route: '/worker', label: 'Worker' },
    { route: '/agent', label: 'Agent' },
    { route: '/admin', label: 'Admin' },
  ];

  return (
    <div className="border-b border-taskoo-border bg-amber-50">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          {currentRoute !== '/' && (
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="shrink-0 rounded focus:outline-none"
              aria-label="TASKOO Home"
            >
              <TaskooLogo variant="light" className="scale-90 origin-left" />
            </button>
          )}
          <span className="inline-flex items-start gap-1.5 font-semibold text-amber-950">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
            <span>
              DEMO MODE — TASKOO CASH COLLECTION SYSTEM. No production financial transactions are
              being processed.
            </span>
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
                className={`rounded-lg px-3 py-1 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-taskoo-navy text-white'
                    : 'border border-amber-300 bg-white text-taskoo-navy hover:bg-amber-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => resetDemoState()}
            className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-xs font-bold text-amber-900 hover:bg-amber-100"
            title="Reset sample demo records"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
};
