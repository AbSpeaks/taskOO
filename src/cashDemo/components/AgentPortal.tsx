import React, { useState } from 'react';
import {
  Truck,
  LogOut,
  Lock,
  Phone,
  MapPin,
  Receipt,
  CheckCircle2,
  AlertCircle,
  XCircle,
} from 'lucide-react';
import {
  authenticateAgent,
  confirmCashCollection,
  getAgentCashLedger,
  loadDemoSession,
  markCollectionFailed,
  saveDemoSession,
} from '../store';
import { useCashDemoState } from './DemoShellBanner';
import { StatusBadge } from './StatusBadge';
import { ReceiptModal } from './ReceiptModal';
import { CashCollection, WorkerRegistration } from '../types';

export const AgentPortal: React.FC = () => {
  const state = useCashDemoState();
  const [loggedAgentId, setLoggedAgentId] = useState<string | null>(() => {
    const sess = loadDemoSession();
    return sess?.role === 'agent' ? sess.agentId : null;
  });

  const [loginId, setLoginId] = useState('agent001@taskoo.demo');
  const [loginPin, setLoginPin] = useState('1234');
  const [loginError, setLoginError] = useState('');

  const [selectedWorkerId, setSelectedWorkerId] = useState<string | null>(null);
  const [amountInput, setAmountInput] = useState('199');
  const [otpInput, setOtpInput] = useState('');
  const [ackChecked, setAckChecked] = useState(true);
  const [actionError, setActionError] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [receiptModal, setReceiptModal] = useState<CashCollection | null>(null);

  const loggedAgent = loggedAgentId
    ? state.agents.find((a) => a.id === loggedAgentId && a.status === 'ACTIVE') ?? null
    : null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const agent = authenticateAgent(loginId, loginPin);
    if (!agent) {
      setLoginError('Invalid credentials or inactive agent.');
      return;
    }
    setLoginError('');
    setLoggedAgentId(agent.id);
    saveDemoSession({ role: 'agent', agentId: agent.id });
  };

  if (!loggedAgent) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="grid items-center gap-6 rounded-2xl border border-taskoo-border bg-white p-6 shadow-card sm:p-8 md:grid-cols-2">
          <div>
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-taskoo-navy text-white">
              <Truck className="h-5 w-5 text-taskoo-orange" />
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-taskoo-navy">
              Collection Agent Portal
            </h1>
            <p className="mt-1.5 text-sm text-taskoo-muted">
              Sign in to view assigned Nashik workers, collect ₹199 physical cash in person, and
              generate cash receipts.
            </p>
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
              <p className="font-bold">Demo Agent Login:</p>
              <p className="mt-1 font-mono">agent001@taskoo.demo / PIN: 1234</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-taskoo-navy">Agent Email or Code</label>
              <input
                type="text"
                required
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-taskoo-navy">Agent PIN</label>
              <input
                type="password"
                required
                value={loginPin}
                onChange={(e) => setLoginPin(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base sm:text-sm"
              />
            </div>
            {loginError && <p className="text-xs font-bold text-rose-700">{loginError}</p>}
            <button
              type="submit"
              className="w-full rounded-xl bg-taskoo-orange px-4 py-3 text-sm font-extrabold text-white hover:bg-taskoo-orange-hover"
            >
              Sign In as Agent
            </button>
          </form>
        </div>
      </div>
    );
  }

  const assignedWorkers = state.workers.filter((w) => w.assignedAgentId === loggedAgent.id);
  const ledger = getAgentCashLedger(state, loggedAgent.id);
  const pendingCount = assignedWorkers.filter(
    (w) => w.paymentStatus === 'ASSIGNED_TO_AGENT' || w.paymentStatus === 'COLLECTION_FAILED',
  ).length;
  const completedCount = assignedWorkers.length - pendingCount;

  const selectedWorker: WorkerRegistration | null = selectedWorkerId
    ? assignedWorkers.find((w) => w.id === selectedWorkerId) ?? null
    : assignedWorkers[0] ?? null;

  const selectedCollection = selectedWorker
    ? state.collections.find(
        (c) => c.workerId === selectedWorker.id && c.collectionStatus !== 'COLLECTION_FAILED',
      )
    : undefined;

  const isLocked =
    selectedWorker?.paymentStatus === 'CASH_COLLECTED' ||
    selectedWorker?.paymentStatus === 'SETTLEMENT_PENDING' ||
    selectedWorker?.paymentStatus === 'SETTLED';

  const openConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setActionError('');
    setActionSuccess('');
    if (!selectedWorker) return;
    if (Number(amountInput) !== selectedWorker.registrationFee) {
      setActionError(`Amount must be ₹${selectedWorker.registrationFee}.`);
      return;
    }
    setShowConfirmDialog(true);
  };

  const finalizeCollection = () => {
    if (!selectedWorker || !ackChecked) return;
    const res = confirmCashCollection({
      workerId: selectedWorker.id,
      agentId: loggedAgent.id,
      amount: Number(amountInput),
      workerOtpInput: otpInput,
      remarks: 'Worker confirmed cash handover',
    });
    setShowConfirmDialog(false);
    if (!res.ok) {
      setActionError(res.error ?? 'Could not confirm.');
      return;
    }
    setActionSuccess(`Collected! Receipt ${res.collection?.receiptNumber} created.`);
    setOtpInput('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-taskoo-border pb-3">
        <div>
          <p className="font-mono text-xs font-bold text-taskoo-orange-hover">{loggedAgent.code}</p>
          <h1 className="font-display text-xl font-extrabold text-taskoo-navy">
            {loggedAgent.name}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setLoggedAgentId(null);
            saveDemoSession(null);
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-taskoo-border bg-white px-3 py-1.5 text-xs font-bold text-taskoo-navy"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Stat Strip */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-orange-200 bg-white p-3.5">
          <p className="text-xs font-bold text-taskoo-muted">Pending / Completed</p>
          <p className="mt-1 font-display text-xl font-extrabold text-taskoo-navy">
            {pendingCount} / {completedCount}
          </p>
        </div>
        <div className="rounded-xl border border-taskoo-border bg-white p-3.5">
          <p className="text-xs font-bold text-taskoo-muted">Cash Collected</p>
          <p className="mt-1 font-mono text-xl font-extrabold text-taskoo-navy">
            ₹{ledger.totalCollected}
          </p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5">
          <p className="text-xs font-bold text-emerald-900">Cash Deposited</p>
          <p className="mt-1 font-mono text-xl font-extrabold text-emerald-800">
            ₹{ledger.totalDeposited}
          </p>
        </div>
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5">
          <p className="text-xs font-bold text-amber-900">Cash Currently Held</p>
          <p className="mt-1 font-mono text-xl font-extrabold text-amber-900">
            ₹{ledger.remaining}
          </p>
        </div>
      </div>

      {/* Balanced 2-column Desktop / Clean Stacked Mobile */}
      <div className="mt-5 grid items-start gap-6 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-6">
          <h2 className="font-display text-base font-extrabold text-taskoo-navy">
            Assigned Workers ({assignedWorkers.length})
          </h2>

          {assignedWorkers.length === 0 ? (
            <p className="rounded-xl border border-taskoo-border bg-white p-4 text-sm text-taskoo-muted">
              No workers assigned yet. Open <strong>Admin</strong> to assign Rahul Patil to{' '}
              {loggedAgent.code}.
            </p>
          ) : (
            assignedWorkers.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  setSelectedWorkerId(w.id);
                  setAmountInput(String(w.registrationFee));
                  setActionError('');
                  setActionSuccess('');
                }}
                className={`w-full rounded-xl border p-4 text-left ${
                  selectedWorker?.id === w.id
                    ? 'border-taskoo-orange bg-white ring-2 ring-taskoo-orange/40'
                    : 'border-taskoo-border bg-white hover:border-taskoo-blue'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-extrabold text-taskoo-navy">
                    {w.name} ({w.id})
                  </span>
                  <StatusBadge status={w.paymentStatus} />
                </div>
                <p className="mt-1 flex items-center gap-2 text-xs text-taskoo-muted">
                  <Phone className="h-3 w-3" /> {w.mobileNumber} •{' '}
                  <strong className="font-mono text-taskoo-navy">₹{w.registrationFee}</strong>
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-taskoo-muted">
                  <MapPin className="h-3 w-3 shrink-0" /> {w.address}
                </p>
              </button>
            ))
          )}
        </div>

        <div className="lg:col-span-6">
          {selectedWorker ? (
            <div className="rounded-2xl border border-taskoo-border bg-white p-5 shadow-card">
              <div className="flex items-center justify-between gap-2 border-b border-taskoo-border pb-3">
                <div>
                  <span className="font-mono text-xs font-bold text-taskoo-blue">
                    {selectedWorker.id}
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-taskoo-navy">
                    {selectedWorker.name}
                  </h3>
                </div>
                <span className="font-mono text-base font-extrabold text-taskoo-orange-hover">
                  ₹{isLocked ? 0 : selectedWorker.registrationFee}
                </span>
              </div>

              {actionError && (
                <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-rose-50 p-2.5 text-xs font-bold text-rose-800">
                  <AlertCircle className="h-4 w-4 shrink-0" /> {actionError}
                </p>
              )}
              {actionSuccess && (
                <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-emerald-50 p-2.5 text-xs font-bold text-emerald-900">
                  <CheckCircle2 className="h-4 w-4 shrink-0" /> {actionSuccess}
                </p>
              )}

              {isLocked && selectedCollection ? (
                <div className="mt-4 space-y-3">
                  <p className="flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-xs font-bold text-emerald-900">
                    <Lock className="h-4 w-4 shrink-0" />
                    Locked ({selectedCollection.receiptNumber}) — cannot be edited.
                  </p>
                  <button
                    type="button"
                    onClick={() => setReceiptModal(selectedCollection)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white"
                  >
                    <Receipt className="h-4 w-4" />
                    <span>View / Download Receipt</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={openConfirm} className="mt-4 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-taskoo-navy">Cash (₹)</label>
                      <input
                        type="number"
                        required
                        value={amountInput}
                        onChange={(e) => setAmountInput(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-base font-bold sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-taskoo-navy">
                        Worker OTP (Optional)
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={otpInput}
                        onChange={(e) => setOtpInput(e.target.value)}
                        placeholder="4-digit"
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-base sm:text-sm"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-taskoo-orange px-4 py-3.5 text-sm font-extrabold text-white hover:bg-taskoo-orange-hover"
                  >
                    CONFIRM CASH RECEIVED
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const res = markCollectionFailed({
                        workerId: selectedWorker.id,
                        agentId: loggedAgent.id,
                        reason: 'Unavailable during visit',
                      });
                      if (res.ok) setActionSuccess('Marked as COLLECTION_FAILED.');
                    }}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    <span>Mark Failed</span>
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-taskoo-border bg-white p-6 text-sm text-taskoo-muted">
              Select a worker on the left to record cash collection.
            </div>
          )}
        </div>
      </div>

      {showConfirmDialog && selectedWorker && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-taskoo-navy/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-elevated">
            <h3 className="font-display text-lg font-extrabold text-taskoo-navy">
              Confirm Cash Collection
            </h3>
            <p className="mt-2 text-sm text-taskoo-ink">
              Have you physically received{' '}
              <strong className="font-mono text-taskoo-orange-hover">
                ₹{selectedWorker.registrationFee}
              </strong>{' '}
              in cash from this worker (<strong>{selectedWorker.name}</strong>)?
            </p>
            <label className="mt-3 flex items-center gap-2 text-xs font-semibold text-taskoo-muted">
              <input
                type="checkbox"
                checked={ackChecked}
                onChange={(e) => setAckChecked(e.target.checked)}
                className="h-4 w-4 accent-emerald-700"
              />
              <span>Worker acknowledged handing over ₹{selectedWorker.registrationFee} cash</span>
            </label>
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => setShowConfirmDialog(false)}
                className="flex-1 rounded-lg border border-taskoo-border py-2.5 text-xs font-bold text-taskoo-navy"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!ackChecked}
                onClick={finalizeCollection}
                className="flex-1 rounded-lg bg-emerald-700 py-2.5 text-xs font-extrabold text-white disabled:opacity-50"
              >
                Yes, Cash Received
              </button>
            </div>
          </div>
        </div>
      )}

      <ReceiptModal
        collection={receiptModal}
        worker={selectedWorker ?? undefined}
        agent={loggedAgent}
        onClose={() => setReceiptModal(null)}
      />
    </div>
  );
};
