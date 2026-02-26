'use client';

import { useState } from 'react';
import Card from '@/components/Card';
import CardTitle from '@/components/CardTitle';
import Button from '@/components/Button';

const CUSTOMERS = [
  { id: 'C001', name: 'Al Fardan Trading' },
  { id: 'C002', name: 'Al Mana Group' },
  { id: 'C003', name: 'Bin Hamad Supplies' },
  { id: 'C004', name: 'City Mart Wholesale' },
  { id: 'C005', name: 'Delta Foods Co.' },
];

const PRODUCTS = [
  { id: 'P001', name: 'Cup 200cc MPC', type: 'Cup', size: '200cc', variant: 'MPC', defaultPrice: 97 },
  { id: 'P002', name: 'Cup 200cc FP', type: 'Cup', size: '200cc', variant: 'FP', defaultPrice: 95 },
  { id: 'P003', name: 'Cup 200cc White', type: 'Cup', size: '200cc', variant: 'White', defaultPrice: 93 },
  { id: 'P004', name: 'Cup 80cc Standard', type: 'Cup', size: '80cc', variant: 'Standard', defaultPrice: 48 },
  { id: 'P005', name: 'Soufflé Cup 3.25oz', type: 'Soufflé Cup', size: '3.25oz', variant: 'Standard', defaultPrice: 62 },
  { id: 'P006', name: 'Soufflé Cup 2oz', type: 'Soufflé Cup', size: '2oz', variant: 'Standard', defaultPrice: 45 },
  { id: 'P007', name: 'Juice Cup 14oz', type: 'Juice Cup', size: '14oz', variant: 'Clear', defaultPrice: 115 },
  { id: 'P008', name: 'Juice Cup 16oz', type: 'Juice Cup', size: '16oz', variant: 'Clear', defaultPrice: 125 },
];

const mockOrders = [
  {
    id: 'ORD-001',
    customerId: 'C003',
    items: [
      { productId: 'P001', name: 'Cup 200cc MPC', qty: 10, unit: 'CTN', price: 97 },
    ],
    status: 'new' as const,
    time: new Date(Date.now() - 3600000),
    amendments: [],
  },
  {
    id: 'ORD-002',
    customerId: 'C007',
    items: [
      { productId: 'P007', name: 'Juice Cup 14oz', qty: 8, unit: 'CTN', price: 115 },
    ],
    status: 'processing' as const,
    time: new Date(Date.now() - 7200000),
    amendments: [{ note: 'Qty changed', time: new Date() }],
  },
];

const mockExpenses = [{ id: 'E001', desc: 'Fuel', cat: 'Fuel', amt: 45, time: new Date() }];

function formatTime(d: Date) {
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function DashboardPage() {
  const [productSearch, setProductSearch] = useState('');

  const ordersCount = mockOrders.length;
  const revenue = mockOrders.reduce(
    (sum, o) => sum + o.items.reduce((s, i) => s + i.qty * i.price, 0),
    0
  );
  const expenses = mockExpenses.reduce((sum, e) => sum + e.amt, 0);
  const amendedCount = mockOrders.filter((o) => o.amendments.length).length;

  const filteredProducts = PRODUCTS.filter(
    (p) =>
      !productSearch ||
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.type.toLowerCase().includes(productSearch.toLowerCase())
  );

  return (
    <div className="w-full">
      <h1 className="text-lg font-bold mb-4">Dashboard</h1>

      <div className="grid grid-cols-2 gap-2.5 mb-3">
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-3.5">
          <div className="text-2xl font-bold font-mono text-[#14b8a6]">{ordersCount}</div>
          <div className="text-xs text-[#64748b] mt-0.5">Orders Today</div>
        </div>
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-3.5">
          <div className="text-2xl font-bold font-mono text-[#14b8a6]">{revenue.toFixed(0)}</div>
          <div className="text-xs text-[#64748b] mt-0.5">Revenue Today</div>
        </div>
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-3.5">
          <div className="text-2xl font-bold font-mono text-[#14b8a6]">{expenses.toFixed(0)}</div>
          <div className="text-xs text-[#64748b] mt-0.5">Expenses Today</div>
        </div>
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-3.5">
          <div className="text-2xl font-bold font-mono text-[#14b8a6]">{amendedCount}</div>
          <div className="text-xs text-[#64748b] mt-0.5">Amended Orders</div>
        </div>
      </div>

      <Card>
        <CardTitle>Recent Customer Prices</CardTitle>
        <div className="space-y-0">
          {CUSTOMERS.slice(0, 3).map((customer) => {
            const lastOrder = mockOrders.find((o) => o.customerId === customer.id);
            if (!lastOrder) return null;
            return (
              <div
                key={customer.id}
                className="flex justify-between items-center py-2.5 border-b border-[#e2e8f0] last:border-0 text-sm"
              >
                <div>
                  <div>{customer.name}</div>
                  <div className="text-xs text-[#64748b] mt-0.5 font-mono">
                    {formatTime(lastOrder.time)}
                  </div>
                </div>
                <div className="text-xs text-[#64748b] font-mono text-right">
                  {lastOrder.items.map((i) => `${i.name.split(' ').slice(0, 2).join(' ')}: ${i.price}`).join(', ')}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card>
        <CardTitle>Product Master</CardTitle>
        <div className="mb-2.5">
          <input
            type="text"
            placeholder="Search products…"
            value={productSearch}
            onChange={(e) => setProductSearch(e.target.value)}
            className="w-full bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg text-xs px-3 py-2 outline-none focus:border-[#14b8a6] transition-colors"
          />
        </div>
        <div className="space-y-0 mb-3">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="flex justify-between items-center py-2.5 border-b border-[#e2e8f0] last:border-0 text-sm"
            >
              <div>
                <div className="text-sm">{product.name}</div>
                <div className="text-xs text-[#64748b] mt-0.5">
                  {product.type} · {product.size} · {product.variant}
                </div>
              </div>
              <div className="font-mono text-[#14b8a6] text-sm">{product.defaultPrice}</div>
            </div>
          ))}
        </div>
        <div className="h-px bg-[#e2e8f0] my-3.5"></div>
        <Button variant="secondary" size="sm" onClick={() => alert('Add product modal (coming soon)')}>
          + Add New Product
        </Button>
      </Card>
    </div>
  );
}
