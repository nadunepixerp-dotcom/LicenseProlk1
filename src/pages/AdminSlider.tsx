import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X, Check, ImageIcon, Eye, EyeOff } from 'lucide-react';
import { collection, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { useSettings } from '../context/SettingsContext';
import { HeroSlide } from '../types';
import { cn } from '../lib/utils';

const AdminSlider = () => {
  const { heroSlides } = useSettings();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState<HeroSlide | null>(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    imageUrl: '',
    title: '',
    subtitle: '',
    buttonText: 'View All Products',
    order: 0,
    isEnabled: true
  });

  const handleOpenModal = (slide?: HeroSlide) => {
    if (slide) {
      setEditingSlide(slide);
      setFormData({
        imageUrl: slide.imageUrl,
        title: slide.title,
        subtitle: slide.subtitle,
        buttonText: slide.buttonText,
        order: slide.order,
        isEnabled: slide.isEnabled
      });
    } else {
      setEditingSlide(null);
      setFormData({
        imageUrl: '',
        title: '',
        subtitle: '',
        buttonText: 'View All Products',
        order: heroSlides.length + 1,
        isEnabled: true
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingSlide) {
        await updateDoc(doc(db, 'heroSlides', editingSlide.id), formData);
      } else {
        await addDoc(collection(db, 'heroSlides'), formData);
      }
      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
      alert('Error saving slide');
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this slide?')) {
      try {
        await deleteDoc(doc(db, 'heroSlides', id));
      } catch (err) {
        console.error(err);
        alert('Error deleting slide');
      }
    }
  };

  const toggleStatus = async (slide: HeroSlide) => {
    try {
      await updateDoc(doc(db, 'heroSlides', slide.id), { isEnabled: !slide.isEnabled });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-blue-900">Hero Slider</h1>
          <p className="text-gray-500">Manage the main banners on your homepage.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg"
        >
          <Plus size={20} />
          Add New Slide
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {heroSlides.map((slide) => (
          <div key={slide.id} className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden group">
            <div className="relative aspect-video bg-gray-100">
              <img src={slide.imageUrl} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h3 className="text-xl font-bold mb-1">{slide.title}</h3>
                <p className="text-sm text-white/80 line-clamp-1">{slide.subtitle}</p>
              </div>
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={() => toggleStatus(slide)}
                  className={cn(
                    "p-2 rounded-lg transition-all backdrop-blur-md",
                    slide.isEnabled ? "bg-green-500/80 text-white" : "bg-red-500/80 text-white"
                  )}
                  title={slide.isEnabled ? "Disable" : "Enable"}
                >
                  {slide.isEnabled ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
              </div>
            </div>
            <div className="p-8 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="bg-gray-100 px-3 py-1 rounded-full text-xs font-bold text-gray-500">
                  Order: {slide.order}
                </div>
                {!slide.isEnabled && (
                  <span className="text-xs font-bold text-red-500 uppercase tracking-wider">Disabled</span>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleOpenModal(slide)}
                  className="p-3 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                >
                  <Edit2 size={20} />
                </button>
                <button
                  onClick={() => handleDelete(slide.id)}
                  className="p-3 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
        {heroSlides.length === 0 && (
          <div className="col-span-full p-24 text-center bg-white rounded-[2.5rem] border border-dashed border-gray-200">
             <ImageIcon size={48} className="text-gray-200 mx-auto mb-4" />
             <p className="text-gray-400 font-medium">No slides created yet.</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-8">
          <div className="absolute inset-0 bg-blue-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl p-10 overflow-y-auto max-h-full">
            <h2 className="text-2xl font-black text-blue-900 mb-8">
              {editingSlide ? 'Edit Slide' : 'Add New Slide'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Slide Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="Large headline..."
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Subtitle</label>
                <textarea
                  required
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all h-24 resize-none"
                  placeholder="Short subheadline..."
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Button Text</label>
                  <input
                    type="text"
                    required
                    value={formData.buttonText}
                    onChange={(e) => setFormData({ ...formData, buttonText: e.target.value })}
                    className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Display Order</label>
                  <input
                    type="number"
                    required
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
                    className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Image URL</label>
                <input
                  type="url"
                  required
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="https://..."
                />
              </div>
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
                <input
                  type="checkbox"
                  id="isEnabled"
                  checked={formData.isEnabled}
                  onChange={(e) => setFormData({ ...formData, isEnabled: e.target.checked })}
                  className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="isEnabled" className="text-sm font-bold text-gray-700 cursor-pointer">
                  Enable this slide
                </label>
              </div>
              <div className="pt-6 flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-grow py-4 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-grow bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-xl flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? 'Saving...' : 'Save Slide'}
                  {!loading && <Check size={20} />}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSlider;
