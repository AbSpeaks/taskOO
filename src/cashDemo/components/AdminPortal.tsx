import React, { useState } from 'react';
import {
  Shield,
  LogOut,
  Users,
  ClipboardList,
  IndianRupee,
  UserPlus,
  Receipt,
  Download,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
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
import { navigateTo, useCashDemoState } from './DemoShellBanner';
import { StatusBadge } from './StatusBadge';
import { ReceiptModal } from './ReceiptModal';
import { CashCollection, CollectionAgent } from '../types';

type AdminTab = 'assign' | 'monitoring' | 'settlement' | 'agents';

export const AdminPortal: React.FC = () => {
  const state = useCashDemoState();
  const [adminEmail, setAdminEmail] = useState<string | null>(() => {
    const sess = loadDemoSession();
    return sess?.role === 'admin' ? sess.adminEmail : null;
  });

  // Login State
  const [loginEmail, setLoginEmail] = useState(DEMO_ADMIN_EMAIL);
  const [loginPin, setLoginPin] = useState(DEMO_ADMIN_PIN);
  const [loginError, setLoginError] = useState('');

  // Active Tab
  const [tab, setTab] = useState<AdminTab>('assign');
  const [bannerMsg, setBannerMsg] = useState('');
  const [bannerErr, setBannerErr] = useState('');
  const [receiptModal, setReceiptModal] = useState<CashCollection | null>(null);

  // Assign Worker state
  const [selectedAssignments, setSelectedAssignments] = useState<Record<string, string>>({});

  // Settlement Form state
  const [settleAgentId, setSettleAgentId] = useState('agent-001');
  const [depositInput, setDepositInput] = useState('199');
  const [settleRemarks, setSettleRemarks] = useState('');

  // Agent Management Form state
  const [editingAgentId, setEditingAgentId] = useState<string | undefined>(undefined);
  const [agentCode, setAgentCode] = useState('');
  const [agentName, setAgentName] = useState('');
  const [agentMobile, setAgentMobile] = useState('');
  const [agentEmail, setAgentEmail] = useState('');
  const [agentPin, setAgentPin] = useState('1234');
  const [historyAgentId, setHistoryAgentId] = useState<string | null>(null);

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

  const handleLogout = () => {
    setAdminEmail(null);
    saveDemoSession(null);
  };

  if (!adminEmail) {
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
              <Shield className="h-5 w-5 text-taskoo-orange" />
            </div>
            <div>
              <h1 className="font-display text-xl font-extrabold text-taskoo-navy">
                Admin Dashboard Login
              </h1>
              <p className="text-xs text-taskoo-muted">Cash Collections &amp; Agent Reconciliation</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-bold text-taskoo-navy">Admin Email</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-base text-taskoo-ink focus:border-taskoo-blue focus:outline-none sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-taskoo-navy">Admin PIN</label>
              <input
                type="password"
                required
                value={loginPin}
                onChange={(e) => setLoginPin(e.target.value)}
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
              className="w-full rounded-lg bg-taskoo-navy px-4 py-3 text-sm font-extrabold text-white hover:bg-taskoo-navy-mid"
            >
              Sign In as Admin
            </button>
          </form>

          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
            <p className="font-bold">Demo Admin Credentials:</p>
            <p className="mt-1 font-mono">
              Email: {DEMO_ADMIN_EMAIL}
              <br />
              PIN: {DEMO_ADMIN_PIN}
            </p>
          </div>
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
    const chosenAgentId = selectedAssignments[workerId] || activeAgents[0]?.id || '';
    const res = assignWorkerToAgent(workerId, chosenAgentId);
    if (!res.ok) {
      setBannerErr(res.error || 'Could not assign worker.');
      return;
    }
    const agent = state.agents.find((a) => a.id === chosenAgentId);
    setBannerMsg(`Assigned ${workerId} to ${agent?.code ?? chosenAgentId} (ASSIGNED_TO_AGENT).`);
  };

  const handleRecordSettlement = (e: React.FormEvent) => {
    e.preventDefault();
    setBannerMsg('');
    setBannerErr('');
    const res = recordAgentSettlement({
      agentId: settleAgentId,
      depositAmount: Number(depositInput),
      receivedBy: adminEmail,
      remarks: settleRemarks,
    });
    if (!res.ok) {
      setBannerErr(res.error || 'Could not record cash deposit.');
      return;
    }
    setBannerMsg(
      `Cash deposit ₹${res.settlement?.amountDeposited} confirmed. Status updated to ${res.settlement?.settlementStatus}.`,
    );
    setSettleRemarks('');
  };

  const handleSaveAgent = (e: React.FormEvent) => {
    e.preventDefault();
    setBannerMsg('');
    setBannerErr('');
    upsertCollectionAgent({
      id: editingAgentId,
      code: agentCode,
      name: agentName,
      mobileNumber: agentMobile,
      email: agentEmail,
      pin: agentPin,
      status: 'ACTIVE',
    });
    setBannerMsg(editingAgentId ? `Updated agent ${agentName}.` : `Added agent ${agentName}.`);
    setEditingAgentId(undefined);
    setAgentCode('');
    setAgentName('');
    setAgentMobile('');
    setAgentEmail('');
    setAgentPin('1234');
  };

  const startEditAgent = (a: CollectionAgent) => {
    setEditingAgentId(a.id);
    setAgentCode(a.code);
    setAgentName(a.name);
    setAgentMobile(a.mobileNumber);
    setAgentEmail(a.email);
    setAgentPin(a.pin);
  };

  const downloadSettlementReport = () => {
    const rows = [
      'AgentID,AgentCode,AgentName,TotalCollected,CashDeposited,CashRemaining,Status',
      ...state.agents.map((a) => {
        const l = getAgentCashLedger(state, a.id);
        const st = l.totalCollected === 0 ? 'NO_COLLECTIONS' : l.remaining === 0 ? 'SETTLED' : 'SETTLEMENT_PENDING';
        return `${a.id},"${a.code}","${a.name}",${l.totalCollected},${l.totalDeposited},${l.remaining},${st}`;
      }),
    ].join('\n');
    const blob = new Blob([rows], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `taskoo-cash-settlement-report-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-taskoo-border pb-4">
        <div>
          <span className="font-mono text-xs font-bold text-taskoo-blue">
            ADMIN → CASH COLLECTIONS
          </span>
          <h1 className="font-display text-2xl font-extrabold text-taskoo-navy">
            Cash Collection Monitoring &amp; Settlement
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden font-mono text-xs text-taskoo-muted sm:inline">{adminEmail}</span>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-taskoo-border bg-white px-3.5 py-2 text-xs font-bold text-taskoo-navy hover:bg-taskoo-surface"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-taskoo-border bg-white p-4 shadow-sm">
          <p className="text-xs font-bold text-taskoo-muted">Total Workers</p>
          <p className="mt-1 font-display text-2xl font-extrabold text-taskoo-navy">
            {state.workers.length}
          </p>
        </div>
        <div className="rounded-xl border border-taskoo-border bg-white p-4 shadow-sm">
          <p className="text-xs font-bold text-taskoo-muted">Total Cash Collected</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-taskoo-navy">
            ₹{totalCollectedAll}
          </p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 shadow-sm">
          <p className="text-xs font-bold text-emerald-900">Cash Deposited</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-emerald-800">
            ₹{totalDepositedAll}
          </p>
        </div>
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 shadow-sm">
          <p className="text-xs font-bold text-amber-900">Outstanding With Agents</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-amber-900">
            ₹{totalRemainingAll}
          </p>
        </div>
      </div>

      {bannerMsg && (
        <p className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{bannerMsg}</span>
        </p>
      )}
      {bannerErr && (
        <p className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-800">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{bannerErr}</span>
        </p>
      )}

      {/* Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-taskoo-border pb-3">
        {[
          { id: 'assign' as const, label: 'Assign Workers', icon: <Users className="h-4 w-4" /> },
          {
            id: 'monitoring' as const,
            label: 'Collection Monitoring',
            icon: <ClipboardList className="h-4 w-4" />,
          },
          {
            id: 'settlement' as const,
            label: 'Cash Settlement',
            icon: <IndianRupee className="h-4 w-4" />,
          },
          {
            id: 'agents' as const,
            label: 'Agent Management',
            icon: <UserPlus className="h-4 w-4" />,
          },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
              tab === item.id
                ? 'bg-taskoo-navy text-white'
                : 'border border-taskoo-border bg-white text-taskoo-navy hover:bg-taskoo-surface'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: Assign Workers */}
      {tab === 'assign' && (
        <div className="mt-6 space-y-4">
          <h2 className="font-display text-lg font-extrabold text-taskoo-navy">
            Assign / Reassign Pending Collections
          </h2>

          <div className="space-y-3">
            {state.workers.map((w) => {
              const assigned = w.assignedAgentId
                ? state.agents.find((a) => a.id === w.assignedAgentId)
                : undefined;
              const isLocked =
                w.paymentStatus === 'CASH_COLLECTED' ||
                w.paymentStatus === 'SETTLEMENT_PENDING' ||
                w.paymentStatus === 'SETTLED';
              const currentSelect =
                selectedAssignments[w.id] ?? w.assignedAgentId ?? activeAgents[0]?.id ?? '';

              return (
                <div
                  key={w.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-taskoo-border bg-white p-4 shadow-sm md:flex-row md:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-taskoo-blue">{w.id}</span>
                      <h3 className="font-display text-base font-extrabold text-taskoo-navy">
                        {w.name}
                      </h3>
                      <StatusBadge status={w.paymentStatus} />
                    </div>
                    <p className="mt-1 text-xs text-taskoo-muted">
                      {w.mobileNumber} • {w.trade} • {w.address} •{' '}
                      <strong className="font-mono text-taskoo-navy">₹{w.registrationFee}</strong>
                    </p>
                    {assigned && (
                      <p className="mt-1 text-xs font-semibold text-taskoo-navy">
                        Assigned Agent: {assigned.name} ({assigned.mobileNumber})
                      </p>
                    )}
                  </div>

                  {!isLocked ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={currentSelect}
                        onChange={(e) =>
                          setSelectedAssignments((prev) => ({ ...prev, [w.id]: e.target.value }))
                        }
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-taskoo-navy"
                      >
                        {activeAgents.map((ag) => (
                          <option key={ag.id} value={ag.id}>
                            {ag.name}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => handleAssign(w.id)}
                        className="rounded-lg bg-taskoo-orange px-4 py-2 text-xs font-extrabold text-white hover:bg-taskoo-orange-hover"
                      >
                        {assigned ? 'Reassign Agent' : 'Assign Agent'}
                      </button>
                    </div>
                  ) : (
                    <span className="font-mono text-xs font-bold text-emerald-700">
                      Collection Completed &amp; Locked
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: Collection Monitoring */}
      {tab === 'monitoring' && (
        <div className="mt-6">
          <h2 className="font-display text-lg font-extrabold text-taskoo-navy">
            All Cash Collection Monitoring
          </h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-taskoo-border bg-white shadow-sm">
            <table className="min-w-full divide-y divide-taskoo-border text-left text-xs">
              <thead className="bg-taskoo-surface font-bold text-taskoo-navy">
                <tr>
                  <th className="px-4 py-3">Worker ID</th>
                  <th className="px-4 py-3">Worker Name</th>
                  <th className="px-4 py-3">Agent Name</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Collection Date</th>
                  <th className="px-4 py-3">Payment Status</th>
                  <th className="px-4 py-3">Receipt Ref</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-taskoo-border">
                {state.workers.map((w) => {
                  const col = state.collections.find(
                    (c) => c.workerId === w.id && c.collectionStatus !== 'COLLECTION_FAILED',
                  );
                  const agent = w.assignedAgentId
                    ? state.agents.find((a) => a.id === w.assignedAgentId)
                    : undefined;
                  return (
                    <tr key={w.id} className="hover:bg-taskoo-surface/50">
                      <td className="px-4 py-3 font-mono font-bold text-taskoo-blue">{w.id}</td>
                      <td className="px-4 py-3 font-semibold text-taskoo-navy">{w.name}</td>
                      <td className="px-4 py-3 text-taskoo-muted">{agent?.name ?? 'Unassigned'}</td>
                      <td className="px-4 py-3 font-mono font-bold text-taskoo-navy">
                        ₹{w.registrationFee}
                      </td>
                      <td className="px-4 py-3 text-taskoo-muted">
                        {col ? new Date(col.collectedAt).toLocaleString('en-IN') : '-'}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={w.paymentStatus} />
                      </td>
                      <td className="px-4 py-3">
                        {col ? (
                          <button
                            type="button"
                            onClick={() => setReceiptModal(col)}
                            className="inline-flex items-center gap-1 font-mono font-bold text-emerald-700 hover:underline"
                          >
                            <Receipt className="h-3.5 w-3.5" />
                            <span>{col.receiptNumber}</span>
                          </button>
                        ) : (
                          <span className="text-taskoo-muted">-</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: Cash Settlement Reconciliation */}
      {tab === 'settlement' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg font-extrabold text-taskoo-navy">
                Agent Cash Reconciliation
              </h2>
              <button
                type="button"
                onClick={downloadSettlementReport}
                className="inline-flex items-center gap-1.5 rounded-lg border border-taskoo-border bg-white px-3 py-1.5 text-xs font-bold text-taskoo-navy hover:bg-taskoo-surface"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Settlement Report (CSV)</span>
              </button>
            </div>

            {state.agents.map((ag) => {
              const ledger = getAgentCashLedger(state, ag.id);
              return (
                <div
                  key={ag.id}
                  className="rounded-xl border border-taskoo-border bg-white p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-base font-extrabold text-taskoo-navy">
                      Agent: {ag.code} ({ag.name})
                    </h3>
                    <span className="font-mono text-xs text-taskoo-muted">
                      {ledger.count} collections
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                    <div className="rounded-lg bg-taskoo-surface p-2.5">
                      <span className="block text-taskoo-muted">Total Cash Collected</span>
                      <strong className="font-mono text-sm text-taskoo-navy">
                        ₹{ledger.totalCollected}
                      </strong>
                    </div>
                    <div className="rounded-lg bg-emerald-50 p-2.5">
                      <span className="block text-emerald-900">Cash Deposited</span>
                      <strong className="font-mono text-sm text-emerald-800">
                        ₹{ledger.totalDeposited}
                      </strong>
                    </div>
                    <div className="rounded-lg bg-amber-50 p-2.5">
                      <span className="block text-amber-900">Cash Remaining</span>
                      <strong className="font-mono text-sm text-amber-900">
                        ₹{ledger.remaining}
                      </strong>
                    </div>
                  </div>
                </div>
              );
            })}

            {state.settlements.length > 0 && (
              <div className="rounded-xl border border-taskoo-border bg-white p-4 shadow-sm">
                <h3 className="font-display text-sm font-extrabold text-taskoo-navy">
                  Settlement Deposit Log
                </h3>
                <div className="mt-3 space-y-2 text-xs">
                  {state.settlements.map((s) => (
                    <div
                      key={s.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-taskoo-border bg-taskoo-surface px-3 py-2"
                    >
                      <div>
                        <span className="font-mono font-bold text-taskoo-blue">{s.id}</span> •{' '}
                        <strong>{s.agentId}</strong> deposited{' '}
                        <strong className="font-mono">₹{s.amountDeposited}</strong>
                        {s.remarks ? ` (${s.remarks})` : ''}
                      </div>
                      <StatusBadge status={s.settlementStatus} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-taskoo-border bg-white p-5 shadow-card">
              <h3 className="font-display text-base font-extrabold text-taskoo-navy">
                Record Cash Deposited by Agent
              </h3>
              <p className="mt-1 text-xs text-taskoo-muted">
                Collection and settlement are separate steps. Cash remains unsettled until Admin
                confirms physical deposit here.
              </p>

              <form onSubmit={handleRecordSettlement} className="mt-4 space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-taskoo-navy">Select Agent</label>
                  <select
                    value={settleAgentId}
                    onChange={(e) => {
                      const nextId = e.target.value;
                      setSettleAgentId(nextId);
                      const l = getAgentCashLedger(state, nextId);
                      setDepositInput(String(l.remaining || 199));
                    }}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-taskoo-navy"
                  >
                    {state.agents.map((ag) => {
                      const l = getAgentCashLedger(state, ag.id);
                      return (
                        <option key={ag.id} value={ag.id}>
                          {ag.code} — Cash Remaining: ₹{l.remaining}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-taskoo-navy">
                    Cash Deposited Amount (₹)
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={depositInput}
                    onChange={(e) => setDepositInput(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 font-mono text-base font-bold text-taskoo-navy sm:text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-taskoo-navy">Remarks</label>
                  <input
                    type="text"
                    value={settleRemarks}
                    onChange={(e) => setSettleRemarks(e.target.value)}
                    placeholder="e.g. Received ₹199 cash at Nashik office"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-taskoo-ink"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-emerald-700 px-4 py-3 text-xs font-extrabold text-white hover:bg-emerald-800"
                >
                  Confirm Receipt of Cash
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Agent Management */}
      {tab === 'agents' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <h2 className="font-display text-lg font-extrabold text-taskoo-navy">
              Collection Agents ({state.agents.length})
            </h2>
            {state.agents.map((a) => {
              const ledger = getAgentCashLedger(state, a.id);
              const agentCols = state.collections.filter((c) => c.agentId === a.id);
              return (
                <div
                  key={a.id}
                  className="rounded-xl border border-taskoo-border bg-white p-4 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs font-bold text-taskoo-blue">{a.code}</span>
                      <h3 className="font-display text-base font-extrabold text-taskoo-navy">
                        {a.name}
                      </h3>
                      <p className="text-xs text-taskoo-muted">
                        {a.email} • {a.mobileNumber} • Collected: ₹{ledger.totalCollected}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold ${
                          a.status === 'ACTIVE'
                            ? 'bg-emerald-100 text-emerald-900'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {a.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => startEditAgent(a)}
                        className="rounded border border-taskoo-border px-2.5 py-1 text-xs font-bold text-taskoo-navy hover:bg-taskoo-surface"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleAgentStatus(a.id)}
                        className="rounded border border-taskoo-border px-2.5 py-1 text-xs font-bold text-taskoo-navy hover:bg-taskoo-surface"
                      >
                        {a.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setHistoryAgentId((prev) => (prev === a.id ? null : a.id))
                        }
                        className="rounded border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-bold text-taskoo-blue"
                      >
                        History ({agentCols.length})
                      </button>
                    </div>
                  </div>

                  {historyAgentId === a.id && (
                    <div className="mt-3 border-t border-taskoo-border pt-2.5 text-xs">
                      {agentCols.length === 0 ? (
                        <p className="text-taskoo-muted">No collections recorded yet.</p>
                      ) : (
                        agentCols.map((c) => (
                          <div key={c.id} className="flex justify-between py-1">
                            <span>
                              {c.receiptNumber} — Worker {c.workerId}
                            </span>
                            <span className="font-mono font-bold">₹{c.amount}</span>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <form
              onSubmit={handleSaveAgent}
              className="space-y-3 rounded-2xl border border-taskoo-border bg-white p-5 shadow-card"
            >
              <h3 className="font-display text-base font-extrabold text-taskoo-navy">
                {editingAgentId ? 'Edit Collection Agent' : 'Add Collection Agent'}
              </h3>
              <div>
                <label className="block text-xs font-bold text-taskoo-navy">Agent Code</label>
                <input
                  type="text"
                  required
                  value={agentCode}
                  onChange={(e) => setAgentCode(e.target.value)}
                  placeholder="e.g. Agent 003"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-taskoo-navy">Full Name</label>
                <input
                  type="text"
                  required
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                  placeholder="e.g. Agent 003 (Amit Kale)"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-taskoo-navy">Mobile Number</label>
                <input
                  type="tel"
                  required
                  value={agentMobile}
                  onChange={(e) => setAgentMobile(e.target.value)}
                  placeholder="9823000003"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-taskoo-navy">Login Email</label>
                <input
                  type="email"
                  required
                  value={agentEmail}
                  onChange={(e) => setAgentEmail(e.target.value)}
                  placeholder="agent003@taskoo.demo"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-taskoo-navy">Agent PIN</label>
                <input
                  type="text"
                  required
                  value={agentPin}
                  onChange={(e) => setAgentPin(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-taskoo-navy px-4 py-2.5 text-xs font-extrabold text-white hover:bg-taskoo-navy-mid"
                >
                  {editingAgentId ? 'Save Changes' : 'Create Agent'}
                </button>
                {editingAgentId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingAgentId(undefined);
                      setAgentCode('');
                      setAgentName('');
                      setAgentMobile('');
                      setAgentEmail('');
                    }}
                    className="rounded-lg border border-taskoo-border px-3 py-2.5 text-xs font-bold text-taskoo-navy"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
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
