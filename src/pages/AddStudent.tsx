import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, X, User, Mail, Phone, School, GraduationCap } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { GradeLevel, StudentStatus, Parent } from '../types';
import { v4 as uuidv4 } from 'uuid';

export function AddStudent() {
  const navigate = useNavigate();
  const { addStudent } = useStore();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    gradeLevel: 11 as GradeLevel,
    school: '',
    gpa: '',
    weightedGpa: '',
    status: 'on-track' as StudentStatus,
    hook: '',
    notes: '',
  });
  
  const [parents, setParents] = useState<Omit<Parent, 'id'>[]>([
    { name: '', email: '', phone: '', relationship: 'mother' }
  ]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    addStudent({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone || undefined,
      gradeLevel: formData.gradeLevel,
      school: formData.school,
      gpa: formData.gpa ? parseFloat(formData.gpa) : undefined,
      weightedGpa: formData.weightedGpa ? parseFloat(formData.weightedGpa) : undefined,
      status: formData.status,
      hook: formData.hook || undefined,
      notes: formData.notes || undefined,
      parents: parents
        .filter(p => p.name && p.email)
        .map(p => ({ ...p, id: uuidv4() })),
      courses: [],
      testScores: [],
      activities: [],
      summerExperiences: [],
      teacherRelationships: [],
      essays: [],
      colleges: [],
      communications: [],
      missingItems: [],
      yearProgress: [],
    });
    
    navigate('/students');
  };
  
  const addParent = () => {
    setParents([...parents, { name: '', email: '', phone: '', relationship: 'father' }]);
  };
  
  const removeParent = (index: number) => {
    setParents(parents.filter((_, i) => i !== index));
  };
  
  const updateParent = (index: number, field: keyof Omit<Parent, 'id'>, value: string) => {
    setParents(parents.map((p, i) => 
      i === index ? { ...p, [field]: value } : p
    ));
  };
  
  return (
    <div className="p-8 max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate('/students')}
          className="p-2 hover:bg-pearl rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-slate" />
        </button>
        <div>
          <h1 className="font-display text-3xl font-bold text-ink">Add New Student</h1>
          <p className="text-slate">Enter the student's information to get started</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="bg-white rounded-2xl shadow-soft p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-sage/10 flex items-center justify-center">
              <User className="w-5 h-5 text-sage" />
            </div>
            <h2 className="font-display font-semibold text-ink">Basic Information</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-2">First Name *</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                className="w-full px-4 py-3 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Last Name *</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                className="w-full px-4 py-3 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Email *</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full pl-12 pr-4 py-3 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Phone</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="(555) 000-0000"
                  className="w-full pl-12 pr-4 py-3 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Academic Information */}
        <div className="bg-white rounded-2xl shadow-soft p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-amber/10 flex items-center justify-center">
              <School className="w-5 h-5 text-amber" />
            </div>
            <h2 className="font-display font-semibold text-ink">Academic Information</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-2">School *</label>
              <input
                type="text"
                value={formData.school}
                onChange={(e) => setFormData(prev => ({ ...prev, school: e.target.value }))}
                placeholder="e.g., Lincoln High School"
                className="w-full px-4 py-3 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Grade Level *</label>
              <select
                value={formData.gradeLevel}
                onChange={(e) => setFormData(prev => ({ ...prev, gradeLevel: parseInt(e.target.value) as GradeLevel }))}
                className="w-full px-4 py-3 bg-pearl rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-sage/50"
                required
              >
                <option value={9}>9th Grade (Freshman)</option>
                <option value={10}>10th Grade (Sophomore)</option>
                <option value={11}>11th Grade (Junior)</option>
                <option value={12}>12th Grade (Senior)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">GPA (Unweighted)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="4"
                value={formData.gpa}
                onChange={(e) => setFormData(prev => ({ ...prev, gpa: e.target.value }))}
                placeholder="e.g., 3.85"
                className="w-full px-4 py-3 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">GPA (Weighted)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="5"
                value={formData.weightedGpa}
                onChange={(e) => setFormData(prev => ({ ...prev, weightedGpa: e.target.value }))}
                placeholder="e.g., 4.2"
                className="w-full px-4 py-3 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50"
              />
            </div>
          </div>
        </div>
        
        {/* Status & Notes */}
        <div className="bg-white rounded-2xl shadow-soft p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-lavender/10 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-lavender" />
            </div>
            <h2 className="font-display font-semibold text-ink">Status & Notes</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Status</label>
              <div className="flex gap-2">
                {(['on-track', 'needs-attention', 'urgent'] as StudentStatus[]).map(status => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, status }))}
                    className={`flex-1 px-4 py-2 rounded-xl text-sm font-medium capitalize transition-colors ${
                      formData.status === status
                        ? status === 'on-track' ? 'bg-sage text-white'
                        : status === 'needs-attention' ? 'bg-amber text-white'
                        : 'bg-coral text-white'
                        : 'bg-pearl text-slate hover:bg-pearl/70'
                    }`}
                  >
                    {status.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Hook / Narrative (Optional)</label>
              <textarea
                value={formData.hook}
                onChange={(e) => setFormData(prev => ({ ...prev, hook: e.target.value }))}
                placeholder="What's their unique story? What makes them stand out?"
                rows={3}
                className="w-full px-4 py-3 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50 resize-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Notes (Optional)</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Any additional notes about this student..."
                rows={3}
                className="w-full px-4 py-3 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50 resize-none"
              />
            </div>
          </div>
        </div>
        
        {/* Parents/Guardians */}
        <div className="bg-white rounded-2xl shadow-soft p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-coral/10 flex items-center justify-center">
                <User className="w-5 h-5 text-coral" />
              </div>
              <h2 className="font-display font-semibold text-ink">Parents/Guardians</h2>
            </div>
            <button
              type="button"
              onClick={addParent}
              className="flex items-center gap-1 text-sm text-sage hover:text-sage-dark font-medium"
            >
              <Plus className="w-4 h-4" />
              Add Parent
            </button>
          </div>
          
          <div className="space-y-4">
            {parents.map((parent, index) => (
              <div key={index} className="border border-pearl rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-slate">Parent/Guardian {index + 1}</span>
                  {parents.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeParent(index)}
                      className="p-1 hover:bg-pearl rounded transition-colors"
                    >
                      <X className="w-4 h-4 text-stone" />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={parent.name}
                    onChange={(e) => updateParent(index, 'name', e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-4 py-2 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50"
                  />
                  <input
                    type="email"
                    value={parent.email}
                    onChange={(e) => updateParent(index, 'email', e.target.value)}
                    placeholder="Email"
                    className="w-full px-4 py-2 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50"
                  />
                  <input
                    type="tel"
                    value={parent.phone}
                    onChange={(e) => updateParent(index, 'phone', e.target.value)}
                    placeholder="Phone (optional)"
                    className="w-full px-4 py-2 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50"
                  />
                  <select
                    value={parent.relationship}
                    onChange={(e) => updateParent(index, 'relationship', e.target.value as Parent['relationship'])}
                    className="w-full px-4 py-2 bg-pearl rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-sage/50"
                  >
                    <option value="mother">Mother</option>
                    <option value="father">Father</option>
                    <option value="guardian">Guardian</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => navigate('/students')}
            className="flex-1 px-6 py-3 bg-pearl text-slate rounded-xl font-medium hover:bg-pearl/70 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 px-6 py-3 bg-sage text-white rounded-xl font-medium hover:bg-sage-dark transition-colors"
          >
            Add Student
          </button>
        </div>
      </form>
    </div>
  );
}

