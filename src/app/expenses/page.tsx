'use client';

import { useState } from 'react';
import Card from '@/components/Card';
import CardTitle from '@/components/CardTitle';
import Button from '@/components/Button';

interface Expense {
  id: string;
  desc: string;
  cat: string;
  amt: number;
  time: Date;
}

const mockExpenses: Expense[] = [
  { id: 'E001', desc: 'Morning fuel', cat: 'Fuel', amt: 45, time: new Date(Date.now() - 5000000) },
];

function formatTime(d: Date) {
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>(mockExpenses);
  const [desc, setDesc] = useState('');
  const [cat, setCat] = useState('Fuel');
  const [amt, setAmt] = useState('');

  const addExpense = () => {
    if (!desc || !amt) return;
    setExpenses([
      ...expenses,
      { id: 'E' + Date.now(), desc, cat, amt: parseFloat(amt), time: new Date() },
    ]);
    setDesc('');
    setAmt('');
  };

  const total = expenses.reduce((sum, e) => sum + e.amt, 0);

  return (
    <div className="w-full">
      <h1 className="text-lg font-bold mb-1">Daily Expenses</h1>
      <p className="text-xs text-[#64748b] mb-4 font-mono">{new Date().toDateString()}</p>

      <Card>
        <CardTitle>Add Expense</CardTitle>
        <div className="grid grid-cols-2 gap-2 mb-3.5">
          <div>
            <label className="text-xs text-[#64748b] font-medium block mb-1.5">Description</label>
            <input
              type="text"
              placeholder="e.g. Fuel, Lunch…"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg text-sm px-3.5 py-2.5 outline-none focus:border-[#14b8a6] transition-colors"
            />
          </div>
          <div>
            <label className="text-xs text-[#64748b] font-medium block mb-1.5">Category</label>
            <select
              value={cat}
              onChange={(e) => setCat(e.target.value)}
              className="w-full bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg text-sm px-3.5 py-2.5 outline-none focus:border-[#14b8a6] transition-colors cursor-pointer"
            >
              <option>Fuel</option>
              <option>Freight</option>
              <option>Staff</option>
              <option>Office</option>
              <option>Maintenance</option>
              <option>Other</option>
            </select>
          </div>
        </div>
        <div className="mb-3.5">
          <label className="text-xs text-[#64748b] font-medium block mb-1.5">Amount</label>
          <input
            type="number"
            placeholder="0.00"
            step="0.01"
            value={amt}
            onChange={(e) => setAmt(e.target.value)}
            className="w-full bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg text-sm px-3.5 py-2.5 outline-none focus:border-[#14b8a6] transition-colors"
          />
        </div>
        <Button onClick={addExpense}>Add Expense</Button>
      </Card>

      <Card>
        <div className="flex justify-between items-center mb-3">
          <CardTitle className="mb-0">Today&apos;s Log</CardTitle>
          <div className="font-mono text-sm text-[#f97316] font-semibold">
            Total: {total.toFixed(2)}
          </div>
        </div>
        {expenses.length === 0 ? (
          <div className="text-center text-[#64748b] py-10 text-sm">No expenses logged today</div>
        ) : (
          <div className="space-y-0">
            {expenses.slice().reverse().map((expense) => (
              <div
                key={expense.id}
                className="flex justify-between items-center py-2.5 border-b border-[#e2e8f0] last:border-0 text-sm"
              >
                <div>
                  <div>{expense.desc}</div>
                  <div className="text-xs text-[#64748b] mt-0.5">
                    {expense.cat} · {formatTime(expense.time)}
                  </div>
                </div>
                <div className="font-mono text-[#f97316] font-semibold">{expense.amt.toFixed(2)}</div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
