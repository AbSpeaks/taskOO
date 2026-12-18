import React, { useState, useEffect } from 'react';
import {
  User,
  Banknote,
  CheckCircle2,
  Receipt,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
  ArrowLeft,
} from 'lucide-react';
import {
  DEMO_REGISTRATION_FEE,
  loadDemoSession,
  registerWorkerWithCash,
  saveDemoSession,
} from '../store';
import { navigateTo, useCashDemoState } from './DemoShellBanner';
import { StatusBadge } from './StatusBadge';
import { ReceiptModal } from './ReceiptModal';
import { CashCollection } from '../types';

const AREAS = [
  'Panchavati',
  'Satpur',
  'Ambad',
  'CIDCO',
  'Nashik Road',
  'Gangapur Road',
  'College Road',
  'Indira Nagar',
];

const TRADES = [
  'Plumber',
  'Electrician',
  'Painter',
  'Mason (Gavandi)',
  'Carpenter',
  'Helper / Daily Worker',
  'Driver / Tempo',
  'Cleaning',
];

export const WorkerPortal: React.FC = () => {
  const state = useCashDemoState();
  const [activeWorkerId, setActiveWorkerId] = useState<string>(() => {
    const sess = loadDemoSession();
    return sess?.role === 'worker' ? sess.workerId : state.workers[0]?.id ?? '';
  });
  const [lookupInput, setLookupInput] = useState('');
  const [lookupError, setLookupError] = useState('');
  const [justSubmittedBanner, setJustSubmittedBanner] = useState(false);

  // New Registration Form State
  const [name, setName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [address, setAddress] = useState('');
  const [area, setArea] = useState(AREAS[0]);
  const [trade, setTrade] = useState(TRADES[0]);
  const [receiptModal, setReceiptModal] = useState<CashCollection | null>(null);

  useEffect(() => {
    if (!state.workers.some((w) => w.id === activeWorkerId)) {
      setActiveWorkerId(state.workers[0]?.id ?? '');
    }
  }, [state.workers, activeWorkerId]);

  const activeWorker = state.workers.find((w) => w.id === activeWorkerId) ?? null;
  const assignedAgent = activeWorker?.assignedAgentId
    ? state.agents.find((a) => a.id === activeWorker.assignedAgentId)
    : undefined;
  const activeCollection = activeWorker
    ? state.collections.find(
        (c) => c.workerId === activeWorker.id && c.collectionStatus !== 'COLLECTION_FAILED',
      )
    : undefined;

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const q = lookupInput.trim().toLowerCase();
    const found = state.workers.find(
      (w) =>
        w.mobileNumber.toLowerCase() === q ||
        w.id.toLowerCase() === q ||
        w.name.toLowerCase().includes(q),
    );
    if (!found) {
      setLookupError('No worker record found for that mobile number, Worker ID, or name.');
      return;
    }
    setLookupError('');
    setActiveWorkerId(found.id);
    setJustSubmittedBanner(false);
    saveDemoSession({ role: 'worker', workerId: found.id });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobileNumber.trim()) return;
    const { worker } = registerWorkerWithCash({
      name,
      mobileNumber,
      address,
      area,
      trade,
    });
    setActiveWorkerId(worker.id);
    saveDemoSession({ role: 'worker', workerId: worker.id });
    setJustSubmittedBanner(true);
    setName('');
    setMobileNumber('');
    setAddress('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={() => navigateTo('/')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-taskoo-blue hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to TASKOO Home</span>
          </button>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-taskoo-navy sm:text-3xl">
            Worker Portal — Registration &amp; Cash Payment Status
          </h1>
          <p className="mt-1 text-sm text-taskoo-muted">
            Register with physical Cash Collection by TASKOO Agent, track payment status, and
            download your cash receipt.
          </p>
        </div>

        {/* Quick Worker Lookup / Switcher */}
        <form onSubmit={handleLookup} className="flex w-full max-w-sm items-center gap-2">
          <input
            type="text"
            value={lookupInput}
            onChange={(e) => setLookupInput(e.target.value)}
            placeholder="Lookup mobile / WRK-1001 / Rahul"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
          />
          <button
            type="submit"
            className="shrink-0 rounded-lg bg-taskoo-navy px-3.5 py-2 text-xs font-bold text-white hover:bg-taskoo-navy-mid"
          >
            Check
          </button>
        </form>
      </div>

      {lookupError && (
        <p className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-800">
          {lookupError}
        </p>
      )}

      {/* Demo Switcher Chips for Existing Worker Records */}
      <div className="mb-6 flex flex-wrap items-center gap-2 rounded-xl border border-taskoo-border bg-taskoo-surface px-4 py-3">
        <span className="text-xs font-bold text-taskoo-muted">Demo Worker Records:</span>
        {state.workers.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => {
              setActiveWorkerId(w.id);
              setJustSubmittedBanner(false);
              saveDemoSession({ role: 'worker', workerId: w.id });
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
              activeWorkerId === w.id
                ? 'border-taskoo-orange bg-orange-50 text-taskoo-navy ring-1 ring-taskoo-orange'
                : 'border-taskoo-border bg-white text-taskoo-muted hover:text-taskoo-navy'
            }`}
          >
            <User className="h-3.5 w-3.5" />
            <span>
              {w.name} ({w.id})
            </span>
          </button>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Column: Active Worker Payment Status & Receipt */}
        <div className="space-y-5 lg:col-span-6">
          {activeWorker ? (
            <div className="rounded-2xl border border-taskoo-border bg-white p-5 shadow-card sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-taskoo-border pb-4">
                <div>
                  <span className="font-mono text-xs font-bold text-taskoo-blue">
                    {activeWorker.id}
                  </span>
                  <h2 className="mt-0.5 font-display text-xl font-extrabold text-taskoo-navy">
                    {activeWorker.name}
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-taskoo-muted">
                    <Phone className="h-3.5 w-3.5 text-taskoo-blue" />
                    <span>{activeWorker.mobileNumber}</span>
                    <span>•</span>
                    <span>{activeWorker.trade}</span>
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-taskoo-muted">
                    <MapPin className="h-3.5 w-3.5 text-taskoo-orange" />
                    <span>{activeWorker.address}</span>
                  </p>
                </div>

                <StatusBadge status={activeWorker.paymentStatus} />
              </div>

              {(justSubmittedBanner || activeWorker.paymentStatus === 'COLLECTION_PENDING') && (
                <div className="mt-4 rounded-xl border border-orange-200 bg-orange-50 p-4 text-xs leading-relaxed text-taskoo-navy sm:text-sm">
                  <p className="font-bold">Registration Status: {activeWorker.registrationStatus}</p>
                  <p className="mt-1">
                    Your registration has been submitted successfully. A TASKOO representative will
                    visit you to collect the registration fee. Your payment will be confirmed once
                    the cash is received.
                  </p>
                </div>
              )}

              {/* Payment Summary */}
              <div className="mt-5 rounded-xl border border-taskoo-border bg-taskoo-surface p-4">
                <h3 className="font-display text-sm font-extrabold text-taskoo-navy">
                  Registration Payment Details (Read-Only)
                </h3>
                <dl className="mt-3 space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <dt className="text-taskoo-muted">Registration Fee</dt>
                    <dd className="font-mono font-extrabold text-taskoo-navy">
                      ₹{activeWorker.registrationFee}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-taskoo-muted">Payment Method</dt>
                    <dd className="font-bold text-taskoo-navy">Cash</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-taskoo-muted">Status</dt>
                    <dd>
                      <StatusBadge status={activeWorker.paymentStatus} />
                    </dd>
                  </div>
                  {activeCollection && (
                    <div className="flex justify-between border-t border-taskoo-border pt-2">
                      <dt className="text-taskoo-muted">Receipt Number</dt>
                      <dd className="font-mono font-extrabold text-emerald-700">
                        {activeCollection.receiptNumber}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Assigned Agent & Worker Handover OTP */}
              {activeWorker.paymentStatus === 'ASSIGNED_TO_AGENT' && assignedAgent && (
                <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-4 text-xs text-taskoo-navy">
                  <div className="flex items-center gap-2 font-bold">
                    <UserCheck className="h-4 w-4 text-taskoo-blue" />
                    <span>Assigned Collection Agent: {assignedAgent.name}</span>
                  </div>
                  <p className="mt-1 text-taskoo-muted">
                    Agent Mobile: <strong className="font-mono">{assignedAgent.mobileNumber}</strong>
                  </p>
                  <div className="mt-3 flex items-center justify-between rounded-lg border border-sky-300 bg-white px-3 py-2">
                    <span className="font-semibold text-taskoo-navy">
                      Worker Cash Handover OTP (Share only after paying ₹199):
                    </span>
                    <span className="font-mono text-base font-extrabold text-taskoo-orange-hover">
                      {activeWorker.handoverOtp}
                    </span>
                  </div>
                </div>
              )}

              {/* Receipt Button when Paid */}
              {activeCollection && (
                <div className="mt-5 flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2.5 text-xs text-emerald-950">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
                    <div>
                      <p className="font-bold">Cash Payment Confirmed</p>
                      <p className="text-emerald-800">
                        Receipt <span className="font-mono font-bold">{activeCollection.receiptNumber}</span>{' '}
                        collected on{' '}
                        {new Date(activeCollection.collectedAt).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReceiptModal(activeCollection)}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                  >
                    <Receipt className="h-4 w-4" />
                    <span>View Receipt</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-taskoo-border bg-white p-6 text-center text-sm text-taskoo-muted">
              No worker selected. Register a new worker on the right or pick a demo record above.
            </div>
          )}
        </div>

        {/* Right Column: New Worker Registration with Cash Payment Method */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-taskoo-border bg-white p-5 shadow-card sm:p-6">
            <span className="inline-block rounded bg-orange-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-taskoo-orange-hover">
              WORKER REGISTRATION (CASH COD DEMO)
            </span>
            <h2 className="mt-2 font-display text-xl font-extrabold text-taskoo-navy">
              New Worker Cash Registration
            </h2>
            <p className="mt-1 text-xs text-taskoo-muted sm:text-sm">
              Complete registration, review the ₹199 fee, and select physical cash collection by a
              TASKOO agent.
            </p>

            <form onSubmit={handleRegister} className="mt-5 space-y-4">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-taskoo-navy">Worker Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Patil"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-taskoo-navy">
                    10-Digit Mobile Number
                  </label>
                  <input
                    type="tel"
                    inputMode="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="e.g. 9823111002"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-taskoo-navy">Work / Skill</label>
                  <select
                    value={trade}
                    onChange={(e) => setTrade(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
                  >
                    {TRADES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-taskoo-navy">Nashik Area</label>
                  <select
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
                  >
                    {AREAS.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-taskoo-navy">
                  Home / Visit Address in Nashik
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House no., lane, landmark for agent visit"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
                />
              </div>

              {/* Payment Method Section (Strictly Physical Cash Only) */}
              <div className="rounded-xl border-2 border-taskoo-orange bg-orange-50/70 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-taskoo-orange-hover">
                    Payment Method
                  </span>
                  <span className="font-mono text-sm font-extrabold text-taskoo-navy">
                    Registration Fee: ₹{DEMO_REGISTRATION_FEE}
                  </span>
                </div>

                <label className="mt-2.5 flex cursor-pointer items-start gap-2.5 rounded-lg border border-orange-300 bg-white p-3">
                  <input
                    type="radio"
                    name="cashPaymentMethod"
                    checked
                    readOnly
                    className="mt-0.5 h-4 w-4 accent-orange-600"
                  />
                  <div className="text-xs">
                    <p className="flex items-center gap-1.5 font-extrabold text-taskoo-navy">
                      <Banknote className="h-4 w-4 text-taskoo-orange" />
                      <span>CASH COLLECTION BY TASKOO AGENT</span>
                    </p>
                    <p className="mt-0.5 text-taskoo-muted">
                      Physical cash only. No UPI, cards, or online payment. Status begins as{' '}
                      <strong className="font-mono text-taskoo-navy">COLLECTION_PENDING</strong>.
                    </p>
                  </div>
                </label>
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-[11px] text-taskoo-navy">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-taskoo-blue" />
                <span>
                  Demo record (`demoMode = true`). Workers cannot self-mark payment as paid; a
                  TASKOO collection agent confirms cash receipt after visiting you.
                </span>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-taskoo-orange px-5 py-3.5 text-sm font-extrabold text-white shadow-sm hover:bg-taskoo-orange-hover"
              >
                Submit Registration (Pay ₹{DEMO_REGISTRATION_FEE} in Cash to Agent)
              </button>
            </form>
          </div>
        </div>
      </div>

      <ReceiptModal
        collection={receiptModal}
        worker={receiptModal ? state.workers.find((w) => w.id === receiptModal.workerId) : undefined}
        agent={receiptModal ? state.agents.find((a) => a.id === receiptModal.agentId) : undefined}
        onClose={() => setReceiptModal(null)}
      />
    </div>
  );
};
