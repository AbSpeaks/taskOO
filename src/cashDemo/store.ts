import {
  AgentSettlement,
  AgentStatus,
  CashCollection,
  CashDemoState,
  CollectionAgent,
  DemoSession,
  WorkerRegistration,
} from './types';

const STORE_KEY = 'taskoo_cash_demo_state_v1';
const SESSION_KEY = 'taskoo_cash_demo_session_v1';
export const DEMO_REGISTRATION_FEE = 199;
export const DEMO_ADMIN_EMAIL = 'admin@taskoo.demo';
export const DEMO_ADMIN_PIN = 'admin123';

function createInitialState(): CashDemoState {
  const now = new Date().toISOString();
  return {
    agents: [
      {
        id: 'agent-001',
        code: 'Agent 001',
        name: 'Agent 001 (Vikram Shinde)',
        mobileNumber: '9823000001',
        email: 'agent001@taskoo.demo',
        pin: '1234',
        status: 'ACTIVE',
        createdAt: now,
        demoMode: true,
      },
      {
        id: 'agent-002',
        code: 'Agent 002',
        name: 'Agent 002 (Rohan Jadhav)',
        mobileNumber: '9823000002',
        email: 'agent002@taskoo.demo',
        pin: '1234',
        status: 'ACTIVE',
        createdAt: now,
        demoMode: true,
      },
    ],
    workers: [
      {
        id: 'WRK-1001',
        name: 'Rahul Patil',
        mobileNumber: '9823111001',
        address: 'Plot 14, Panchavati Karanja, Nashik',
        area: 'Panchavati',
        trade: 'Plumber',
        registrationFee: DEMO_REGISTRATION_FEE,
        registrationStatus: 'SUBMITTED',
        paymentMode: 'CASH_COLLECTION_BY_TASKOO_AGENT',
        paymentStatus: 'COLLECTION_PENDING',
        assignedAgentId: null,
        handoverOtp: '4821',
        createdAt: now,
        demoMode: true,
      },
    ],
    collections: [],
    settlements: [],
    receiptSeq: 124,
    workerSeq: 1001,
  };
}

function emitChange() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('taskoo-cash-demo-change'));
  }
}

export function loadDemoState(): CashDemoState {
  if (typeof window === 'undefined') return createInitialState();
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) {
      const initial = createInitialState();
      window.localStorage.setItem(STORE_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw) as CashDemoState;
  } catch {
    return createInitialState();
  }
}

function saveDemoState(state: CashDemoState): CashDemoState {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(state));
    emitChange();
  }
  return state;
}

export function resetDemoState(): CashDemoState {
  const initial = createInitialState();
  return saveDemoState(initial);
}

export function loadDemoSession(): DemoSession {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as DemoSession) : null;
  } catch {
    return null;
  }
}

