import { PaginatedDebts } from "@/types/debt";
import { CaseStatus } from "./case-status-badge";

export interface DebtListItem {
  id: string;
  accountNumber: string;
  customerName: string;
  customerId: string;
  amount: number;
  status: CaseStatus;
  dateAdded: string;
  lastUpdated: string;
}

export const transformDebtsToListItems = (paginatedDebts: PaginatedDebts): DebtListItem[] => {
  if (!paginatedDebts || !paginatedDebts.data || paginatedDebts.data.length === 0) {
    return [];
  }

  return paginatedDebts.data.map(debt => {
    const customerName = typeof debt.customer === 'string' 
      ? debt.customer 
      : `${debt.customer.first_name} ${debt.customer.last_name}`;

    const customerId = typeof debt.customer === 'string'
      ? debt.customer
      : debt.customer.id;

    return {
      id: debt.id,
      accountNumber: debt.account_number,
      customerName: customerName,
      customerId: customerId,
      amount: debt.summary.amount_total / 100, // Assuming amount is in cents
      status: debt.status.value as CaseStatus,
      dateAdded: new Date(debt.created_at).toISOString().split('T')[0],
      lastUpdated: new Date(debt.updated_at).toISOString().split('T')[0]
    };
  });
}; 

export const truncateText = (text: string, maxLength: number = 30) => {
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
};
