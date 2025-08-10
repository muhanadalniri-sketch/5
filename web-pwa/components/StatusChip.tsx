'use client';

export type WOStatus = 'Open' | 'WaitForApproval' | 'Approved' | 'Completed';
export const statusColor = (status: WOStatus): string => {
  switch (status) {
    case 'Open': return 'var(--color-warning)';
    case 'WaitForApproval': return 'var(--color-info)';
    case 'Approved': return 'var(--color-success)';
    case 'Completed': return '#64748b';
    default: return '#94a3b8';
  }
};

export default function StatusChip({ status, monochrome=false }: { status: WOStatus, monochrome?: boolean }) {
  const bg = monochrome ? 'rgba(255,255,255,.9)' : 'white';
  const dot = monochrome ? '#1E90FF' : statusColor(status);
  return (
    <span className="status-chip" style={{ background: bg }}>
      <span className="status-dot" style={{ background: dot }} />
      <span>{status}</span>
    </span>
  );
}
