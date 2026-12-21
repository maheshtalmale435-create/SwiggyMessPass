import React, { useState } from 'react';
import { Plus, ToggleLeft, ToggleRight, Edit3, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { DietaryType, MealSlot } from '../../types';
import { VegBadge } from '../../components/VegBadge';
import { formatSlotLabel } from '../../utils/format';

const SAMPLE_IMAGES = [
  { label: 'North Indian Thali', url: '/images/north-indian.jpg' },
  { label: 'Deluxe Paneer Thali', url: '/images/hero-thali.jpg' },
  { label: 'South Indian Platter', url: '/images/south-indian.jpg' },
  { label: 'Regional Thali', url: '/images/regional-thali.jpg' },
  { label: 'Punjabi Kulcha Feast', url: '/images/punjabi-feast.jpg' },
  { label: 'Healthy Protein Bowl', url: '/images/healthy-bowl.jpg' },
  { label: 'Hyderabadi Biryani', url: '/images/biryani-handi.jpg' },
  { label: 'Snacks & Breakfast', url: '/images/snacks-breakfast.jpg' },
];

export const PartnerMenuPage: React.FC = () => {
  const { state, addMenuItem, updateMenuItem, toggleMenuItemAvailability } = useApp();
  const mess = state.messes.find((m) => m.id === state.partnerMessId) ?? state.messes[0];
  const items = state.menuItems.filter((item) => item.messId === mess.id);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [slot, setSlot] = useState<MealSlot>('lunch');
  const [dietary, setDietary] = useState<DietaryType>('veg');
  const [price, setPrice] = useState(90);
  const [image, setImage] = useState(SAMPLE_IMAGES[0].url);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<number>(90);

  const handleAddDish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addMenuItem({
      messId: mess.id,
      name: name.trim(),
      description: description.trim() || 'Freshly prepared daily mess meal.',
      slot,
      dietary,
      price,
      credits: 1,
      image,
      available: true,
      popular: true,
    });
    setName('');
    setDescription('');
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Add Dish Form */}
      <form
        onSubmit={handleAddDish}
        className="space-y-4 self-start rounded-2xl border border-[#E9E9EB] bg-white p-5 lg:col-span-5"
      >
        <div className="flex items-center gap-2 border-b border-[#E9E9EB] pb-3">
          <Plus className="h-4 w-4 text-[#FC8019]" aria-hidden="true" />
          <h2 className="font-display text-base font-extrabold text-[#282C3F]">
            Upload Daily Menu Item
          </h2>
        </div>

        <div>
          <label htmlFor="dish-name" className="block text-xs font-semibold text-[#282C3F]">
            Dish Name
          </label>
          <input
            id="dish-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Dal Makhani & Butter Naan Thali"
            className="mt-1 w-full rounded-xl border border-[#E9E9EB] px-3 py-2 text-sm focus:border-[#FC8019] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="dish-desc" className="block text-xs font-semibold text-[#282C3F]">
            Description
          </label>
          <textarea
            id="dish-desc"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Items included, roti count, sides..."
            className="mt-1 w-full rounded-xl border border-[#E9E9EB] px-3 py-2 text-sm focus:border-[#FC8019] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label htmlFor="dish-slot" className="block text-xs font-semibold text-[#282C3F]">
              Meal Slot
            </label>
            <select
              id="dish-slot"
              value={slot}
              onChange={(e) => setSlot(e.target.value as MealSlot)}
              className="mt-1 w-full rounded-xl border border-[#E9E9EB] bg-white px-2.5 py-2 text-xs font-semibold"
            >
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="snacks">Snacks</option>
              <option value="dinner">Dinner</option>
            </select>
          </div>

          <div>
            <label htmlFor="dish-diet" className="block text-xs font-semibold text-[#282C3F]">
              Dietary
            </label>
            <select
              id="dish-diet"
              value={dietary}
              onChange={(e) => setDietary(e.target.value as DietaryType)}
              className="mt-1 w-full rounded-xl border border-[#E9E9EB] bg-white px-2.5 py-2 text-xs font-semibold"
            >
              <option value="veg">Veg</option>
              <option value="egg">Egg</option>
              <option value="non-veg">Non-Veg</option>
            </select>
          </div>

          <div>
            <label htmlFor="dish-price" className="block text-xs font-semibold text-[#282C3F]">
              Price (₹)
            </label>
            <input
              id="dish-price"
              type="number"
              min={30}
              max={300}
              required
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#E9E9EB] px-2.5 py-2 text-xs font-bold"
            />
          </div>
        </div>

        <div>
          <label htmlFor="dish-image" className="block text-xs font-semibold text-[#282C3F]">
            Food Photo
          </label>
          <select
            id="dish-image"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#E9E9EB] bg-white px-3 py-2 text-xs font-semibold"
          >
            {SAMPLE_IMAGES.map((img) => (
              <option key={img.url + img.label} value={img.url}>
                {img.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-[#FC8019] py-2.5 text-xs font-bold text-white hover:bg-[#E56E0C]"
        >
          Publish to Student Menu
        </button>
      </form>

      {/* Current Menu List */}
      <div className="space-y-3 lg:col-span-7">
        <h2 className="font-display text-base font-extrabold text-[#282C3F]">
          Published Menu Items ({items.length})
        </h2>

        {items.map((item) => (
          <div
            key={item.id}
            className={`flex flex-col gap-3 rounded-2xl border bg-white p-4 sm:flex-row sm:items-center ${
              item.available ? 'border-[#E9E9EB]' : 'border-[#E9E9EB] opacity-65'
            }`}
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-20 w-24 shrink-0 rounded-xl object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <VegBadge type={item.dietary} />
                <span className="rounded bg-[#F7F7F7] px-2 py-0.5 text-[10px] font-bold text-[#686B78] uppercase">
                  {formatSlotLabel(item.slot)}
                </span>
                <h3 className="truncate text-sm font-bold text-[#282C3F]">{item.name}</h3>
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-[#686B78]">{item.description}</p>
              <div className="mt-2 flex items-center gap-3 text-xs">
                {editingId === item.id ? (
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      value={editPrice}
                      onChange={(e) => setEditPrice(Number(e.target.value))}
                      className="w-20 rounded-lg border border-[#FC8019] px-2 py-1 text-xs font-bold"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        updateMenuItem(item.id, { price: editPrice });
                        setEditingId(null);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#267E3E] px-2 py-1 text-[11px] font-bold text-white"
                    >
                      <Check className="h-3 w-3" /> Save
                    </button>
                  </div>
                ) : (
                  <>
                    <strong className="text-[#282C3F]">₹{item.price}</strong>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(item.id);
                        setEditPrice(item.price);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FC8019] hover:underline"
                    >
                      <Edit3 className="h-3 w-3" /> Edit Price
                    </button>
                  </>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleMenuItemAvailability(item.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold ${
                item.available
                  ? 'border-[#267E3E]/30 bg-[#ECFDF3] text-[#267E3E]'
                  : 'border-[#E9E9EB] bg-[#F7F7F7] text-[#686B78]'
              }`}
            >
              {item.available ? (
                <>
                  <ToggleRight className="h-4 w-4" /> Available
                </>
              ) : (
                <>
                  <ToggleLeft className="h-4 w-4" /> Unavailable
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
