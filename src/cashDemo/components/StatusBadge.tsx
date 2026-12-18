import React from 'react';
import { PaymentStatus } from '../types';

const STATUS_CONFIG: Record<PaymentStatus, { label: string; badgeClass: string }> = {
  COLLECTION_PENDING: {
    label: 'COLLECTION PENDING',
    badgeClass: 'border-orange-300 bg-orange-100 text-orange-900',
  },
  ASSIGNED_TO_AGENT: {
    label: 'ASSIGNED TO AGENT',
    badgeClass: 'border-orange-300 bg-orange-100 text-orange-900',
  },
  CASH_COLLECTED: {
    label: 'CASH COLLECTED',
    badgeClass: 'border-emerald-300 bg-emerald-100 text-emerald-900',
  },
  SETTLEMENT_PENDING: {
    label: 'SETTLEMENT PENDING',
    badgeClass: 'border-yellow-400 bg-yellow-100 text-yellow-900',
  },
  SETTLED: {
    label: 'SETTLED',
    badgeClass: 'border-emerald-400 bg-emerald-100 text-emerald-900',
  },
  COLLECTION_FAILED: {
    label: 'COLLECTION FAILED',
    badgeClass: 'border-rose-300 bg-rose-100 text-rose-900',
  },
};

export const StatusBadge: React.FC<{ status: PaymentStatus }> = ({ status }) => {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.COLLECTION_PENDING;
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-extrabold ${cfg.badgeClass}`}
    >
      {cfg.label}
    </span>
  );
};
