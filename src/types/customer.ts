// Customer interface
export interface Customer {
  id: string;
  object: 'customer';
  kind: 'business' | 'individual' | string;
  full_name: string;
  first_name: string;
  last_name: string;
  preferred_locale: string;
  date_of_birth: string;
  contact_details: string[]; // Can be further defined if structure is known
  debts: string[]; // Likely debt IDs
  created_at: string;
  updated_at: string;
  metadata: Record<string, string>;
} 