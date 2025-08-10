export type Company = 'OMAN_OIL' | 'NAMA';
export type RefType = 'WO' | 'WNSC';
export type WOStatus = 'Open' | 'WaitForApproval' | 'Approved' | 'Completed';

export interface RecordItem {
  id: string;
  company: Company;
  refType: RefType;
  refNumber: string;
  title?: string;
  description?: string;
  status?: WOStatus; // for WO
  startDate?: string; // ISO
  endDate?: string; // ISO
  durationDays?: number; // auto for WNSC
  photosBefore?: string[];
  photosAfter?: string[];
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}
