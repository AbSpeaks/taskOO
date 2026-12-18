import React, { useState } from 'react';
import {
  Shield,
  LogOut,
  Users,
  IndianRupee,
  UserPlus,
  Receipt,
  Download,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  assignWorkerToAgent,
  authenticateAdmin,
  DEMO_ADMIN_EMAIL,
  DEMO_ADMIN_PIN,
  getAgentCashLedger,
  loadDemoSession,
  recordAgentSettlement,
  saveDemoSession,
  toggleAgentStatus,
  upsertCollectionAgent,
} from '../store';
import { useCashDemoState } from './DemoShellBanner';
import { StatusBadge } from './StatusBadge';
import { ReceiptModal } from './ReceiptModal';
import { CashCollection, CollectionAgent } from '../types';

type AdminTab = 'overview' | 'agents';

export const AdminPortal: React.FC = () => {
  const state = useCashDemoState();
  const [adminEmail, setAdminEmail] = useState<string | null>(() => {
    const sess = loadDemoSession();
    return sess?.role === 'admin' ? sess.adminEmail : null;
  });

  const [loginEmail, setLoginEmail] = useState(DEMO_ADMIN_EMAIL);
  const [loginPin, setLoginPin] = useState(DEMO_ADMIN_PIN);
  const [loginError, setLoginError] = useState('');

  const [tab, setTab] = useState<AdminTab>('overview');
  const [bannerMsg, setBannerMsg] = useState('');
  const [bannerErr, setBannerErr] = useState('');
  const [receiptModal, setReceiptModal] = useState<CashCollection | null>(null);
  const [selectedAssignments, setSelectedAssignments] = useState<Record<string, string>>({});

  const [depositInputs, setDepositInputs] = useState<Record<string, string>>({});
  const [remarkInputs, setRemarkInputs] = useState<Record<string, string>>({});

  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [agentCode, setAgentCode] = useState('');
  const [agentName, setAgentName] = useState('');
  const [agentMobile, setAgentMobile] = useState('');
  const [agentEmail, setAgentEmail] = useState('');
  const [agentPin, setAgentPin] = useState('1234');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authenticateAdmin(loginEmail, loginPin)) {
      setLoginError('Invalid admin credentials.');
      return;
    }
    setLoginError('');
    setAdminEmail(loginEmail.trim());
    saveDemoSession({ role: 'admin', adminEmail: loginEmail.trim() });
  };

  if (!adminEmail) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="grid items-center gap-6 rounded-2xl border border-taskoo-border bg-white p-6 shadow-card sm:p-8 md:grid-cols-2">
          <div>
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-taskoo-navy text-white">
              <Shield className="h-5 w-5 text-taskoo-orange" />
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-taskoo-navy">
              Admin Cash Collections
            </h1>
            <p className="mt-1.5 text-sm text-taskoo-muted">
              Assign pending workers to field agents, monitor physical cash collected, and confirm
              agent settlement deposits.
            </p>
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
              <p className="font-bold">Demo Admin Login:</p>
              <p className="mt-1 font-mono">
                {DEMO_ADMIN_EMAIL} / PIN: {DEMO_ADMIN_PIN}
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-taskoo-navy">Admin Email</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-taskoo-navy">Admin PIN</label>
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
              className="w-full rounded-xl bg-taskoo-navy px-4 py-3 text-sm font-extrabold text-white"
            >
              Sign In as Admin
            </button>
          </form>
        </div>
      </div>
    );
  }

  const activeAgents = state.agents.filter((a) => a.status === 'ACTIVE');
  const totalCollectedAll = state.collections.reduce((sum, c) => sum + c.amount, 0);
  const totalDepositedAll = state.settlements.reduce((sum, s) => sum + s.amountDeposited, 0);
  const totalRemainingAll = Math.max(0, totalCollectedAll - totalDepositedAll);

  const handleAssign = (workerId: string) => {
    setBannerMsg('');
    setBannerErr('');
    const chosen = selectedAssignments[workerId] || activeAgents[0]?.id || '';
    const res = assignWorkerToAgent(workerId, chosen);
    if (!res.ok) {
      setBannerErr(res.error || 'Could not assign.');
      return;
    }
    const ag = state.agents.find((a) => a.id === chosen);
    setBannerMsg(`Assigned ${workerId} to ${ag?.code ?? chosen} (ASSIGNED_TO_AGENT).`);
  };

  const handleDeposit = (agentId: string, remaining: number) => {
    setBannerMsg('');
    setBannerErr('');
    const amount = Number(depositInputs[agentId] ?? remaining);
    const res = recordAgentSettlement({
      agentId,
      depositAmount: amount,
      receivedBy: adminEmail,
      remarks: remarkInputs[agentId] || 'Cash received at office',
    });
    if (!res.ok) {
      setBannerErr(res.error || 'Could not record deposit.');
      return;
    }
    setBannerMsg(
      `Deposited ₹${res.settlement?.amountDeposited}. Status: ${res.settlement?.settlementStatus}.`,
    );
    setRemarkInputs((prev) => ({ ...prev, [agentId]: '' }));
  };

  const downloadCsv = () => {
    const rows = [
      'AgentCode,AgentName,Collected,Deposited,Remaining',
      ...state.agents.map((a) => {
        const l = getAgentCashLedger(state, a.id);
        return `"${a.code}","${a.name}",${l.totalCollected},${l.totalDeposited},${l.remaining}`;
      }),
    ].join('\n');
    const blob = new Blob([rows], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'taskoo-cash-settlement.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const saveAgent = (e: React.FormEvent) => {
    e.preventDefault();
    upsertCollectionAgent({
      id: editingId,
      code: agentCode,
      name: agentName,
      mobileNumber: agentMobile,
      email: agentEmail,
      pin: agentPin,
      status: 'ACTIVE',
    });
    setBannerMsg(editingId ? `Updated ${agentName}.` : `Added ${agentName}.`);
    setEditingId(undefined);
    setAgentCode('');
    setAgentName('');
    setAgentMobile('');
    setAgentEmail('');
  };

  const editAgent = (a: CollectionAgent) => {
    setEditingId(a.id);
    setAgentCode(a.code);
    setAgentName(a.name);
    setAgentMobile(a.mobileNumber);
    setAgentEmail(a.email);
    setAgentPin(a.pin);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-taskoo-border pb-3">
        <div>
          <p className="font-mono text-xs font-bold text-taskoo-blue">ADMIN → CASH COLLECTIONS</p>
          <h1 className="font-display text-2xl font-extrabold text-taskoo-navy">
            Collections &amp; Settlement
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('overview')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold ${
              tab === 'overview'
                ? 'bg-taskoo-navy text-white'
                : 'border border-taskoo-border bg-white text-taskoo-navy'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Workers &amp; Settlement</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('agents')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold ${
              tab === 'agents'
                ? 'bg-taskoo-navy text-white'
                : 'border border-taskoo-border bg-white text-taskoo-navy'
            }`}
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>Manage Agents</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setAdminEmail(null);
              saveDemoSession(null);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-taskoo-border bg-white px-3 py-2 text-xs font-bold text-taskoo-navy"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-taskoo-border bg-white p-3.5">
          <p className="text-xs font-bold text-taskoo-muted">Total Workers</p>
          <p className="mt-1 font-display text-2xl font-extrabold text-taskoo-navy">
            {state.workers.length}
          </p>
        </div>
        <div className="rounded-xl border border-taskoo-border bg-white p-3.5">
          <p className="text-xs font-bold text-taskoo-muted">Cash Collected</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-taskoo-navy">
            ₹{totalCollectedAll}
          </p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5">
          <p className="text-xs font-bold text-emerald-900">Deposited</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-emerald-800">
            ₹{totalDepositedAll}
          </p>
        </div>
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5">
          <p className="text-xs font-bold text-amber-900">Cash With Agents</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-amber-900">
            ₹{totalRemainingAll}
          </p>
        </div>
      </div>

      {bannerMsg && (
        <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 shrink-0" /> {bannerMsg}
        </p>
      )}
      {bannerErr && (
        <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-800">
          <AlertCircle className="h-4 w-4 shrink-0" /> {bannerErr}
        </p>
      )}

      {/* VIEW 1: Workers + Cash Settlement Side by Side */}
      {tab === 'overview' && (
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          {/* Left: Workers Assignment & Monitoring */}
          <div className="space-y-3 lg:col-span-7">
            <h2 className="font-display text-lg font-extrabold text-taskoo-navy">
              Workers &amp; Collection Monitoring
            </h2>

            {state.workers.map((w) => {
              const col = state.collections.find(
                (c) => c.workerId === w.id && c.collectionStatus !== 'COLLECTION_FAILED',
              );
              const assigned = w.assignedAgentId
                ? state.agents.find((a) => a.id === w.assignedAgentId)
                : undefined;
              const isLocked =
                w.paymentStatus === 'CASH_COLLECTED' ||
                w.paymentStatus === 'SETTLEMENT_PENDING' ||
                w.paymentStatus === 'SETTLED';
              const picked =
                selectedAssignments[w.id] ?? w.assignedAgentId ?? activeAgents[0]?.id ?? '';

              return (
                <div
                  key={w.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-taskoo-border bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-taskoo-blue">{w.id}</span>
                      <span className="font-display text-base font-extrabold text-taskoo-navy">
                        {w.name}
                      </span>
                      <StatusBadge status={w.paymentStatus} />
                    </div>
                    <p className="mt-1 text-xs text-taskoo-muted">
                      {w.mobileNumber} • {w.address} • ₹{w.registrationFee}
                      {assigned ? ` • ${assigned.code}` : ''}
                    </p>
                  </div>

                  {!isLocked ? (
                    <div className="flex items-center gap-2">
                      <select
                        value={picked}
                        onChange={(e) =>
                          setSelectedAssignments((p) => ({ ...p, [w.id]: e.target.value }))
                        }
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold"
                      >
                        {activeAgents.map((ag) => (
                          <option key={ag.id} value={ag.id}>
                            {ag.code}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => handleAssign(w.id)}
                        className="rounded-lg bg-taskoo-orange px-3.5 py-2 text-xs font-extrabold text-white"
                      >
                        {assigned ? 'Reassign' : 'Assign'}
                      </button>
                    </div>
                  ) : (
                    col && (
                      <button
                        type="button"
                        onClick={() => setReceiptModal(col)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 font-mono text-xs font-bold text-emerald-800"
                      >
                        <Receipt className="h-3.5 w-3.5" />
                        <span>{col.receiptNumber}</span>
                      </button>
                    )
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Agent Cash Settlement */}
          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-1.5 font-display text-lg font-extrabold text-taskoo-navy">
                <IndianRupee className="h-4 w-4 text-taskoo-orange" />
                <span>Cash Settlement</span>
              </h2>
              <button
                type="button"
                onClick={downloadCsv}
                className="inline-flex items-center gap-1 rounded-lg border border-taskoo-border bg-white px-2.5 py-1.5 text-xs font-bold text-taskoo-navy"
              >
                <Download className="h-3.5 w-3.5" />
                <span>CSV</span>
              </button>
            </div>

            {state.agents.map((ag) => {
              const l = getAgentCashLedger(state, ag.id);
              return (
                <div
                  key={ag.id}
                  className="rounded-xl border border-taskoo-border bg-white p-4 shadow-sm"
                >
                  <h3 className="font-display text-sm font-extrabold text-taskoo-navy">
                    {ag.name}
                  </h3>
                  <div className="mt-2 grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="rounded-lg bg-taskoo-surface p-2">
                      <span className="block text-[11px] text-taskoo-muted">Collected</span>
                      <strong className="font-mono text-taskoo-navy">₹{l.totalCollected}</strong>
                    </div>
                    <div className="rounded-lg bg-emerald-50 p-2">
                      <span className="block text-[11px] text-emerald-900">Deposited</span>
                      <strong className="font-mono text-emerald-800">₹{l.totalDeposited}</strong>
                    </div>
                    <div className="rounded-lg bg-amber-50 p-2">
                      <span className="block text-[11px] text-amber-900">Remaining</span>
                      <strong className="font-mono text-amber-900">₹{l.remaining}</strong>
                    </div>
                  </div>

                  {l.remaining > 0 && (
                    <div className="mt-3 space-y-2 border-t border-taskoo-border pt-3">
                      <div className="flex gap-2">
                        <input
                          type="number"
                          min={1}
                          max={l.remaining}
                          value={depositInputs[ag.id] ?? String(l.remaining)}
                          onChange={(e) =>
                            setDepositInputs((p) => ({ ...p, [ag.id]: e.target.value }))
                          }
                          className="w-24 rounded-lg border border-slate-300 px-2.5 py-1.5 font-mono text-xs font-bold"
                        />
                        <input
                          type="text"
                          value={remarkInputs[ag.id] ?? ''}
                          onChange={(e) =>
                            setRemarkInputs((p) => ({ ...p, [ag.id]: e.target.value }))
                          }
                          placeholder="Remarks"
                          className="flex-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeposit(ag.id, l.remaining)}
                        className="w-full rounded-lg bg-emerald-700 px-3 py-2 text-xs font-extrabold text-white"
                      >
                        Confirm Receipt of Cash
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 2: Agent Management */}
      {tab === 'agents' && (
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-7">
            <h2 className="font-display text-lg font-extrabold text-taskoo-navy">
              Collection Agents ({state.agents.length})
            </h2>
            {state.agents.map((a) => (
              <div
                key={a.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-taskoo-border bg-white p-4 shadow-sm"
              >
                <div>
                  <p className="font-display text-sm font-extrabold text-taskoo-navy">{a.name}</p>
                  <p className="text-xs text-taskoo-muted">
                    {a.email} • {a.mobileNumber} • {a.status}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => editAgent(a)}
                    className="rounded border border-taskoo-border px-2.5 py-1 text-xs font-bold"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleAgentStatus(a.id)}
                    className="rounded border border-taskoo-border px-2.5 py-1 text-xs font-bold"
                  >
                    {a.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={saveAgent}
            className="space-y-3 rounded-2xl border border-taskoo-border bg-white p-5 shadow-card lg:col-span-5"
          >
            <h3 className="font-display text-base font-extrabold text-taskoo-navy">
              {editingId ? 'Edit Agent' : 'Add New Agent'}
            </h3>
            <input
              type="text"
              required
              value={agentCode}
              onChange={(e) => setAgentCode(e.target.value)}
              placeholder="Code (e.g. Agent 003)"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              placeholder="Full Name"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="tel"
              required
              value={agentMobile}
              onChange={(e) => setAgentMobile(e.target.value)}
              placeholder="Mobile Number"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="email"
              required
              value={agentEmail}
              onChange={(e) => setAgentEmail(e.target.value)}
              placeholder="Login Email"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              value={agentPin}
              onChange={(e) => setAgentPin(e.target.value)}
              placeholder="PIN"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-taskoo-navy px-4 py-2.5 text-xs font-extrabold text-white"
            >
              {editingId ? 'Save Changes' : 'Add Agent'}
            </button>
          </form>
        </div>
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
