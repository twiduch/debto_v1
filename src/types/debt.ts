// Status object interface
export interface DebtStatus {
  value: string;
  whodunnit: string;
  context: string | null;
  reason: string | null;
  updated_at: string;
}

// Breakdown interface
export interface DebtBreakdown {
  charges: number;
  discounts: number;
  fees: number;
  interest: number;
  miscellaneous: number;
  principal: number;
  refunds: number;
  value_added_tax: number;
}

// Summary interface
export interface DebtSummary {
  amount_total: number;
  amount_paid: number;
  amount_remaining: number;
  breakdown: DebtBreakdown;
  history: string[];
  created_at: string;
  updated_at: string;
}

// Import Customer type
import { Customer } from './customer';

// Debt interface
export interface Debt {
  id: string;
  object: "debt";
  status: DebtStatus;
  kind: string;
  reference_code: string;
  account_number: string;
  customer: string | Customer; // Can be either a customer ID or a full Customer object when expanded
  organisation: string;
  originator: string;
  currency: string;
  summary: DebtSummary;
  invoices: string[];
  line_items: string[];
  payments: string[];
  payment_plans: string[];
  tags: string[];
  configurations: Record<string, unknown>;
  calculated_configurations: Record<string, unknown>;
  start_at: string;
  created_at: string;
  updated_at: string;
  metadata: Record<string, string>;
} 

export interface PaginatedDebts {
  data: Debt[];
  next_cursor: string | null;
  prev_cursor: string | null;
  total_count: number;
}
