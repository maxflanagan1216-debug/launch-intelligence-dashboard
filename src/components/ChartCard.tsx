import { ReactNode } from 'react';

interface ChartCardProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export default function ChartCard({ title, children, className = '' }: ChartCardProps) {
  return (
    <div className={`card p-5 flex flex-col gap-4 ${className}`}>
      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">{title}</h3>
      <div className="flex-1">{children}</div>
    </div>
  );
}
