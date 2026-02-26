'use client';

import { useState } from 'react';
import Card from '@/components/Card';
import CardTitle from '@/components/CardTitle';

const ROLES = [
  { id: 'Owner', label: '👤 Owner' },
  { id: 'Sales', label: '📋 Sales' },
  { id: 'Warehouse', label: '📦 Warehouse' },
];

export default function SettingsPage() {
  const [currentRole, setCurrentRole] = useState('Owner');

  return (
    <div className="w-full">
      <h1 className="text-lg font-bold mb-4">Settings</h1>

      <Card>
        <CardTitle className="mb-0">Current Role</CardTitle>
        <p className="text-xs text-[#64748b] my-1.5 mb-2.5">
          Switch to see the app from each user&apos;s perspective
        </p>
        <div className="grid grid-cols-3 gap-2">
          {ROLES.map((role) => (
            <button
              key={role.id}
              onClick={() => setCurrentRole(role.id)}
              className={`px-2.5 py-2.5 rounded-lg border text-xs text-center transition-all ${
                currentRole === role.id
                  ? 'border-[#14b8a6] text-[#14b8a6] bg-[#14b8a620]'
                  : 'border-[#e2e8f0] text-[#64748b] hover:border-[#14b8a6]'
              }`}
            >
              {role.label}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
