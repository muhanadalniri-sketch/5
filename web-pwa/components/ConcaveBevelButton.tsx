'use client';
import Link from 'next/link';
import React from 'react';

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  ariaLabel?: string;
  red?: boolean;
};

export default function ConcaveBevelButton({ children, onClick, href, ariaLabel, red }: Props) {
  const style: React.CSSProperties = {
    padding: '.6rem 1rem',
    borderRadius: 999,
    background: red ? 'linear-gradient(35deg, #FF4D4F, #B3001B)' : 'linear-gradient(35deg, #1E90FF, #004AAD)',
    color: 'white',
    boxShadow: 'inset 2px 2px 5px rgba(0,0,0,.25), inset -2px -2px 5px rgba(255,255,255,.35), 0 6px 16px rgba(0,0,0,.15)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '0',
    cursor: 'pointer',
    transformStyle: 'preserve-3d',
    transition: 'transform var(--motion-press-duration) ease, filter var(--motion-press-duration) ease, box-shadow var(--motion-press-duration) ease'
  };

  const content = <span className="pressable" aria-label={ariaLabel}>{children}</span>;

  if (href) {
    return <Link href={href} style={style as any}>{content}</Link>;
  }
  return <button type="button" onClick={onClick} style={style} aria-label={ariaLabel}>{content}</button>;
}
