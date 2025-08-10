'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { db, seedIfEmpty, countStats } from '@/lib/dexie';
import ConcaveBevelButton from '@/components/ConcaveBevelButton';
import StatusChip, { statusColor } from '@/components/StatusChip';
import Chart from '@/components/Chart';

export default function DashboardPage() {
  const [stats, setStats] = useState({ omanOpen: 0, omanApproved: 0, namaActive: 0 });
  const [theme, setTheme] = useState<'oman-oil'|'nama'>('oman-oil');

  useEffect(() => { seedIfEmpty().then(() => refreshStats()); }, []);
  const refreshStats = async () => {
    const s = await countStats();
    setStats(s);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <main className="card">
      <h1 style={{ marginTop: 0 }}>لوحة التحكم / Dashboard</h1>
      <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap' }}>
        <ConcaveBevelButton onClick={() => setTheme('oman-oil')} ariaLabel="Oman Oil theme">
          Oman Oil
        </ConcaveBevelButton>
        <ConcaveBevelButton onClick={() => setTheme('nama')} ariaLabel="NAMA theme" red>
          NAMA
        </ConcaveBevelButton>
        <ConcaveBevelButton onClick={refreshStats} ariaLabel="Refresh stats">
          تحديث / Refresh
        </ConcaveBevelButton>
        <ConcaveBevelButton href="/records" ariaLabel="Records list">
          السجلات / Records
        </ConcaveBevelButton>
        <ConcaveBevelButton href="/export" ariaLabel="Export">
          تصدير / Export
        </ConcaveBevelButton>
      </div>

      <section style={{ marginTop:'1.2rem', display:'grid', gap:'1rem', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))' }}>
        <div className="concave card">
          <h3 style={{marginTop:0}}>Oman Oil: Open WOs</h3>
          <div style={{ display:'flex', alignItems:'center', gap:'.6rem' }}>
            <span className="status-dot" style={{ background: statusColor('Open') }}></span>
            <strong style={{ fontSize:'2.2rem' }}>{stats.omanOpen}</strong>
          </div>
          <Chart />
        </div>
        <div className="concave card">
          <h3 style={{marginTop:0}}>Oman Oil: Approved WOs</h3>
          <div style={{ display:'flex', alignItems:'center', gap:'.6rem' }}>
            <span className="status-dot" style={{ background: statusColor('Approved') }}></span>
            <strong style={{ fontSize:'2.2rem' }}>{stats.omanApproved}</strong>
          </div>
          <Chart />
        </div>
        <div className="concave card">
          <h3 style={{marginTop:0}}>NAMA: Active WNSC</h3>
          <div style={{ display:'flex', alignItems:'center', gap:'.6rem' }}>
            <span className="status-dot" style={{ background: 'var(--color-info)' }}></span>
            <strong style={{ fontSize:'2.2rem' }}>{stats.namaActive}</strong>
          </div>
          <Chart />
        </div>
      </section>
    </main>
  );
}
