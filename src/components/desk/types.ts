export type TicketStatus = "processing" | "ai-ready" | "needs-review" | "closed";

export type ReadyStatus = Exclude<TicketStatus, "processing">;

export type AgentStep = 0 | 1 | 2 | 3;

export type Plan = "Free" | "Pro" | "Business" | "Enterprise";

export type SubState = "Активна" | "Льготный период" | "Отменена" | "Просрочена";

export type PaymentState = "Успешно" | "Отклонён" | "В обработке" | "Возврат запрошен";

export type CustomerContext = {
  name: string;
  email: string;
  company: string;
  plan: Plan;
  subscription: SubState;
  lastPayment: PaymentState;
  lastPaymentAt: string;
  accountId: string;
  note: string;
};

export type ChatMessage = {
  id: string;
  role: "customer" | "agent";
  author: string;
  text: string;
  time: string;
  fromGrok?: boolean;
};

export type SourceDoc = {
  id: string;
  title: string;
  path: string;
  excerpt: string;
  body: string;
};

export type Ticket = {
  id: string;
  subject: string;
  status: TicketStatus;
  readyStatus: ReadyStatus;
  createdLabel: string;
  channel: "Почта" | "Чат";
  customer: CustomerContext;
  messages: ChatMessage[];
  drafts: string[];
  draftIndex: number;
  sources: SourceDoc[];
  agentStep: AgentStep;
};

export type DeskStats = {
  aiClosed: number;
  resolved: number;
  savedMin: number;
  avg: number;
};
