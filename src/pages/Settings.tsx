import { useState } from 'react';
import { 
  User, 
  Bell, 
  Database, 
  Download,
  Upload,
  Trash2,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { useStore } from '../hooks/useStore';

export function Settings() {
  const { students } = useStore();
  const [showExportSuccess, setShowExportSuccess] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  
  const handleExportData = () => {
    const data = {
      exportDate: new Date().toISOString(),
      students,
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `counseling-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    setShowExportSuccess(true);
    setTimeout(() => setShowExportSuccess(false), 3000);
  };
  
  const handleResetData = () => {
    localStorage.removeItem('counseling-app-students');
    window.location.reload();
  };
  
  return (
    <div className="p-8 max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-ink mb-2">Settings</h1>
        <p className="text-slate">
          Manage your preferences and data
        </p>
      </div>
      
      {/* Settings Sections */}
      <div className="space-y-6">
        {/* Profile */}
        <div className="bg-white rounded-2xl shadow-soft p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-sage/10 flex items-center justify-center">
              <User className="w-5 h-5 text-sage" />
            </div>
            <div>
              <h2 className="font-display font-semibold text-ink">Profile</h2>
              <p className="text-xs text-stone">Your account information</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Counselor Name</label>
              <input
                type="text"
                defaultValue="College Counselor"
                className="w-full px-4 py-3 bg-pearl rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-sage/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Email</label>
              <input
                type="email"
                defaultValue="counselor@example.com"
                className="w-full px-4 py-3 bg-pearl rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-sage/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Organization</label>
              <input
                type="text"
                defaultValue="Alia College Counseling"
                className="w-full px-4 py-3 bg-pearl rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-sage/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Phone</label>
              <input
                type="tel"
                defaultValue="(555) 000-0000"
                className="w-full px-4 py-3 bg-pearl rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-sage/50"
              />
            </div>
          </div>
          
          <button className="mt-4 px-6 py-2 bg-sage text-white rounded-xl font-medium hover:bg-sage-dark transition-colors">
            Save Changes
          </button>
        </div>
        
        {/* Notifications */}
        <div className="bg-white rounded-2xl shadow-soft p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-amber/10 flex items-center justify-center">
              <Bell className="w-5 h-5 text-amber" />
            </div>
            <div>
              <h2 className="font-display font-semibold text-ink">Notifications</h2>
              <p className="text-xs text-stone">Manage your notification preferences</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-medium text-ink">Deadline Reminders</p>
                <p className="text-sm text-stone">Get notified about upcoming deadlines</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-sage rounded focus:ring-sage" />
            </label>
            
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-medium text-ink">Follow-up Reminders</p>
                <p className="text-sm text-stone">Get notified about pending follow-ups</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-sage rounded focus:ring-sage" />
            </label>
            
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-medium text-ink">Weekly Summary</p>
                <p className="text-sm text-stone">Receive a weekly summary email</p>
              </div>
              <input type="checkbox" className="w-5 h-5 text-sage rounded focus:ring-sage" />
            </label>
          </div>
        </div>
        
        {/* Data Management */}
        <div className="bg-white rounded-2xl shadow-soft p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-lavender/10 flex items-center justify-center">
              <Database className="w-5 h-5 text-lavender" />
            </div>
            <div>
              <h2 className="font-display font-semibold text-ink">Data Management</h2>
              <p className="text-xs text-stone">Export, import, or reset your data</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {/* Data Stats */}
            <div className="bg-pearl/50 rounded-xl p-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-ink">{students.length}</p>
                  <p className="text-xs text-stone">Students</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-ink">
                    {students.reduce((acc, s) => acc + s.communications.length, 0)}
                  </p>
                  <p className="text-xs text-stone">Communications</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-ink">
                    {students.reduce((acc, s) => acc + s.colleges.length, 0)}
                  </p>
                  <p className="text-xs text-stone">Applications</p>
                </div>
              </div>
            </div>
            
            {/* Export */}
            <div className="flex items-center justify-between p-4 border border-pearl rounded-xl">
              <div>
                <p className="font-medium text-ink">Export Data</p>
                <p className="text-sm text-stone">Download all your data as JSON</p>
              </div>
              <button 
                onClick={handleExportData}
                className="flex items-center gap-2 px-4 py-2 bg-sage text-white rounded-xl font-medium hover:bg-sage-dark transition-colors"
              >
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
            
            {showExportSuccess && (
              <div className="flex items-center gap-2 p-3 bg-sage/10 text-sage rounded-xl">
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-sm font-medium">Data exported successfully!</span>
              </div>
            )}
            
            {/* Import */}
            <div className="flex items-center justify-between p-4 border border-pearl rounded-xl">
              <div>
                <p className="font-medium text-ink">Import Data</p>
                <p className="text-sm text-stone">Restore data from a backup file</p>
              </div>
              <label className="flex items-center gap-2 px-4 py-2 bg-pearl text-slate rounded-xl font-medium hover:bg-pearl/70 transition-colors cursor-pointer">
                <Upload className="w-4 h-4" />
                Import
                <input type="file" accept=".json" className="hidden" />
              </label>
            </div>
            
            {/* Reset */}
            <div className="flex items-center justify-between p-4 border border-coral/30 rounded-xl bg-coral/5">
              <div>
                <p className="font-medium text-ink">Reset Data</p>
                <p className="text-sm text-stone">Delete all data and start fresh with sample data</p>
              </div>
              <button 
                onClick={() => setShowResetConfirm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-coral text-white rounded-xl font-medium hover:bg-coral/90 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Reset
              </button>
            </div>
            
            {showResetConfirm && (
              <div className="p-4 bg-coral/10 rounded-xl">
                <div className="flex items-start gap-3 mb-4">
                  <AlertTriangle className="w-5 h-5 text-coral shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-ink">Are you sure?</p>
                    <p className="text-sm text-stone">This will delete all your data and reload the app with sample data. This action cannot be undone.</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowResetConfirm(false)}
                    className="flex-1 px-4 py-2 bg-white text-slate rounded-xl font-medium hover:bg-pearl transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleResetData}
                    className="flex-1 px-4 py-2 bg-coral text-white rounded-xl font-medium hover:bg-coral/90 transition-colors"
                  >
                    Yes, Reset Everything
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* About */}
        <div className="bg-gradient-to-br from-midnight to-ink rounded-2xl p-6 text-white">
          <h2 className="font-display font-semibold text-xl mb-2">The Alia Blueprint</h2>
          <p className="text-cloud text-sm mb-4">
            A comprehensive 9-12 roadmap for college counseling operations. 
            Track students, communicate with families, and ensure no detail falls through the cracks.
          </p>
          <div className="flex items-center gap-4 text-xs text-stone">
            <span>Version 1.0.0</span>
            <span>•</span>
            <span>Built with React & Tailwind</span>
          </div>
        </div>
      </div>
    </div>
  );
}