export function saveDemoSession(session: DemoSession): void {
  if (typeof window === 'undefined') return;
  if (session === null) {
    window.sessionStorage.removeItem(SESSION_KEY);
  } else {
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
  emitChange();
}

export function registerWorkerWithCash(input: {
  name: string;
  mobileNumber: string;
  address: string;
  area: string;
  trade: string;
}): { state: CashDemoState; worker: WorkerRegistration } {
  const state = loadDemoState();
  const nextSeq = state.workerSeq + 1;
  const otp = String(1000 + ((nextSeq * 37) % 9000));
  const worker: WorkerRegistration = {
    id: `WRK-${nextSeq}`,
    name: input.name.trim(),
    mobileNumber: input.mobileNumber.trim(),
    address: input.address.trim() || `${input.area}, Nashik`,
    area: input.area,
    trade: input.trade,
    registrationFee: DEMO_REGISTRATION_FEE,
    registrationStatus: 'SUBMITTED',
    paymentMode: 'CASH_COLLECTION_BY_TASKOO_AGENT',
    paymentStatus: 'COLLECTION_PENDING',
    assignedAgentId: null,
    handoverOtp: otp,
    createdAt: new Date().toISOString(),
    demoMode: true,
  };
  const nextState: CashDemoState = {
    ...state,
    workerSeq: nextSeq,
    workers: [worker, ...state.workers],
  };
  saveDemoState(nextState);
  return { state: nextState, worker };
}

export function authenticateAgent(emailOrCode: string, pin: string): CollectionAgent | null {
  const state = loadDemoState();
  const normalized = emailOrCode.trim().toLowerCase();
  const agent = state.agents.find(
    (a) =>
      a.status === 'ACTIVE' &&
      (a.email.toLowerCase() === normalized ||
        a.code.toLowerCase() === normalized ||
        a.id.toLowerCase() === normalized) &&
      a.pin === pin.trim(),
  );
  return agent || null;
}

export function authenticateAdmin(email: string, pin: string): boolean {
  return email.trim().toLowerCase() === DEMO_ADMIN_EMAIL && pin.trim() === DEMO_ADMIN_PIN;
}

export function upsertCollectionAgent(input: {
  id?: string;
  code: string;
  name: string;
  mobileNumber: string;
  email: string;
  pin: string;
  status: AgentStatus;
}): CashDemoState {
  const state = loadDemoState();
  if (input.id) {
    const updatedAgents = state.agents.map((a) =>
      a.id === input.id
        ? {
            ...a,
            code: input.code.trim(),
            name: input.name.trim(),
            mobileNumber: input.mobileNumber.trim(),
            email: input.email.trim().toLowerCase(),
            pin: input.pin.trim() || a.pin,
            status: input.status,
          }
        : a,
    );
    return saveDemoState({ ...state, agents: updatedAgents });
  }
  const newId = `agent-${String(state.agents.length + 1).padStart(3, '0')}`;
  const created: CollectionAgent = {
    id: newId,
    code: input.code.trim(),
    name: input.name.trim(),
    mobileNumber: input.mobileNumber.trim(),
    email: input.email.trim().toLowerCase(),
    pin: input.pin.trim() || '1234',
    status: input.status,
    createdAt: new Date().toISOString(),
    demoMode: true,
  };
  return saveDemoState({ ...state, agents: [...state.agents, created] });
}

export function toggleAgentStatus(agentId: string): CashDemoState {
  const state = loadDemoState();
  const updated = state.agents.map((a) =>
    a.id === agentId
      ? { ...a, status: a.status === 'ACTIVE' ? ('INACTIVE' as const) : ('ACTIVE' as const) }
      : a,
  );
  return saveDemoState({ ...state, agents: updated });
}

export function assignWorkerToAgent(workerId: string, agentId: string): {
  ok: boolean;
  error?: string;
  state: CashDemoState;
} {
  const state = loadDemoState();
  const worker = state.workers.find((w) => w.id === workerId);
  const agent = state.agents.find((a) => a.id === agentId);
  if (!worker || !agent) {
    return { ok: false, error: 'Worker or agent not found.', state };
  }
  if (agent.status !== 'ACTIVE') {
    return { ok: false, error: 'Cannot assign to an inactive agent.', state };
  }
  if (
    worker.paymentStatus === 'CASH_COLLECTED' ||
    worker.paymentStatus === 'SETTLEMENT_PENDING' ||
    worker.paymentStatus === 'SETTLED'
  ) {
    return { ok: false, error: 'Payment is already collected and locked.', state };
  }

  const workers = state.workers.map((w) =>
    w.id === workerId
      ? { ...w, assignedAgentId: agentId, paymentStatus: 'ASSIGNED_TO_AGENT' as const }
      : w,
  );
  return { ok: true, state: saveDemoState({ ...state, workers }) };
}

export function confirmCashCollection(params: {
  workerId: string;
  agentId: string;
  amount: number;
  workerOtpInput: string;
  remarks: string;
}): { ok: boolean; error?: string; collection?: CashCollection; state: CashDemoState } {
  const state = loadDemoState();
  const worker = state.workers.find((w) => w.id === params.workerId);
  if (!worker) {
    return { ok: false, error: 'Worker record not found.', state };
  }
  if (worker.assignedAgentId !== params.agentId) {
    return {
      ok: false,
      error: 'Unauthorized: this worker is not assigned to the logged-in agent.',
      state,
    };
  }
  const existing = state.collections.find(
    (c) => c.workerId === params.workerId && c.collectionStatus !== 'COLLECTION_FAILED',
  );
  if (
    existing ||
    worker.paymentStatus === 'CASH_COLLECTED' ||
    worker.paymentStatus === 'SETTLEMENT_PENDING' ||
    worker.paymentStatus === 'SETTLED'
  ) {
    return {
      ok: false,
      error: 'Duplicate confirmation blocked: cash collection is already recorded and locked.',
      state,
    };
  }
  if (Number(params.amount) !== worker.registrationFee) {
    return {
      ok: false,
      error: `Collected amount must equal ₹${worker.registrationFee}.`,
      state,
    };
  }
  const otpTrimmed = params.workerOtpInput.trim();
  if (otpTrimmed && otpTrimmed !== worker.handoverOtp) {
    return {
      ok: false,
      error: 'Worker confirmation OTP does not match the code shown in the Worker Portal.',
      state,
    };
  }

  const nextReceiptSeq = state.receiptSeq + 1;
  const receiptNumber = `TSK-${String(nextReceiptSeq).padStart(5, '0')}`;
  const collection: CashCollection = {
    id: `COL-${nextReceiptSeq}`,
    workerId: worker.id,
    agentId: params.agentId,
    amount: worker.registrationFee,
    paymentMode: 'CASH',
    collectionStatus: 'CASH_COLLECTED',
    receiptNumber,
    collectedAt: new Date().toISOString(),
    workerOtpVerified: otpTrimmed === worker.handoverOtp,
    remarks: params.remarks.trim(),
    demoMode: true,
  };

  const workers = state.workers.map((w) =>
    w.id === worker.id ? { ...w, paymentStatus: 'CASH_COLLECTED' as const } : w,
  );

  const nextState = saveDemoState({
    ...state,
    receiptSeq: nextReceiptSeq,
    workers,
    collections: [collection, ...state.collections],
  });
  return { ok: true, collection, state: nextState };
}

export function markCollectionFailed(params: {
  workerId: string;
  agentId: string;
  reason: string;
}): { ok: boolean; error?: string; state: CashDemoState } {
  const state = loadDemoState();
  const worker = state.workers.find((w) => w.id === params.workerId);
  if (!worker) return { ok: false, error: 'Worker not found.', state };
  if (worker.assignedAgentId !== params.agentId) {
    return { ok: false, error: 'Unauthorized agent.', state };
  }
  if (
    worker.paymentStatus === 'CASH_COLLECTED' ||
    worker.paymentStatus === 'SETTLEMENT_PENDING' ||
    worker.paymentStatus === 'SETTLED'
  ) {
    return { ok: false, error: 'Confirmed collection cannot be modified.', state };
  }

  const workers = state.workers.map((w) =>
    w.id === worker.id ? { ...w, paymentStatus: 'COLLECTION_FAILED' as const } : w,
  );
  return { ok: true, state: saveDemoState({ ...state, workers }) };
}

export function getAgentCashLedger(state: CashDemoState, agentId: string) {
  const agentCollections = state.collections.filter(
    (c) => c.agentId === agentId && c.collectionStatus !== 'COLLECTION_FAILED',
  );
  const totalCollected = agentCollections.reduce((sum, c) => sum + c.amount, 0);
  const agentDeposits = state.settlements.filter((s) => s.agentId === agentId);
  const totalDeposited = agentDeposits.reduce((sum, s) => sum + s.amountDeposited, 0);
  const remaining = Math.max(0, totalCollected - totalDeposited);
  return { totalCollected, totalDeposited, remaining, count: agentCollections.length };
}

export function recordAgentSettlement(params: {
  agentId: string;
  depositAmount: number;
  receivedBy: string;
  remarks: string;
}): { ok: boolean; error?: string; settlement?: AgentSettlement; state: CashDemoState } {
  const state = loadDemoState();
  const ledger = getAgentCashLedger(state, params.agentId);
  const deposit = Number(params.depositAmount);
  if (!Number.isFinite(deposit) || deposit <= 0) {
    return { ok: false, error: 'Enter a valid cash deposit amount greater than ₹0.', state };
  }
  if (deposit > ledger.remaining) {
    return {
      ok: false,
      error: `Deposit (₹${deposit}) exceeds agent's cash remaining (₹${ledger.remaining}).`,
      state,
    };
  }

  const newDepositedTotal = ledger.totalDeposited + deposit;
  const newRemaining = Math.max(0, ledger.totalCollected - newDepositedTotal);
  const settlementStatus: 'SETTLEMENT_PENDING' | 'SETTLED' =
    newRemaining === 0 ? 'SETTLED' : 'SETTLEMENT_PENDING';

  const settlement: AgentSettlement = {
    id: `STL-${Date.now().toString().slice(-6)}`,
    agentId: params.agentId,
    amountCollected: ledger.totalCollected,
    amountDeposited: deposit,
    outstandingAmount: newRemaining,
    settlementStatus,
    receivedBy: params.receivedBy.trim() || DEMO_ADMIN_EMAIL,
    remarks: params.remarks.trim(),
    settledAt: new Date().toISOString(),
    demoMode: true,
  };

  // Update unsettled collections for this agent cleanly:
  // If remaining becomes 0 -> all collected/pending records for this agent become SETTLED.
  // If cash still remains with agent -> those unsettled records become SETTLEMENT_PENDING.
  const collections = state.collections.map((c) => {
    if (c.agentId !== params.agentId) return c;
    if (c.collectionStatus === 'SETTLED') return c;
    return { ...c, collectionStatus: settlementStatus };
  });

  const collectedWorkerIds = new Set(collections.filter((c) => c.agentId === params.agentId).map((c) => c.workerId));
  const workers = state.workers.map((w) => {
    if (!collectedWorkerIds.has(w.id)) return w;
    if (w.paymentStatus === 'SETTLED') return w;
    return { ...w, paymentStatus: settlementStatus };
  });

  const nextState = saveDemoState({
    ...state,
    collections,
    workers,
    settlements: [settlement, ...state.settlements],
  });

  return { ok: true, settlement, state: nextState };
}
