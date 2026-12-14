import React from 'react';
import { RoleType } from '../services/auth';

interface RoleBadgeProps {
  role: RoleType | string;
  size?: 'sm' | 'md';
}

export const RoleBadge: React.FC<RoleBadgeProps> = ({ role, size = 'md' }) => {
  const getBadgeStyle = () => {
    switch (role) {
      case 'Super Administrator':
        return 'bg-brand text-white border-brand';
      case 'Placement Administrator':
        return 'bg-accent text-white border-accent';
      case 'School Administrator':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'Placement Officer':
        return 'bg-tint text-brand-2 border-on-dark';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const isSmall = size === 'sm';

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap font-bold rounded-full border ${getBadgeStyle()} ${
        isSmall ? 'text-[9px] px-1.5 py-0.5' : 'text-[10px] px-2 py-0.5'
      }`}
    >
      {role}
    </span>
  );
};
