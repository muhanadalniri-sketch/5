'use client';
import { exportCSV, exportPDF } from '@/lib/exporters';
import ConcaveBevelButton from '@/components/ConcaveBevelButton';

export default function ExportPage() {
  return (
    <div className="card">
      <h2 style={{marginTop:0}}>التصدير / Export</h2>
      <div style={{display:'flex', gap:'.75rem', flexWrap:'wrap'}}>
        <ConcaveBevelButton onClick={exportCSV}>CSV</ConcaveBevelButton>
        <ConcaveBevelButton onClick={exportPDF}>PDF</ConcaveBevelButton>
      </div>
      <p style={{opacity:.7, marginTop:'.75rem'}}>التصدير يتم محليًا بدون خوادم. / Client-side only.</p>
    </div>
  );
}
