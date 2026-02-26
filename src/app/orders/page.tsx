'use client';

import { useState } from 'react';
import StatusBadge from '@/components/StatusBadge';
import Button from '@/components/Button';
import UpdateOrderModal from '@/components/UpdateOrderModal';

// Mock data - will be replaced with API calls later
const CUSTOMERS = [
  { id: 'C001', name: 'Al Fardan Trading' },
  { id: 'C002', name: 'Al Mana Group' },
  { id: 'C003', name: 'Bin Hamad Supplies' },
  { id: 'C004', name: 'City Mart Wholesale' },
  { id: 'C005', name: 'Delta Foods Co.' },
  { id: 'C006', name: 'Eastern Star Trading' },
  { id: 'C007', name: 'Fresh Markets LLC' },
  { id: 'C008', name: 'Gulf Pack Distributors' },
  { id: 'C009', name: 'Horizon Catering Supply' },
  { id: 'C010', name: 'Ideal Plastics' },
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
  { id: 'P009', name: 'Bowl 75cc Round', type: 'Bowl', size: '75cc', variant: 'Standard', defaultPrice: 55 },
  { id: 'P010', name: 'Bowl 500ml Oval', type: 'Bowl', size: '500ml', variant: 'Standard', defaultPrice: 88 },
];

type Order = {
  id: string;
  customerId: string;
  items: Array<{ productId: string; name: string; qty: number; unit: string; price: number }>;
  status: 'new' | 'processing' | 'delivered';
  time: Date;
  notes: string;
  amendments: Array<{ note: string; time: Date }>;
  cashReceived?: boolean;
};

const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    customerId: 'C003',
    items: [
      { productId: 'P001', name: 'Cup 200cc MPC', qty: 10, unit: 'CTN', price: 97 },
      { productId: 'P005', name: 'Soufflé Cup 3.25oz', qty: 5, unit: 'PKT', price: 62 },
    ],
    status: 'new' as const,
    time: new Date(Date.now() - 3600000),
    notes: '',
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
    notes: 'Urgent delivery',
    amendments: [
      { note: 'Qty changed from 5 CTN to 8 CTN — customer called back', time: new Date(Date.now() - 6000000) },
    ],
  },
  {
    id: 'ORD-003',
    customerId: 'C001',
    items: [
      { productId: 'P002', name: 'Cup 200cc FP', qty: 15, unit: 'CTN', price: 95 },
      { productId: 'P009', name: 'Bowl 75cc Round', qty: 12, unit: 'PKT', price: 55 },
      { productId: 'P004', name: 'Cup 80cc Standard', qty: 20, unit: 'CTN', price: 48 },
    ],
    status: 'new' as const,
    time: new Date(Date.now() - 1800000),
    notes: 'Regular delivery',
    amendments: [],
  },
  {
    id: 'ORD-004',
    customerId: 'C005',
    items: [
      { productId: 'P008', name: 'Juice Cup 16oz', qty: 6, unit: 'CTN', price: 125 },
      { productId: 'P010', name: 'Bowl 500ml Oval', qty: 8, unit: 'PKT', price: 88 },
    ],
    status: 'delivered' as const,
    time: new Date(Date.now() - 10800000),
    notes: 'Delivered successfully',
    amendments: [],
  },
];

