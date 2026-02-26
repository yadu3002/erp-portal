'use client';

import { useState } from 'react';
import Card from './Card';
import CardTitle from './CardTitle';
import Button from './Button';

interface OrderItem {
  productId: string;
  name: string;
  qty: number;
  unit: string;
  price: number;
}

interface UpdateOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: {
    id: string;
    customerId: string;
    customerName: string;
    items: OrderItem[];
    notes: string;
    cashReceived?: boolean;
  };
  products: Array<{ id: string; name: string; type: string; size: string; variant: string; defaultPrice: number }>;
  onUpdate: (updatedOrder: { items: OrderItem[]; notes: string; cashReceived: boolean }) => void;
}

export default function UpdateOrderModal({ isOpen, onClose, order, products, onUpdate }: UpdateOrderModalProps) {
  const [items, setItems] = useState<OrderItem[]>(order.items);
  const [notes, setNotes] = useState(order.notes);
  const [cashReceived, setCashReceived] = useState(order.cashReceived || false);
  const [productQuery, setProductQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const [qty, setQty] = useState('');
  const [unit, setUnit] = useState('CTN');
  const [price, setPrice] = useState('');
  const [showProductDropdown, setShowProductDropdown] = useState(false);

  if (!isOpen) return null;

  const productMatches = products.filter(
    (p) =>
      p.name.toLowerCase().includes(productQuery.toLowerCase()) ||
      p.type.toLowerCase().includes(productQuery.toLowerCase()) ||
      p.size.toLowerCase().includes(productQuery.toLowerCase())
  );

  const addItem = () => {
    if (!selectedProduct || !qty || !price) {
      alert('Please fill in quantity and price');
      return;
    }
    setItems([
      ...items,
      {
        productId: selectedProduct.id,
        name: selectedProduct.name,
        qty: parseFloat(qty),
        unit,
        price: parseFloat(price),
      },
    ]);
    setSelectedProduct(null);
    setProductQuery('');
    setQty('');
    setPrice('');
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleUpdate = () => {
    onUpdate({ items, notes, cashReceived });
    onClose();
  };

  const total = items.reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto"
        onClick={onClose}
      >
        <div
          className="bg-white rounded-2xl p-5 w-full max-w-2xl shadow-xl my-8"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold">Update Order {order.id}</h2>
            <button
              onClick={onClose}
              className="text-[#64748b] hover:text-[#0f172a] text-xl leading-none"
            >
              ×
            </button>
          </div>

          <div className="mb-4">
            <div className="text-sm font-semibold text-[#0f172a]">{order.customerName}</div>
          </div>

          <Card>
            <CardTitle>Add Items</CardTitle>
            <div className="mb-3.5">
              <label className="text-xs text-[#64748b] font-medium block mb-1.5">Search Product</label>
              <div className="relative dropdown-container">
                <input
                  type="text"
                  placeholder="Type name, size, type…"
                  value={productQuery}
                  onChange={(e) => {
                    setProductQuery(e.target.value);
                    setShowProductDropdown(true);
                  }}
                  onFocus={() => setShowProductDropdown(true)}
                  className="w-full bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg text-sm px-3.5 py-2.5 outline-none focus:border-[#14b8a6] transition-colors"
                />
                {showProductDropdown && productQuery && productMatches.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#14b8a6] rounded-lg shadow-lg z-50 max-h-56 overflow-y-auto">
                    {productMatches.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => {
                          setSelectedProduct(product);
                          setProductQuery(product.name);
                          setPrice(product.defaultPrice.toString());
                          setShowProductDropdown(false);
                        }}
                        className="px-3.5 py-2.5 cursor-pointer hover:bg-[#f1f5f9] text-sm border-b border-[#e2e8f0] last:border-0 flex justify-between items-center"
                      >
                        <div>
                          <div className="font-medium">{product.name}</div>
                          <div className="text-xs text-[#64748b] font-mono">
                            {product.type} · {product.size} · {product.variant}
                          </div>
                        </div>
                        <div className="text-xs font-mono text-[#14b8a6] font-medium">
                          {product.defaultPrice}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {selectedProduct && (
              <>
                <div className="grid grid-cols-2 gap-2 mb-3.5">
                  <div>
                    <label className="text-xs text-[#64748b] font-medium block mb-1.5">Quantity</label>
                    <input
                      type="number"
                      placeholder="0"
                      min="1"
                      value={qty}
                      onChange={(e) => setQty(e.target.value)}
                      className="w-full bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg text-sm px-3.5 py-2.5 outline-none focus:border-[#14b8a6] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-[#64748b] font-medium block mb-1.5">Unit</label>
                    <select
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      className="w-full bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg text-sm px-3.5 py-2.5 outline-none focus:border-[#14b8a6] transition-colors cursor-pointer"
                    >
                      <option value="CTN">Carton (CTN)</option>
                      <option value="PKT">Packet (PKT)</option>
                      <option value="BOX">Box</option>
                      <option value="PCS">Pieces</option>
                    </select>
                  </div>
                </div>
                <div className="mb-3.5">
                  <label className="text-xs text-[#64748b] font-medium block mb-1.5">Price (per unit)</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg text-sm px-3.5 py-2.5 outline-none focus:border-[#14b8a6] transition-colors"
                  />
                </div>
                <Button variant="secondary" onClick={addItem} className="w-full">
                  + Add Item
                </Button>
              </>
            )}
          </Card>

          <Card>
            <CardTitle>Order Items</CardTitle>
            <div className="space-y-2 mb-3">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg p-3 relative"
                >
                  <button
                    onClick={() => removeItem(index)}
                    className="absolute top-2.5 right-2.5 text-[#64748b] hover:text-[#ef4444] text-lg leading-none"
                  >
                    ×
                  </button>
                  <div className="text-sm font-semibold mb-1">{item.name}</div>
                  <div className="text-xs text-[#64748b] font-mono flex gap-3 flex-wrap">
                    <span>
                      Qty: <span className="text-[#0f172a]">{item.qty} {item.unit}</span>
                    </span>
                    <span>
                      Price: <span className="text-[#14b8a6]">{item.price}</span>
                    </span>
                    <span>
                      Subtotal: <span className="text-[#0f172a]">{(item.qty * item.price).toFixed(0)}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="h-px bg-[#e2e8f0] my-3.5"></div>
            <div className="flex justify-between text-sm">
              <span className="text-[#64748b]">Total</span>
              <span className="font-mono text-[#14b8a6] font-semibold">{total.toFixed(0)}</span>
            </div>
          </Card>

          <Card>
            <CardTitle>Notes (optional)</CardTitle>
            <textarea
              rows={2}
              placeholder="Delivery instructions, special requests…"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg text-sm px-3.5 py-2.5 outline-none focus:border-[#14b8a6] transition-colors resize-none"
            />
          </Card>

          <Card>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="cashReceived"
                checked={cashReceived}
                onChange={(e) => setCashReceived(e.target.checked)}
                className="w-4 h-4 text-[#14b8a6] border-[#e2e8f0] rounded focus:ring-[#14b8a6] cursor-pointer"
              />
              <label htmlFor="cashReceived" className="text-sm text-[#0f172a] cursor-pointer">
                Cash Received
              </label>
            </div>
          </Card>

          <div className="flex gap-2 mt-5">
            <Button variant="secondary" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleUpdate} className="flex-1">
              Update Order
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
