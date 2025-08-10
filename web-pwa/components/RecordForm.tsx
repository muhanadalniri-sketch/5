'use client';

import { useEffect, useMemo, useState } from 'react';
import { z } from 'zod';
import ConcaveBevelButton from './ConcaveBevelButton';
import { addRecord, updateRecord } from '@/lib/dexie';

const schema = z.object({
  id: z.string().uuid().optional(),
  company: z.enum(['OMAN_OIL','NAMA']),
  refType: z.enum(['WO','WNSC']),
  refNumber: z.string().min(1),
  title: z.string().optional(),
  description: z.string().optional(),
  status: z.enum(['Open','WaitForApproval','Approved','Completed']).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

export default function RecordForm({ initial }: { initial?: any }) {
  const [values, setValues] = useState<any>(initial ?? { company:'OMAN_OIL', refType:'WO', refNumber:'' });
  useEffect(() => { if (initial) setValues(initial); }, [initial]);
  const isWO = values.refType === 'WO';

  const save = async () => {
    const payload = { ...values };
    if (initial?.id) await updateRecord(initial.id, payload);
    else await addRecord(payload);
    window.history.back();
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); save(); }} style={{display:'grid', gap:'.75rem'}}>
      <div className="card">
        <label>Company</label>
        <select value={values.company} onChange={e => setValues(v => ({...v, company:e.target.value}))}>
          <option value="OMAN_OIL">OMAN_OIL</option>
          <option value="NAMA">NAMA</option>
        </select>
      </div>
      <div className="card">
        <label>Ref Type</label>
        <select value={values.refType} onChange={e => setValues(v => ({...v, refType:e.target.value}))}>
          <option value="WO">WO</option>
          <option value="WNSC">WNSC</option>
        </select>
      </div>
      <div className="card">
        <label>Ref Number</label>
        <input required value={values.refNumber} onChange={e => setValues(v => ({...v, refNumber:e.target.value}))}/>
      </div>
      {isWO && (
        <div className="card">
          <label>Status</label>
          <select value={values.status || 'Open'} onChange={e => setValues(v => ({...v, status:e.target.value}))}>
            <option>Open</option>
            <option>WaitForApproval</option>
            <option>Approved</option>
            <option>Completed</option>
          </select>
        </div>
      )}
      <div className="card">
        <label>Start Date</label>
        <input type="date" value={values.startDate || ''} onChange={e => setValues(v => ({...v, startDate:e.target.value}))}/>
      </div>
      <div className="card">
        <label>End Date</label>
        <input type="date" value={values.endDate || ''} onChange={e => setValues(v => ({...v, endDate:e.target.value}))}/>
      </div>
      <div className="card">
        <label>Title</label>
        <input value={values.title || ''} onChange={e => setValues(v => ({...v, title:e.target.value}))}/>
      </div>
      <div className="card">
        <label>Description</label>
        <textarea value={values.description || ''} onChange={e => setValues(v => ({...v, description:e.target.value}))}/>
      </div>
      <div style={{display:'flex', gap:'.5rem'}}>
        <ConcaveBevelButton>Save</ConcaveBevelButton>
        <ConcaveBevelButton onClick={() => history.back()}>Cancel</ConcaveBevelButton>
      </div>
    </form>
  );
}
