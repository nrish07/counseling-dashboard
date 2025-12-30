import { useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { MissingItem } from '../types';

interface MissingItemModalProps {
  studentId: string;
  onClose: () => void;
}

type Category = MissingItem['category'];
type Priority = MissingItem['priority'];

export function MissingItemModal({ studentId, onClose }: MissingItemModalProps) {
  const { addMissingItem } = useStore();
  
  const [formData, setFormData] = useState({
    category: 'other' as Category,
    item: '',
    priority: 'medium' as Priority,
    dueDate: '',
    notes: '',
  });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    addMissingItem(studentId, {
      category: formData.category,
      item: formData.item,
      priority: formData.priority,
      dueDate: formData.dueDate || undefined,
      notes: formData.notes || undefined,
      resolved: false,
    });
    
    onClose();
  };
  
  const categories: { value: Category; label: string }[] = [
    { value: 'academic', label: 'Academic' },
    { value: 'testing', label: 'Testing' },
    { value: 'activity', label: 'Activity' },
    { value: 'essay', label: 'Essay' },
    { value: 'recommendation', label: 'Recommendation' },
    { value: 'application', label: 'Application' },
    { value: 'summer', label: 'Summer' },
    { value: 'other', label: 'Other' },
  ];
  
  const priorities: { value: Priority; label: string; color: string }[] = [
    { value: 'low', label: 'Low', color: 'bg-stone/20 text-stone' },
    { value: 'medium', label: 'Medium', color: 'bg-info/20 text-info' },
    { value: 'high', label: 'High', color: 'bg-amber/20 text-amber-dark' },
    { value: 'urgent', label: 'Urgent', color: 'bg-coral/20 text-coral' },
  ];
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg">
        <div className="flex items-center justify-between p-5 border-b border-pearl">
          <h2 className="font-display font-semibold text-ink text-lg">Add Action Item</h2>
          <button onClick={onClose} className="p-2 hover:bg-pearl rounded-lg transition-colors">
            <X className="w-5 h-5 text-slate" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Category</label>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, category: cat.value }))}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    formData.category === cat.value
                      ? 'bg-sage text-white'
                      : 'bg-pearl text-slate hover:bg-pearl/70'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
          
          {/* Item */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Action Item</label>
            <textarea
              value={formData.item}
              onChange={(e) => setFormData(prev => ({ ...prev, item: e.target.value }))}
              placeholder="What needs to be done?"
              rows={2}
              className="w-full px-4 py-3 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50 resize-none"
              required
            />
          </div>
          
          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Priority</label>
            <div className="flex gap-2">
              {priorities.map(p => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, priority: p.value }))}
                  className={`flex-1 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                    formData.priority === p.value
                      ? p.color.replace('/20', '').replace('text-', 'bg-') + ' text-white'
                      : p.color
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          
          {/* Due Date */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Due Date (optional)</label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
              className="w-full px-4 py-3 bg-pearl rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-sage/50"
            />
          </div>
          
          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Notes (optional)</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Additional details..."
              rows={2}
              className="w-full px-4 py-3 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50 resize-none"
            />
          </div>
          
          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-pearl text-slate rounded-xl font-medium hover:bg-pearl/70 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-sage text-white rounded-xl font-medium hover:bg-sage-dark transition-colors"
            >
              Add Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

