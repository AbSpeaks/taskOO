import React, { useState, useEffect } from 'react';
import { Banknote, CheckCircle2, Receipt, Phone, MapPin, UserCheck } from 'lucide-react';
import {
  DEMO_REGISTRATION_FEE,
  loadDemoSession,
  registerWorkerWithCash,
  saveDemoSession,
} from '../store';
import { useCashDemoState } from './DemoShellBanner';
import { StatusBadge } from './StatusBadge';
import { ReceiptModal } from './ReceiptModal';
import { CashCollection } from '../types';

const AREAS = ['Panchavati', 'Satpur', 'Ambad', 'CIDCO', 'Nashik Road', 'Gangapur Road'];
const TRADES = ['Plumber', 'Electrician', 'Painter', 'Mason', 'Carpenter', 'Helper', 'Driver', 'Cleaning'];

export const WorkerPortal: React.FC = () => {
  const state = useCashDemoState();
  const [view, setView] = useState<'status' | 'register'>('status');
  const [activeWorkerId, setActiveWorkerId] = useState<string>(() => {
    const sess = loadDemoSession();
    return sess?.role === 'worker' ? sess.workerId : state.workers[0]?.id ?? '';
  });
  const [lookupInput, setLookupInput] = useState('');
  const [lookupError, setLookupError] = useState('');
  const [justSubmitted, setJustSubmitted] = useState(false);

  // Registration form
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
      setLookupError('Worker not found. Try 9823111001 or WRK-1001.');
      return;
    }
    setLookupError('');
    setActiveWorkerId(found.id);
    setJustSubmitted(false);
    setView('status');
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
    setJustSubmitted(true);
    setView('status');
    setName('');
    setMobileNumber('');
    setAddress('');
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-taskoo-navy">Worker Portal</h1>
          <p className="text-xs text-taskoo-muted sm:text-sm">
            Register with ₹199 Cash &amp; check your payment status or receipt.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-taskoo-border bg-taskoo-surface p-1">
          <button
            type="button"
            onClick={() => setView('status')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-bold ${
              view === 'status' ? 'bg-taskoo-navy text-white' : 'text-taskoo-navy'
            }`}
          >
            Payment Status
          </button>
          <button
            type="button"
            onClick={() => setView('register')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-bold ${
              view === 'register' ? 'bg-taskoo-orange text-white' : 'text-taskoo-navy'
            }`}
          >
            + New Worker
          </button>
        </div>
      </div>

      {view === 'status' ? (
        <div className="mt-5 space-y-4">
          {/* Quick Lookup + Demo Record Switcher */}
          <div className="rounded-xl border border-taskoo-border bg-white p-4 shadow-sm">
            <form onSubmit={handleLookup} className="flex gap-2">
              <input
                type="text"
                value={lookupInput}
                onChange={(e) => setLookupInput(e.target.value)}
                placeholder="Enter Mobile, Name, or WRK-1001"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base sm:text-sm"
              />
              <button
                type="submit"
                className="shrink-0 rounded-lg bg-taskoo-navy px-4 py-2 text-xs font-bold text-white"
              >
                Find
              </button>
            </form>
            {lookupError && <p className="mt-2 text-xs font-semibold text-rose-700">{lookupError}</p>}

            <div className="mt-3 flex flex-wrap gap-1.5">
              {state.workers.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => {
                    setActiveWorkerId(w.id);
                    setJustSubmitted(false);
                    saveDemoSession({ role: 'worker', workerId: w.id });
                  }}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${
                    activeWorkerId === w.id
                      ? 'border-taskoo-orange bg-orange-50 text-taskoo-navy'
                      : 'border-taskoo-border bg-taskoo-surface text-taskoo-muted'
                  }`}
                >
                  {w.name} ({w.id})
                </button>
              ))}
            </div>
          </div>

          {activeWorker && (
            <div className="rounded-2xl border border-taskoo-border bg-white p-5 shadow-card">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-taskoo-border pb-3">
                <div>
                  <span className="font-mono text-xs font-bold text-taskoo-blue">
                    {activeWorker.id}
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-taskoo-navy">
                    {activeWorker.name}
                  </h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-taskoo-muted">
                    <Phone className="h-3.5 w-3.5" /> {activeWorker.mobileNumber} •{' '}
                    {activeWorker.trade}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-taskoo-muted">
                    <MapPin className="h-3.5 w-3.5" /> {activeWorker.address}
                  </p>
                </div>
                <StatusBadge status={activeWorker.paymentStatus} />
              </div>

              {(justSubmitted || activeWorker.paymentStatus === 'COLLECTION_PENDING') && (
                <p className="mt-4 rounded-xl border border-orange-200 bg-orange-50 p-3.5 text-xs leading-relaxed text-taskoo-navy">
                  Your registration has been submitted successfully. A TASKOO representative will
                  visit you to collect the registration fee. Your payment will be confirmed once
                  the cash is received.
                </p>
              )}

              <dl className="mt-4 space-y-2 rounded-xl bg-taskoo-surface p-4 text-sm">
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

              {activeWorker.paymentStatus === 'ASSIGNED_TO_AGENT' && assignedAgent && (
                <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-3.5 text-xs text-taskoo-navy">
                  <p className="flex items-center gap-1.5 font-bold">
                    <UserCheck className="h-4 w-4 text-taskoo-blue" />
                    <span>
                      Agent: {assignedAgent.name} ({assignedAgent.mobileNumber})
                    </span>
                  </p>
                  <p className="mt-1.5 font-semibold">
                    Handover Code (share only after paying ₹199):{' '}
                    <span className="font-mono text-sm font-extrabold text-taskoo-orange-hover">
                      {activeWorker.handoverOtp}
                    </span>
                  </p>
                </div>
              )}

              {activeCollection && (
                <button
                  type="button"
                  onClick={() => setReceiptModal(activeCollection)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-extrabold text-white hover:bg-emerald-800"
                >
                  <Receipt className="h-4 w-4" />
                  <span>View / Download Receipt ({activeCollection.receiptNumber})</span>
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <form
          onSubmit={handleRegister}
          className="mt-5 space-y-4 rounded-2xl border border-taskoo-border bg-white p-5 shadow-card"
        >
          <h2 className="font-display text-lg font-extrabold text-taskoo-navy">
            New Worker Registration (Cash ₹{DEMO_REGISTRATION_FEE})
          </h2>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-taskoo-navy">Worker Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rahul Patil"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-taskoo-navy">Mobile Number</label>
              <input
                type="tel"
                inputMode="tel"
                required
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="10-digit number"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base sm:text-sm"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-taskoo-navy">Work</label>
              <select
                value={trade}
                onChange={(e) => setTrade(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base sm:text-sm"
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
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base sm:text-sm"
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
              Home Address (for Agent Cash Visit)
            </label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House no., street, landmark"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base sm:text-sm"
            />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-orange-300 bg-orange-50 px-4 py-3 text-xs font-bold text-taskoo-navy">
            <span className="flex items-center gap-2">
              <Banknote className="h-4 w-4 text-taskoo-orange" />
              CASH COLLECTION BY TASKOO AGENT
            </span>
            <span className="font-mono text-sm">₹{DEMO_REGISTRATION_FEE}</span>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-taskoo-orange px-4 py-3.5 text-sm font-extrabold text-white hover:bg-taskoo-orange-hover"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Submit Registration (₹{DEMO_REGISTRATION_FEE} Cash)</span>
          </button>
        </form>
      )}

      <ReceiptModal
        collection={receiptModal}
        worker={receiptModal ? state.workers.find((w) => w.id === receiptModal.workerId) : undefined}
        agent={receiptModal ? state.agents.find((a) => a.id === receiptModal.agentId) : undefined}
        onClose={() => setReceiptModal(null)}
      />
    </div>
  );
};
