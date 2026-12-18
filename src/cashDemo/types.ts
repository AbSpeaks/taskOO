export type PaymentStatus =
  | 'COLLECTION_PENDING'
  | 'ASSIGNED_TO_AGENT'
  | 'CASH_COLLECTED'
  | 'SETTLEMENT_PENDING'
  | 'SETTLED'
  | 'COLLECTION_FAILED';

export type AgentStatus = 'ACTIVE' | 'INACTIVE';

export interface CollectionAgent {
  id: string;
  code: string;
  name: string;
  mobileNumber: string;
  email: string;
  pin: string;
  status: AgentStatus;
  createdAt: string;
  demoMode: true;
}

export interface WorkerRegistration {
  id: string;
  name: string;
  mobileNumber: string;
  address: string;
  area: string;
  trade: string;
  registrationFee: number;
  registrationStatus: 'SUBMITTED';
  paymentMode: 'CASH_COLLECTION_BY_TASKOO_AGENT';
  paymentStatus: PaymentStatus;
  assignedAgentId: string | null;
  handoverOtp: string;
  createdAt: string;
  demoMode: true;
}

export interface CashCollection {
  id: string;
  workerId: string;
  agentId: string;
  amount: number;
  paymentMode: 'CASH';
  collectionStatus: PaymentStatus;
  receiptNumber: string;
  collectedAt: string;
  workerOtpVerified: boolean;
  remarks: string;
  demoMode: true;
}

export interface AgentSettlement {
  id: string;
  agentId: string;
  amountCollected: number;
  amountDeposited: number;
  outstandingAmount: number;
  settlementStatus: 'SETTLEMENT_PENDING' | 'SETTLED';
  receivedBy: string;
  remarks: string;
  settledAt: string;
  demoMode: true;
}

export type DemoSession =
  | { role: 'worker'; workerId: string }
  | { role: 'agent'; agentId: string }
  | { role: 'admin'; adminEmail: string }
  | null;

export interface CashDemoState {
  agents: CollectionAgent[];
  workers: WorkerRegistration[];
  collections: CashCollection[];
  settlements: AgentSettlement[];
  receiptSeq: number;
  workerSeq: number;
}
