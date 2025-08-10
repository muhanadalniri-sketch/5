import { db } from './dexie';
import jsPDF from 'jspdf';

export async function exportCSV() {
  const rows = await db.records.toArray();
  const header = ['id','company','refType','refNumber','title','description','status','startDate','endDate','durationDays','createdAt','updatedAt'];
  const lines = [header.join(',')].concat(rows.map(r => header.map(h => JSON.stringify((r as any)[h] ?? '')).join(',')));
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'export.csv'; a.click();
  URL.revokeObjectURL(url);
}

export async function exportPDF() {
  const pdf = new jsPDF();
  pdf.setFontSize(14);
  pdf.text('Work Manager Export', 14, 18);
  const rows = await db.records.limit(20).toArray();
  let y = 28;
  rows.forEach((r, i) => {
    const line = `${i+1}. ${r.company} ${r.refType} ${r.refNumber} ${r.status ?? ''}`.slice(0, 90);
    pdf.text(line, 14, y); y += 8;
    if (y > 280) { pdf.addPage(); y = 20; }
  });
  pdf.save('export.pdf');
}
