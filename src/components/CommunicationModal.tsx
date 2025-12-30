import { useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { CommunicationType } from '../types';

interface CommunicationModalProps {
  studentId: string;
  onClose: () => void;
}

export function CommunicationModal({ studentId, onClose }: CommunicationModalProps) {
  const { students, addCommunication } = useStore();
  const student = students.find(s => s.id === studentId);
  
  const [formData, setFormData] = useState({
    type: 'email' as CommunicationType,
    subject: '',
    summary: '',
    direction: 'outbound' as 'inbound' | 'outbound',
    participants: [] as string[],
    followUpNeeded: false,
    followUpDate: '',
    tags: '',
  });
  
  const [participantInput, setParticipantInput] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    addCommunication(studentId, {
      type: formData.type,
      date: new Date().toISOString().split('T')[0],
      subject: formData.subject,
      summary: formData.summary,
      direction: formData.direction,
      participants: formData.participants,
      followUpNeeded: formData.followUpNeeded,
      followUpDate: formData.followUpDate || undefined,
      tags: formData.tags ? formData.tags.split(',').map(t => t.trim()) : undefined,
    });
    
    onClose();
  };
  
  const addParticipant = () => {
    if (participantInput.trim() && !formData.participants.includes(participantInput.trim())) {
      setFormData(prev => ({
        ...prev,
        participants: [...prev.participants, participantInput.trim()]
      }));
      setParticipantInput('');
    }
  };
  
  const removeParticipant = (name: string) => {
    setFormData(prev => ({
      ...prev,
      participants: prev.participants.filter(p => p !== name)
    }));
  };
  
  const quickAddParticipants = [
    student ? `${student.firstName} ${student.lastName}` : '',
    ...(student?.parents.map(p => p.name) || [])
  ].filter(Boolean);
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-pearl">
          <h2 className="font-display font-semibold text-ink text-lg">Log Communication</h2>
          <button onClick={onClose} className="p-2 hover:bg-pearl rounded-lg transition-colors">
            <X className="w-5 h-5 text-slate" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Type</label>
            <div className="flex flex-wrap gap-2">
              {(['email', 'phone', 'meeting', 'note', 'text'] as CommunicationType[]).map(type => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, type }))}
                  className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-colors ${
                    formData.type === type
                      ? 'bg-sage text-white'
                      : 'bg-pearl text-slate hover:bg-pearl/70'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
          
          {/* Direction */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Direction</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, direction: 'outbound' }))}
                className={`flex-1 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  formData.direction === 'outbound'
                    ? 'bg-sage text-white'
                    : 'bg-pearl text-slate hover:bg-pearl/70'
                }`}
              >
                Outbound (I reached out)
              </button>
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, direction: 'inbound' }))}
                className={`flex-1 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  formData.direction === 'inbound'
                    ? 'bg-info text-white'
                    : 'bg-pearl text-slate hover:bg-pearl/70'
                }`}
              >
                Inbound (They reached out)
              </button>
            </div>
          </div>
          
          {/* Subject */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Subject</label>
            <input
              type="text"
              value={formData.subject}
              onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
              placeholder="e.g., Essay Review Session"
              className="w-full px-4 py-3 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50"
              required
            />
          </div>
          
          {/* Summary */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Summary</label>
            <textarea
              value={formData.summary}
              onChange={(e) => setFormData(prev => ({ ...prev, summary: e.target.value }))}
              placeholder="Brief summary of the communication..."
              rows={3}
              className="w-full px-4 py-3 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50 resize-none"
              required
            />
          </div>
          
          {/* Participants */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Participants</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={participantInput}
                onChange={(e) => setParticipantInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addParticipant();
                  }
                }}
                placeholder="Add participant name"
                className="flex-1 px-4 py-2 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50"
              />
              <button
                type="button"
                onClick={addParticipant}
                className="px-4 py-2 bg-sage text-white rounded-xl text-sm font-medium hover:bg-sage-dark transition-colors"
              >
                Add
              </button>
            </div>
            {/* Quick add */}
            <div className="flex flex-wrap gap-1 mb-2">
              {quickAddParticipants.map(name => (
                <button
                  key={name}
                  type="button"
                  onClick={() => {
                    if (!formData.participants.includes(name)) {
                      setFormData(prev => ({
                        ...prev,
                        participants: [...prev.participants, name]
                      }));
                    }
                  }}
                  className="px-2 py-1 bg-pearl text-stone text-xs rounded-lg hover:bg-pearl/70 transition-colors"
                  disabled={formData.participants.includes(name)}
                >
                  + {name}
                </button>
              ))}
            </div>
            {/* Selected participants */}
            {formData.participants.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.participants.map(name => (
                  <span 
                    key={name}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-sage/10 text-sage rounded-full text-sm"
                  >
                    {name}
                    <button
                      type="button"
                      onClick={() => removeParticipant(name)}
                      className="hover:text-coral"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
          
          {/* Follow-up */}
          <div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.followUpNeeded}
                onChange={(e) => setFormData(prev => ({ ...prev, followUpNeeded: e.target.checked }))}
                className="w-5 h-5 rounded border-stone text-sage focus:ring-sage"
              />
              <span className="text-sm font-medium text-ink">Follow-up needed</span>
            </label>
            {formData.followUpNeeded && (
              <input
                type="date"
                value={formData.followUpDate}
                onChange={(e) => setFormData(prev => ({ ...prev, followUpDate: e.target.value }))}
                className="mt-2 w-full px-4 py-2 bg-pearl rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-sage/50"
              />
            )}
          </div>
          
          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Tags (comma-separated)</label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
              placeholder="e.g., essays, college-apps, parents"
              className="w-full px-4 py-3 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50"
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
              Log Communication
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

