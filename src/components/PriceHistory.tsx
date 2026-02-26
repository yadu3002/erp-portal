'use client';

interface PriceHistoryItem {
  price: number;
  date: Date;
  customerName: string;
  orderId: string;
}

interface PriceHistoryProps {
  history: PriceHistoryItem[];
  isOpen: boolean;
  onClose: () => void;
}

function formatDate(d: Date) {
  return d.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function PriceHistory({ history, isOpen, onClose }: PriceHistoryProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/20 z-40"
        onClick={onClose}
      />
      {/* Side Panel */}
      <div className="fixed right-0 top-0 h-full w-[280px] sm:w-[320px] bg-white border-l border-[#e2e8f0] shadow-lg z-50 overflow-y-auto">
        <div className="p-4 border-b border-[#e2e8f0] sticky top-0 bg-white">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold">Price History</h3>
            <button
              onClick={onClose}
              className="text-[#64748b] hover:text-[#0f172a] text-lg leading-none"
            >
              ×
            </button>
          </div>
          <p className="text-xs text-[#64748b]">Previous sales to this customer</p>
        </div>
        <div className="p-4 space-y-2">
          {history.length === 0 ? (
            <div className="text-xs text-[#64748b] text-center py-4">No price history</div>
          ) : (
            history.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-2.5"
              >
                <div className="flex justify-between items-start mb-1">
                  <div className="font-mono text-sm font-semibold text-[#14b8a6]">
                    {item.price}
                  </div>
                  <div className="text-[10px] text-[#64748b] font-mono">
                    {formatDate(item.date)}
                  </div>
                </div>
                <div className="text-xs text-[#64748b]">{item.customerName}</div>
                <div className="text-[10px] text-[#64748b] font-mono mt-0.5">
                  {item.orderId}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
