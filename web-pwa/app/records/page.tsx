'use client';
import Link from 'next/link';
import { useLiveQuery } from 'dexie-react-hooks'; // optional, but we'll mimic with a simple effect
import { db, getAllRecords, deleteRecord } from '@/lib/dexie';
import { useEffect, useState } from 'react';
import ConcaveBevelButton from '@/components/ConcaveBevelButton';

export default function RecordsList() {
  const [records, setRecords] = useState<any[]>([]);
  useEffect(() => { getAllRecords().then(setRecords); }, []);
  const remove = async (id: string) => { await deleteRecord(id); setRecords(await getAllRecords()); };

  return (
    <div>
      <h2 style={{marginTop:0}}>السجلات / Records</h2>
      <div style={{display:'flex', gap:'.5rem', flexWrap:'wrap'}}>
        <ConcaveBevelButton href="/records/new">إضافة / Add</ConcaveBevelButton>
        <ConcaveBevelButton href="/">الرئيسية / Home</ConcaveBevelButton>
      </div>
      <ul style={{listStyle:'none', padding:0}}>
        {records.map(r => (
          <li key={r.id} className="card" style={{marginTop:'.75rem'}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:'.5rem', flexWrap:'wrap'}}>
              <div>
                <div><strong>{r.refType}</strong> — {r.refNumber} — {r.company}</div>
                <div style={{opacity:.7}}>{r.title || r.description || ''}</div>
              </div>
              <div style={{display:'flex', gap:'.5rem'}}>
                <ConcaveBevelButton href={`/records/${r.id}`}>Edit</ConcaveBevelButton>
                <ConcaveBevelButton onClick={() => remove(r.id)}>Delete</ConcaveBevelButton>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
