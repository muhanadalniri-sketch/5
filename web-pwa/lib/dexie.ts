import Dexie, { Table } from 'dexie';
import type { RecordItem } from '@/types/record';

export class AppDB extends Dexie {
  records!: Table<RecordItem, string>;

  constructor() {
    super('workmgr-db');
    this.version(1).stores({
      records: 'id, company, refType, refNumber, status, startDate, endDate, createdAt'
    });
  }
}

export const db = new AppDB();

export async function seedIfEmpty() {
  const count = await db.records.count();
  if (count > 0) return;
  const now = new Date().toISOString();
  const arr: RecordItem[] = [];
  const statuses: RecordItem['status'][] = ['Open','WaitForApproval','Approved','Completed'];
  for (let i=1;i<=20;i++) {
    arr.push({
      id: crypto.randomUUID(),
      company: 'OMAN_OIL',
      refType: 'WO',
      refNumber: `WO-${String(i).padStart(4,'0')}`,
      title: `Oman Oil Work Order ${i}`,
      status: statuses[i % statuses.length],
      createdAt: now,
      updatedAt: now
    } as any);
  }
  for (let i=1;i<=20;i++) {
    const start = new Date();
    start.setDate(start.getDate() - (i*2));
    const end = Math.random() > 0.5 ? new Date(start.getTime() + (Math.floor(Math.random()*5)+1)*86400000) : undefined;
    arr.push({
      id: crypto.randomUUID(),
      company: 'NAMA',
      refType: 'WNSC',
      refNumber: `WNSC-${String(i).padStart(4,'0')}`,
      title: `NAMA Service Case ${i}`,
      startDate: start.toISOString().slice(0,10),
      endDate: end?.toISOString().slice(0,10),
      durationDays: end ? Math.ceil((new Date(end).getTime() - start.getTime())/86400000) : undefined,
      createdAt: now,
      updatedAt: now
    } as any);
  }
  await db.records.bulkAdd(arr);
}

export async function getAllRecords(): Promise<RecordItem[]> { return db.records.orderBy('createdAt').reverse().toArray(); }
export async function getRecordById(id: string): Promise<RecordItem | undefined> { return db.records.get(id); }

export async function addRecord(partial: any) {
  const now = new Date().toISOString();
  const item: RecordItem = {
    id: crypto.randomUUID(),
    company: partial.company,
    refType: partial.refType,
    refNumber: partial.refNumber,
    title: partial.title,
    description: partial.description,
    status: partial.status,
    startDate: partial.startDate,
    endDate: partial.endDate,
    durationDays: computeDuration(partial.startDate, partial.endDate),
    photosBefore: [],
    photosAfter: [],
    tags: [],
    createdAt: now,
    updatedAt: now,
  };
  await db.records.add(item);
  return item;
}

export async function updateRecord(id: string, changes: Partial<RecordItem>) {
  const patch: Partial<RecordItem> = { ...changes, updatedAt: new Date().toISOString() };
  if (changes.startDate || changes.endDate) {
    patch.durationDays = computeDuration(changes.startDate, changes.endDate);
  }
  await db.records.update(id, patch);
}

export async function deleteRecord(id: string) { await db.records.delete(id); }

export async function countStats() {
  const omanOpen = await db.records.where({ company:'OMAN_OIL', refType:'WO', status:'Open' as any }).count();
  const omanApproved = await db.records.where({ company:'OMAN_OIL', refType:'WO', status:'Approved' as any }).count();
  const namaActive = await db.records.where({ company:'NAMA', refType:'WNSC' }).count();
  return { omanOpen, omanApproved, namaActive };
}

export function computeDuration(start?: string, end?: string): number | undefined {
  if (!start || !end) return undefined;
  const s = new Date(start+'T00:00:00Z').getTime();
  const e = new Date(end+'T00:00:00Z').getTime();
  if (isNaN(s) || isNaN(e)) return undefined;
  return Math.max(0, Math.ceil((e - s) / 86400000));
}
