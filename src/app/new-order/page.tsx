'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/Card';
import CardTitle from '@/components/CardTitle';
import Button from '@/components/Button';
import PriceHistory from '@/components/PriceHistory';
import AddProductModal from '@/components/AddProductModal';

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

const INITIAL_PRODUCTS = [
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

// Mock order history for price history
const mockOrderHistory = [
  {
    orderId: 'ORD-001',
    customerId: 'C003',
    customerName: 'Bin Hamad Supplies',
    items: [
      { productId: 'P001', price: 97 },
      { productId: 'P005', price: 62 },
    ],
    date: new Date(Date.now() - 86400000 * 5), // 5 days ago
  },
  {
    orderId: 'ORD-002',
    customerId: 'C003',
    customerName: 'Bin Hamad Supplies',
    items: [
      { productId: 'P001', price: 95 },
    ],
    date: new Date(Date.now() - 86400000 * 12), // 12 days ago
  },
  {
    orderId: 'ORD-003',
    customerId: 'C007',
    customerName: 'Fresh Markets LLC',
    items: [
      { productId: 'P007', price: 115 },
    ],
    date: new Date(Date.now() - 86400000 * 3), // 3 days ago
  },
];

interface OrderItem {
  productId: string;
  name: string;
  qty: number;
  unit: string;
  price: number;
}

export default function NewOrderPage() {
  const router = useRouter();
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [customerQuery, setCustomerQuery] = useState('');
  const [productQuery, setProductQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<typeof CUSTOMERS[0] | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [qty, setQty] = useState('');
  const [unit, setUnit] = useState('CTN');
  const [price, setPrice] = useState('');
  const [notes, setNotes] = useState('');
  const [cashReceived, setCashReceived] = useState(false);
  const [showPriceHistory, setShowPriceHistory] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);
  const [showProductDropdown, setShowProductDropdown] = useState(false);
  const [priceHistory, setPriceHistory] = useState<Array<{ price: number; date: Date; customerName: string; orderId: string }>>([]);

  const customerMatches = CUSTOMERS.filter((c) =>
    c.name.toLowerCase().includes(customerQuery.toLowerCase())
  );
  const productMatches = products.filter(
    (p) =>
      p.name.toLowerCase().includes(productQuery.toLowerCase()) ||
      p.type.toLowerCase().includes(productQuery.toLowerCase()) ||
      p.size.toLowerCase().includes(productQuery.toLowerCase())
  );

  const handleAddProduct = (productData: { name: string; type: string; size: string; variant: string; defaultPrice: number }) => {
    const newId = 'P' + String(products.length + 1).padStart(3, '0');
    const newProduct = { id: newId, ...productData };
    setProducts([...products, newProduct]);
    // Auto-select the newly created product and add to order immediately
    setSelectedProduct(newProduct);
    setProductQuery('');
    setPrice(newProduct.defaultPrice.toString());
    // Auto-add to order with default qty of 1
    setOrderItems([
      ...orderItems,
      {
        productId: newProduct.id,
        name: newProduct.name,
        qty: 1,
        unit: 'CTN',
        price: newProduct.defaultPrice,
      },
    ]);
    // Clear notes when new product is added
    setNotes('');
  };

  const addItem = () => {
    if (!selectedProduct || !qty || !price) {
      alert('Please fill in quantity and price');
      return;
    }
    setOrderItems([
      ...orderItems,
      {
        productId: selectedProduct.id,
        name: selectedProduct.name,
        qty: parseFloat(qty),
        unit,
        price: parseFloat(price),
      },
    ]);
    // Clear search and form after adding item
    setProductQuery('');
    setSelectedProduct(null);
    setQty('');
    setPrice('');
    setShowProductDropdown(false);
  };

  const removeItem = (index: number) => {
    setOrderItems(orderItems.filter((_, i) => i !== index));
  };

  const submitOrder = () => {
    if (!selectedCustomer || orderItems.length === 0) return;
    alert(`Order submitted! (Will connect to API later)`);
    router.push('/orders');
  };

  const total = orderItems.reduce((sum, item) => sum + item.qty * item.price, 0);

  // Load price history when both customer and product are selected
  useEffect(() => {
    if (selectedCustomer && selectedProduct) {
      const history = mockOrderHistory
        .filter((order) => order.customerId === selectedCustomer.id)
        .flatMap((order) =>
          order.items
            .filter((item) => item.productId === selectedProduct.id)
            .map((item) => ({
              price: item.price,
              date: order.date,
              customerName: order.customerName,
              orderId: order.orderId,
            }))
        )
        .sort((a, b) => b.date.getTime() - a.date.getTime());
      setPriceHistory(history);
    } else {
      setPriceHistory([]);
    }
  }, [selectedCustomer, selectedProduct]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.dropdown-container')) {
        setShowCustomerDropdown(false);
        setShowProductDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="w-full">
      <h1 className="text-lg font-bold mb-1">New Order</h1>
      <p className="text-xs text-[#64748b] mb-4">Sales entry form</p>

      <Card>
        <CardTitle>Customer</CardTitle>
        <div className="relative dropdown-container">
          <input
            type="text"
            placeholder="Search customer name…"
            value={customerQuery}
            onChange={(e) => {
              setCustomerQuery(e.target.value);
              setShowCustomerDropdown(true);
            }}
            onFocus={() => setShowCustomerDropdown(true)}
            className="w-full bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg text-sm px-3.5 py-2.5 outline-none focus:border-[#14b8a6] transition-colors"
          />
          {showCustomerDropdown && customerQuery && customerMatches.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#14b8a6] rounded-lg shadow-lg z-50 max-h-56 overflow-y-auto">
              {customerMatches.map((customer) => (
                <div
                  key={customer.id}
                  onClick={() => {
                    setSelectedCustomer(customer);
                    setCustomerQuery(customer.name);
                    setShowCustomerDropdown(false);
                  }}
                  className="px-3.5 py-2.5 cursor-pointer hover:bg-[#f1f5f9] text-sm border-b border-[#e2e8f0] last:border-0"
                >
                  {customer.name}
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>

      <Card>
        <CardTitle>Add Items</CardTitle>
        <div className="mb-3.5">
          <label className="text-xs text-[#64748b] font-medium block mb-1.5">Search Product</label>
          <div className="relative dropdown-container">
            <input
              type="text"
              placeholder="Type name, size, type… (e.g. 200cc, bowl, juice)"
              value={productQuery}
              onChange={(e) => {
                setProductQuery(e.target.value);
                setShowProductDropdown(true);
              }}
              onFocus={() => setShowProductDropdown(true)}
              className="w-full bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg text-sm px-3.5 py-2.5 outline-none focus:border-[#14b8a6] transition-colors"
            />
            {showProductDropdown && productQuery && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#14b8a6] rounded-lg shadow-lg z-50 max-h-56 overflow-y-auto">
                {productMatches.length > 0 ? (
                  productMatches.map((product) => (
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
                  ))
                ) : (
                  <div
                    onClick={() => {
                      setShowAddProduct(true);
                      setShowProductDropdown(false);
                    }}
                    className="px-3.5 py-2.5 cursor-pointer hover:bg-[#f1f5f9] text-sm text-[#64748b]"
                  >
                    <span className="text-[#14b8a6] font-semibold">+ Create new product</span> &quot;{productQuery}&quot;
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {selectedProduct && (
          <div className="bg-[#f1f5f9] border border-[#14b8a6] rounded-lg p-3 mb-3">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="text-sm font-semibold">{selectedProduct.name}</div>
                <div className="text-xs text-[#64748b] font-mono">
                  {selectedProduct.type} · {selectedProduct.size} · {selectedProduct.variant}
                </div>
              </div>
              {selectedCustomer && priceHistory.length > 0 && (
                <button
                  onClick={() => setShowPriceHistory(true)}
                  className="ml-2 text-xs text-[#14b8a6] hover:underline shrink-0"
                >
                  View History
                </button>
              )}
            </div>
          </div>
        )}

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
              <label className="text-xs text-[#64748b] font-medium block mb-1.5">
                Price (per unit)
              </label>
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
              + Add to Order
            </Button>
            <p className="text-xs text-[#64748b] mt-2 text-center">
              Item added? Search for another product to add more items
            </p>
          </>
        )}
      </Card>

      {orderItems.length > 0 && (
        <Card>
          <CardTitle>Order Items</CardTitle>
          <div className="space-y-2 mb-3">
            {orderItems.map((item, index) => (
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
            <span className="text-[#64748b]">Total Items</span>
            <span className="font-mono text-[#14b8a6] font-semibold">
              {orderItems.length} items · {total.toFixed(0)} total
            </span>
          </div>
        </Card>
      )}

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

      <Button onClick={submitOrder} className="mt-4">
        Submit Order
      </Button>

      <PriceHistory
        history={priceHistory}
        isOpen={showPriceHistory}
        onClose={() => setShowPriceHistory(false)}
      />

      <AddProductModal
        isOpen={showAddProduct}
        onClose={() => setShowAddProduct(false)}
        onAdd={handleAddProduct}
      />
    </div>
  );
}
