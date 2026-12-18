import React from 'react';
import { X, Printer, Download, CheckCircle2 } from 'lucide-react';
import { CashCollection, CollectionAgent, WorkerRegistration } from '../types';
import { StatusBadge } from './StatusBadge';

interface ReceiptModalProps {
  collection: CashCollection | null;
  worker?: WorkerRegistration;
  agent?: CollectionAgent;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({
  collection,
  worker,
  agent,
  onClose,
}) => {
  if (!collection) return null;

  const formattedDate = new Date(collection.collectedAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const downloadReceipt = () => {
    const lines = [
      '==========================================',
      '   TASKOO CASH COLLECTION RECEIPT (DEMO)',
      '==========================================',
      `Receipt Number : ${collection.receiptNumber}`,
      `Payment Status : ${collection.collectionStatus}`,
      `Date & Time    : ${formattedDate}`,
      '------------------------------------------',
      `Worker ID      : ${collection.workerId}`,
      `Worker Name    : ${worker?.name ?? 'N/A'}`,
      `Worker Mobile  : ${worker?.mobileNumber ?? 'N/A'}`,
      `Address        : ${worker?.address ?? 'N/A'}`,
      '------------------------------------------',
      `Amount Paid    : INR ${collection.amount}`,
      `Payment Method : CASH (Physical Collection)`,
      `Collected By   : ${agent?.name ?? collection.agentId} (${collection.agentId})`,
      `OTP Verified   : ${collection.workerOtpVerified ? 'YES' : 'Acknowledged by Agent'}`,
      `Remarks        : ${collection.remarks || '-'}`,
      '------------------------------------------',
      'DEMO MODE: No real financial transaction.',
      '==========================================',
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${collection.receiptNumber}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-taskoo-navy/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl border border-taskoo-border bg-white p-6 shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 rounded-lg p-1.5 text-taskoo-muted hover:bg-taskoo-surface hover:text-taskoo-navy"
          aria-label="Close receipt"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5 border-b border-taskoo-border pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <p className="font-mono text-[11px] font-bold uppercase text-amber-700">
              DEMO CASH RECEIPT
            </p>
            <h3 className="font-display text-lg font-extrabold text-taskoo-navy">
              {collection.receiptNumber}
            </h3>
          </div>
        </div>

        <dl className="mt-4 space-y-2.5 text-xs sm:text-sm">
          <div className="flex justify-between gap-2">
            <dt className="text-taskoo-muted">Registration Fee</dt>
            <dd className="font-mono font-extrabold text-taskoo-navy">₹{collection.amount}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-taskoo-muted">Payment Method</dt>
            <dd className="font-bold text-taskoo-navy">Cash</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-taskoo-muted">Status</dt>
            <dd>
              <StatusBadge status={collection.collectionStatus} />
            </dd>
          </div>
          <div className="flex justify-between gap-2 border-t border-taskoo-border pt-2.5">
            <dt className="text-taskoo-muted">Worker</dt>
            <dd className="text-right font-bold text-taskoo-navy">
              {worker?.name ?? collection.workerId} ({collection.workerId})
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-taskoo-muted">Mobile</dt>
            <dd className="font-mono text-taskoo-navy">{worker?.mobileNumber ?? '-'}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-taskoo-muted">Collection Agent</dt>
            <dd className="text-right font-semibold text-taskoo-navy">
              {agent?.name ?? collection.agentId}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-taskoo-muted">Collected At</dt>
            <dd className="text-right text-taskoo-navy">{formattedDate}</dd>
          </div>
          {collection.remarks && (
            <div className="flex justify-between gap-2">
              <dt className="text-taskoo-muted">Remarks</dt>
              <dd className="text-right text-taskoo-navy">{collection.remarks}</dd>
            </div>
          )}
        </dl>

        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] font-medium text-amber-900">
          Demo Mode Record (`demoMode = true`). No real digital or bank payment processed.
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={downloadReceipt}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-taskoo-navy px-4 py-2.5 text-xs font-bold text-white hover:bg-taskoo-navy-mid"
          >
            <Download className="h-4 w-4" />
            <span>Download Receipt</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-taskoo-border bg-white px-4 py-2.5 text-xs font-bold text-taskoo-navy hover:bg-taskoo-surface"
          >
            <Printer className="h-4 w-4" />
            <span>Print</span>
          </button>
        </div>
      </div>
    </div>
  );
};
