'use client';

import { useState } from 'react';
import Card from './Card';
import CardTitle from './CardTitle';
import Button from './Button';

interface Product {
  id: string;
  name: string;
  type: string;
  size: string;
  variant: string;
  defaultPrice: number;
}

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (product: Omit<Product, 'id'>) => void;
}

export default function AddProductModal({ isOpen, onClose, onAdd }: AddProductModalProps) {
  const [name, setName] = useState('');
  const [type, setType] = useState('Cup');
  const [size, setSize] = useState('');
  const [variant, setVariant] = useState('');
  const [defaultPrice, setDefaultPrice] = useState('');

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!name || !size) {
      alert('Please enter product name and size');
      return;
    }
    onAdd({
      name,
      type,
      size,
      variant: variant || 'Standard',
      defaultPrice: parseFloat(defaultPrice) || 0,
    });
    // Reset form
    setName('');
    setType('Cup');
    setSize('');
    setVariant('');
    setDefaultPrice('');
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div
          className="bg-white rounded-2xl p-5 w-full max-w-md shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold">Add New Product</h2>
            <button
              onClick={onClose}
              className="text-[#64748b] hover:text-[#0f172a] text-xl leading-none"
            >
              ×
            </button>
          </div>

          <div className="space-y-3.5">
            <div>
              <label className="text-xs text-[#64748b] font-medium block mb-1.5">
                Full Product Name
              </label>
              <input
                type="text"
                placeholder="e.g. Cup 200cc MPC"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg text-sm px-3.5 py-2.5 outline-none focus:border-[#14b8a6] transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-[#64748b] font-medium block mb-1.5">Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg text-sm px-3.5 py-2.5 outline-none focus:border-[#14b8a6] transition-colors cursor-pointer"
                >
                  <option>Cup</option>
                  <option>Bowl</option>
                  <option>Soufflé Cup</option>
                  <option>Juice Cup</option>
                  <option>Container</option>
                  <option>Plate</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-[#64748b] font-medium block mb-1.5">Size</label>
                <input
                  type="text"
                  placeholder="e.g. 200cc, 14oz"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg text-sm px-3.5 py-2.5 outline-none focus:border-[#14b8a6] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-[#64748b] font-medium block mb-1.5">
                Variant / Grade
              </label>
              <input
                type="text"
                placeholder="e.g. MPC, FP, White, Natural"
                value={variant}
                onChange={(e) => setVariant(e.target.value)}
                className="w-full bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg text-sm px-3.5 py-2.5 outline-none focus:border-[#14b8a6] transition-colors"
              />
            </div>

            <div>
              <label className="text-xs text-[#64748b] font-medium block mb-1.5">
                Default Price
              </label>
              <input
                type="number"
                placeholder="0.00"
                step="0.01"
                value={defaultPrice}
                onChange={(e) => setDefaultPrice(e.target.value)}
                className="w-full bg-[#f1f5f9] border border-[#e2e8f0] rounded-lg text-sm px-3.5 py-2.5 outline-none focus:border-[#14b8a6] transition-colors"
              />
            </div>
          </div>

          <div className="flex gap-2 mt-5">
            <Button variant="secondary" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="flex-1">
              Save Product
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
