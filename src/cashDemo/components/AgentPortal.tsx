import React, { useState } from 'react';
import {
  Truck,
  LogOut,
  Lock,
  Banknote,
  Phone,
  MapPin,
  Calendar,
  Receipt,
  AlertCircle,
  CheckCircle2,
  XCircle,
  ArrowLeft,
} from 'lucide-react';
import {
  authenticateAgent,
  confirmCashCollection,
  getAgentCashLedger,
  loadDemoSession,
  markCollectionFailed,
  saveDemoSession,
} from '../store';
import { navigateTo, useCashDemoState } from './DemoShellBanner';
import { StatusBadge } from './StatusBadge';
import { ReceiptModal } from './ReceiptModal';
import { CashCollection, WorkerRegistration } from '../types';

export const AgentPortal: React.FC = () => {
  const state = useCashDemoState();
  const [loggedAgentId, setLoggedAgentId] = useState<string | null>(() => {
    const sess = loadDemoSession();
    return sess?.role === 'agent' ? sess.agentId : null;
  });

  // Login Form
  const [loginId, setLoginId] = useState('agent001@taskoo.demo');
  const [loginPin, setLoginPin] = useState('1234');
  const [loginError, setLoginError] = useState('');

  // Worker Detail + Collection Workflow State
  const [selectedWorkerId, setSelectedWorkerId] = useState<string | null>(null);
  const [amountInput, setAmountInput] = useState('199');
  const [otpInput, setOtpInput] = useState('');
  const [remarksInput, setRemarksInput] = useState('');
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
      setLoginError('Invalid agent credentials or inactive agent account.');
      return;
    }
    setLoginError('');
    setLoggedAgentId(agent.id);
    saveDemoSession({ role: 'agent', agentId: agent.id });
  };

  const handleLogout = () => {
    setLoggedAgentId(null);
    setSelectedWorkerId(null);
    saveDemoSession(null);
  };

  if (!loggedAgent) {
    return (
      <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
        <button
          type="button"
          onClick={() => navigateTo('/')}
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-bold text-taskoo-blue hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to TASKOO Home</span>
        </button>

        <div className="rounded-2xl border border-taskoo-border bg-white p-6 shadow-card">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-taskoo-navy text-white">
              <Truck className="h-5 w-5 text-taskoo-orange" />
            </div>
            <div>
              <h1 className="font-display text-xl font-extrabold text-taskoo-navy">
                Collection Agent Login
              </h1>
              <p className="text-xs text-taskoo-muted">Field Agent Cash Collection Portal</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-bold text-taskoo-navy">
                Agent Email or Code
              </label>
              <input
                type="text"
                required
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder="agent001@taskoo.demo or Agent 001"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-taskoo-navy">Agent PIN</label>
              <input
                type="password"
                required
                value={loginPin}
                onChange={(e) => setLoginPin(e.target.value)}
                placeholder="PIN"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
              />
            </div>

            {loginError && (
              <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-taskoo-orange px-4 py-3 text-sm font-extrabold text-white hover:bg-taskoo-orange-hover"
            >
              Sign In to Agent Portal
            </button>
          </form>

          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
            <p className="font-bold">Demo Agent Credentials:</p>
            <p className="mt-1 font-mono">
              agent001@taskoo.demo / PIN: 1234
              <br />
              agent002@taskoo.demo / PIN: 1234
            </p>
          </div>
        </div>
      </div>
    );
  }

  const assignedWorkers = state.workers.filter((w) => w.assignedAgentId === loggedAgent.id);
  const ledger = getAgentCashLedger(state, loggedAgent.id);
  const pendingWorkers = assignedWorkers.filter(
    (w) => w.paymentStatus === 'ASSIGNED_TO_AGENT' || w.paymentStatus === 'COLLECTION_FAILED',
  );
  const completedWorkers = assignedWorkers.filter(
    (w) =>
      w.paymentStatus === 'CASH_COLLECTED' ||
      w.paymentStatus === 'SETTLEMENT_PENDING' ||
      w.paymentStatus === 'SETTLED',
  );

  const selectedWorker: WorkerRegistration | null = selectedWorkerId
    ? assignedWorkers.find((w) => w.id === selectedWorkerId) ?? null
    : null;
  const selectedCollection = selectedWorker
    ? state.collections.find(
        (c) => c.workerId === selectedWorker.id && c.collectionStatus !== 'COLLECTION_FAILED',
      )
    : undefined;

  const isLocked =
    selectedWorker?.paymentStatus === 'CASH_COLLECTED' ||
    selectedWorker?.paymentStatus === 'SETTLEMENT_PENDING' ||
    selectedWorker?.paymentStatus === 'SETTLED';

  const openConfirmModal = (e: React.FormEvent) => {
    e.preventDefault();
    setActionError('');
    setActionSuccess('');
    if (!selectedWorker) return;
    if (Number(amountInput) !== selectedWorker.registrationFee) {
      setActionError(`Amount received must match ₹${selectedWorker.registrationFee}.`);
      return;
    }
    setShowConfirmDialog(true);
  };

  const finalizeCollection = () => {
    if (!selectedWorker) return;
    const res = confirmCashCollection({
      workerId: selectedWorker.id,
      agentId: loggedAgent.id,
      amount: Number(amountInput),
      workerOtpInput: otpInput,
      remarks: remarksInput,
    });
    setShowConfirmDialog(false);
    if (!res.ok) {
      setActionError(res.error ?? 'Could not confirm collection.');
      return;
    }
    setActionSuccess(
      `Cash collected! Receipt ${res.collection?.receiptNumber} generated for ${selectedWorker.name}.`,
    );
    setOtpInput('');
    setRemarksInput('');
  };

  const handleMarkFailed = () => {
    if (!selectedWorker) return;
    const res = markCollectionFailed({
      workerId: selectedWorker.id,
      agentId: loggedAgent.id,
      reason: remarksInput || 'Worker unavailable during visit',
    });
    if (!res.ok) {
      setActionError(res.error ?? 'Failed to update status.');
      return;
    }
    setActionSuccess(`Marked ${selectedWorker.name} as COLLECTION_FAILED.`);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Agent Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-taskoo-border pb-4">
        <div>
          <span className="font-mono text-xs font-bold text-taskoo-orange-hover">
            COLLECTION AGENT PORTAL • {loggedAgent.code}
          </span>
          <h1 className="font-display text-xl font-extrabold text-taskoo-navy sm:text-2xl">
            {loggedAgent.name}
          </h1>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-lg border border-taskoo-border bg-white px-3.5 py-2 text-xs font-bold text-taskoo-navy hover:bg-taskoo-surface"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Dashboard Summary Cards (Mobile-Friendly Grid) */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div className="rounded-xl border border-taskoo-border bg-white p-3.5 shadow-sm">
          <p className="text-[11px] font-bold text-taskoo-muted">Assigned Workers</p>
          <p className="mt-1 font-display text-2xl font-extrabold text-taskoo-navy">
            {assignedWorkers.length}
          </p>
        </div>
        <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-3.5 shadow-sm">
          <p className="text-[11px] font-bold text-orange-900">Pending Collections</p>
          <p className="mt-1 font-display text-2xl font-extrabold text-orange-800">
            {pendingWorkers.length}
          </p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 shadow-sm">
          <p className="text-[11px] font-bold text-emerald-900">Completed</p>
          <p className="mt-1 font-display text-2xl font-extrabold text-emerald-800">
            {completedWorkers.length}
          </p>
        </div>
        <div className="rounded-xl border border-taskoo-border bg-white p-3.5 shadow-sm">
          <p className="text-[11px] font-bold text-taskoo-muted">Cash Collected</p>
          <p className="mt-1 font-mono text-xl font-extrabold text-taskoo-navy">
            ₹{ledger.totalCollected}
          </p>
        </div>
        <div className="rounded-xl border border-taskoo-border bg-white p-3.5 shadow-sm">
          <p className="text-[11px] font-bold text-taskoo-muted">Cash Deposited</p>
          <p className="mt-1 font-mono text-xl font-extrabold text-emerald-700">
            ₹{ledger.totalDeposited}
          </p>
        </div>
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 shadow-sm">
          <p className="text-[11px] font-bold text-amber-900">Cash Currently Held</p>
          <p className="mt-1 font-mono text-xl font-extrabold text-amber-900">
            ₹{ledger.remaining}
          </p>
        </div>
      </div>

      {/* Main Workspace: Assigned Workers List + Mobile-Friendly Worker Details Page */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Assigned Workers List */}
        <div className="space-y-3 lg:col-span-6">
          <h2 className="font-display text-lg font-extrabold text-taskoo-navy">
            Assigned Workers ({assignedWorkers.length})
          </h2>

          {assignedWorkers.length === 0 ? (
            <div className="rounded-xl border border-taskoo-border bg-white p-6 text-sm text-taskoo-muted">
              No workers assigned to {loggedAgent.code} yet. Sign in to{' '}
              <strong className="font-mono text-taskoo-navy">/admin</strong> to assign Rahul Patil to{' '}
              {loggedAgent.code}.
            </div>
          ) : (
            assignedWorkers.map((worker) => {
              const selected = selectedWorkerId === worker.id;
              return (
                <button
                  key={worker.id}
                  type="button"
                  onClick={() => {
                    setSelectedWorkerId(worker.id);
                    setAmountInput(String(worker.registrationFee));
                    setActionError('');
                    setActionSuccess('');
                  }}
                  className={`w-full rounded-xl border p-4 text-left transition-all ${
                    selected
                      ? 'border-taskoo-orange bg-orange-50/40 ring-1 ring-taskoo-orange'
                      : 'border-taskoo-border bg-white hover:border-taskoo-blue'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[11px] font-bold text-taskoo-blue">
                        {worker.id}
                      </span>
                      <h3 className="font-display text-base font-extrabold text-taskoo-navy">
                        {worker.name}
                      </h3>
                    </div>
                    <StatusBadge status={worker.paymentStatus} />
                  </div>

                  <div className="mt-2 space-y-1 text-xs text-taskoo-muted">
                    <p className="flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-taskoo-blue" />
                      <span className="font-mono">{worker.mobileNumber}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-taskoo-orange" />
                      <span>{worker.address}</span>
                    </p>
                    <div className="flex items-center justify-between pt-1 text-xs">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(worker.createdAt).toLocaleDateString('en-IN')}
                      </span>
                      <span className="font-mono font-extrabold text-taskoo-navy">
                        Fee: ₹{worker.registrationFee}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Worker Details & Collection Confirmation */}
        <div className="lg:col-span-6">
          {selectedWorker ? (
            <div className="rounded-2xl border border-taskoo-border bg-white p-5 shadow-card sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-taskoo-border pb-4">
                <div>
                  <span className="font-mono text-xs font-bold text-taskoo-blue">
                    WORKER DETAILS • {selectedWorker.id}
                  </span>
                  <h2 className="mt-0.5 font-display text-xl font-extrabold text-taskoo-navy">
                    {selectedWorker.name}
                  </h2>
                </div>
                <StatusBadge status={selectedWorker.paymentStatus} />
              </div>

              <dl className="mt-4 space-y-2 rounded-xl border border-taskoo-border bg-taskoo-surface p-4 text-xs sm:text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-taskoo-muted">Mobile Number</dt>
                  <dd className="font-mono font-bold text-taskoo-navy">
                    {selectedWorker.mobileNumber}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-taskoo-muted">Visit Address</dt>
                  <dd className="text-right font-semibold text-taskoo-navy">
                    {selectedWorker.address}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-taskoo-muted">Work Trade</dt>
                  <dd className="font-semibold text-taskoo-navy">{selectedWorker.trade}</dd>
                </div>
                <div className="flex justify-between gap-2 border-t border-taskoo-border pt-2">
                  <dt className="font-bold text-taskoo-navy">Outstanding Cash Fee</dt>
                  <dd className="font-mono text-base font-extrabold text-taskoo-orange-hover">
                    ₹{isLocked ? 0 : selectedWorker.registrationFee}
                  </dd>
                </div>
              </dl>

              {actionError && (
                <p className="mt-4 flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs font-bold text-rose-800">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{actionError}</span>
                </p>
              )}

              {actionSuccess && (
                <p className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs font-bold text-emerald-900">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{actionSuccess}</span>
                </p>
              )}

              {isLocked && selectedCollection ? (
                <div className="mt-5 space-y-4">
                  <div className="flex items-start gap-2.5 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-xs text-emerald-950">
                    <Lock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <div>
                      <p className="font-bold">Confirmed Collection Locked</p>
                      <p className="mt-0.5">
                        Receipt <span className="font-mono font-bold">{selectedCollection.receiptNumber}</span>{' '}
                        cannot be modified or deleted by field agents.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReceiptModal(selectedCollection)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-800"
                  >
                    <Receipt className="h-4 w-4" />
                    <span>View / Download Receipt ({selectedCollection.receiptNumber})</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={openConfirmModal} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-taskoo-navy">
                      Cash Amount Physically Received (₹)
                    </label>
                    <div className="relative mt-1.5">
                      <Banknote className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-taskoo-orange" />
                      <input
                        type="number"
                        required
                        min={1}
                        value={amountInput}
                        onChange={(e) => setAmountInput(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 font-mono text-base font-bold text-taskoo-navy focus:border-taskoo-blue focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-taskoo-navy">
                      Worker Confirmation OTP (Optional Proof from Worker Portal)
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                      placeholder="4-digit code shown to worker (leave blank if unavailable)"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 font-mono text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-taskoo-navy">
                      Visit Remarks (Optional)
                    </label>
                    <input
                      type="text"
                      value={remarksInput}
                      onChange={(e) => setRemarksInput(e.target.value)}
                      placeholder="e.g. Verified worker ID & collected cash in person"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-taskoo-orange px-4 py-3.5 text-sm font-extrabold text-white shadow-sm hover:bg-taskoo-orange-hover"
                  >
                    CONFIRM CASH RECEIVED
                  </button>

                  <button
                    type="button"
                    onClick={handleMarkFailed}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-800 hover:bg-rose-100"
                  >
                    <XCircle className="h-4 w-4" />
                    <span>Mark Collection Failed (Worker Not Available / Refused)</span>
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-taskoo-border bg-white p-6 text-center text-sm text-taskoo-muted">
              Select a worker from your assigned list to open their details and collect cash.
            </div>
          )}
        </div>
      </div>

      {/* Physical Cash Confirmation Security Dialog */}
      {showConfirmDialog && selectedWorker && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-taskoo-navy/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm rounded-2xl border border-taskoo-border bg-white p-6 shadow-elevated">
            <h3 className="font-display text-lg font-extrabold text-taskoo-navy">
              Confirm Physical Cash Receipt
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-taskoo-ink">
              Have you physically received{' '}
              <strong className="font-mono text-taskoo-orange-hover">
                ₹{selectedWorker.registrationFee}
              </strong>{' '}
              in cash from this worker (<strong>{selectedWorker.name}</strong>)?
            </p>
            <p className="mt-2 text-xs text-taskoo-muted">
              Once confirmed, this collection record and receipt will be locked permanently.
            </p>
            <div className="mt-5 flex gap-2.5">
              <button
                type="button"
                onClick={() => setShowConfirmDialog(false)}
                className="flex-1 rounded-lg border border-taskoo-border bg-white px-4 py-2.5 text-xs font-bold text-taskoo-navy hover:bg-taskoo-surface"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={finalizeCollection}
                className="flex-1 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-800"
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