function formatTime(d: Date) {
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [updatingOrder, setUpdatingOrder] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>(mockOrders);

  const filteredOrders = orders.filter((order) => {
    if (!searchQuery) return true;
    const customer = CUSTOMERS.find((c) => c.id === order.customerId);
    const q = searchQuery.toLowerCase();
    return (
      (customer && customer.name.toLowerCase().includes(q)) ||
      order.items.some((i) => i.name.toLowerCase().includes(q))
    );
  });

  const toggleRow = (orderId: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(orderId)) {
      newExpanded.delete(orderId);
    } else {
      newExpanded.add(orderId);
    }
    setExpandedRows(newExpanded);
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-lg font-bold">Today&apos;s Orders</h1>
          <div className="text-xs text-[#64748b] font-mono mt-0.5">
            {new Date().toDateString()}
          </div>
        </div>
        <div className="text-xs text-[#64748b]">{filteredOrders.length} orders</div>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Search customer or product…"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white border border-[#e2e8f0] rounded-lg text-sm px-3.5 py-2.5 outline-none focus:border-[#14b8a6] transition-colors"
        />
      </div>

      {filteredOrders.length === 0 ? (
        <div className="text-center text-[#64748b] py-10 text-sm">No orders yet today</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredOrders.map((order) => {
            const customer = CUSTOMERS.find((c) => c.id === order.customerId);
            const total = order.items.reduce((sum, item) => sum + item.qty * item.price, 0);
            const isExpanded = expandedRows.has(order.id);
            const status = order.amendments.length ? 'amended' : order.status;
            const itemCount = order.items.length;

            return (
              <div key={order.id}>
                <div
                  onClick={() => toggleRow(order.id)}
                  className="cursor-pointer group"
                >
                  <div className="bg-white border border-[#e2e8f0] rounded-xl h-48 w-full flex flex-col p-3 sm:p-4 hover:bg-[#f8fafc] hover:border-[#14b8a6] transition-all">
                    {/* Top: Order ID & Time */}
                    <div className="mb-3">
                      <div className="text-[10px] font-mono text-[#64748b] mb-1">
                        {order.id}
                      </div>
                      <div className="text-[10px] font-mono text-[#64748b]">
                        {formatTime(order.time)}
                      </div>
                    </div>

                    {/* Center: Customer Name */}
                    <div className="flex-1 mb-3">
                      <div className="text-base font-bold text-[#0f172a] mb-2 line-clamp-2">
                        {customer?.name || 'Unknown'}
                      </div>
                      <div className="text-xs text-[#64748b] mb-2">
                        {itemCount} {itemCount === 1 ? 'item' : 'items'}
                      </div>
                      {order.cashReceived && (
                        <div className="text-xs text-[#22c55e] font-semibold mb-1">
                          ✓ Cash Received
                        </div>
                      )}
                      {order.notes && (
                        <div className="text-xs text-[#64748b] line-clamp-2">
                          {order.notes}
                        </div>
                      )}
                    </div>

                    {/* Bottom: Status, Total & Update Button */}
                    <div className="flex items-center gap-1.5 sm:gap-2 pt-3 border-t border-[#e2e8f0]">
                      <StatusBadge status={status} />
                      <div className="flex-1 text-right">
                        <div className="text-sm sm:text-base font-mono font-bold text-[#14b8a6]">
                          {total.toFixed(0)}
                        </div>
                      </div>
                      <Button
                        variant="warn"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setUpdatingOrder(order);
                        }}
                        className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shrink-0"
                      >
                        Update
                      </Button>
                    </div>
                  </div>
                </div>

                {isExpanded && (
                  <div className="px-3 pb-3 pt-1">
                    <div className="space-y-1.5 mb-2">
                      {order.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex justify-between text-xs py-1 border-b border-[#e2e8f0] last:border-0"
                        >
                          <span className="text-[#0f172a]">
                            {item.name} × {item.qty} {item.unit}
                          </span>
                          <span className="font-mono text-[#14b8a6]">
                            {item.price} × {item.qty}
                          </span>
                        </div>
                      ))}
                    </div>
                    {order.amendments.length > 0 && (
                      <div className="space-y-1 mb-2">
                        {order.amendments.map((amend, idx) => (
                          <div
                            key={idx}
                            className="bg-orange-50 border-l-2 border-orange-500 pl-3 py-2 rounded-r text-xs"
                          >
                            <strong className="text-orange-700">AMEND:</strong>{' '}
                            <span className="text-orange-600">{amend.note}</span>
                            <div className="text-[10px] text-orange-500 mt-1">
                              {formatTime(amend.time)}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {updatingOrder && (
        <UpdateOrderModal
          isOpen={!!updatingOrder}
          onClose={() => setUpdatingOrder(null)}
          order={{
            id: updatingOrder.id,
            customerId: updatingOrder.customerId,
            customerName: CUSTOMERS.find((c) => c.id === updatingOrder.customerId)?.name || 'Unknown',
            items: updatingOrder.items,
            notes: updatingOrder.notes,
            cashReceived: updatingOrder.cashReceived || false,
          }}
          products={PRODUCTS}
          onUpdate={(updated) => {
            const updatedOrders = orders.map((o) =>
              o.id === updatingOrder.id
                ? {
                    ...o,
                    items: updated.items,
                    notes: updated.notes,
                    cashReceived: updated.cashReceived,
                    amendments: [
                      ...o.amendments,
                      { note: 'Order updated', time: new Date() },
                    ],
                  }
                : o
            );
            setOrders(updatedOrders);
            setUpdatingOrder(null);
          }}
        />
      )}
    </div>
  );
}
