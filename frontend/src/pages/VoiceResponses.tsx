import React, { useEffect, useState } from 'react';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Play,
  Volume2
} from 'lucide-react';
import { responseService } from '../services/responseService';

const VoiceResponses = () => {
  const [responses, setResponses] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentResponse, setCurrentResponse] = useState<any>(null);

  useEffect(() => {
    fetchResponses();
  }, []);

  const fetchResponses = async () => {
    const data = await responseService.getResponses();
    setResponses(data);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const data = {
      id: currentResponse?.id,
      name: formData.get('name'),
      trigger: formData.get('trigger'),
      content: formData.get('content'),
      type: formData.get('type'),
    };
    await responseService.saveResponse(data);
    setIsEditing(false);
    setCurrentResponse(null);
    fetchResponses();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this response?')) {
      await responseService.deleteResponse(id);
      fetchResponses();
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Voice Responses</h1>
          <p className="text-slate-500 mt-2">Configure automated responses for your callers.</p>
        </div>
        <button 
          onClick={() => {
            setCurrentResponse(null);
            setIsEditing(true);
          }}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-600/20"
        >
          <Plus className="w-5 h-5" />
          Add Response
        </button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search responses..." 
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
          />
        </div>
        <select className="px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20">
          <option>All Types</option>
          <option>Greeting</option>
          <option>Workflow</option>
          <option>Condition</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {responses.map((resp) => (
          <div key={resp.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Volume2 className="w-6 h-6" />
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    setCurrentResponse(resp);
                    setIsEditing(true);
                  }}
                  className="p-2 text-slate-400 hover:text-blue-600 transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleDelete(resp.id)}
                  className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">{resp.name}</h3>
            <div className="text-sm font-medium text-blue-600 mb-4">{resp.trigger}</div>
            <p className="text-slate-600 text-sm line-clamp-3 mb-6 bg-slate-50 p-3 rounded-lg italic">
              "{resp.content}"
            </p>
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-1 rounded">
                {resp.type}
              </span>
              <button className="flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors">
                <Play className="w-4 h-4 fill-current" />
                Preview
              </button>
            </div>
          </div>
        ))}
      </div>

      {isEditing && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h2 className="text-xl font-bold text-slate-900">
                {currentResponse ? 'Edit Response' : 'New Response'}
              </h2>
              <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-slate-600">
                <Plus className="w-6 h-6 rotate-45" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Response Name</label>
                <input 
                  name="name" 
                  defaultValue={currentResponse?.name}
                  required
                  placeholder="e.g., Welcome Message"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 outline-none" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Trigger</label>
                  <input 
                    name="trigger" 
                    defaultValue={currentResponse?.trigger}
                    required
                    placeholder="e.g., Incoming Call"
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Type</label>
                  <select 
                    name="type" 
                    defaultValue={currentResponse?.type || 'greeting'}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 outline-none"
                  >
                    <option value="greeting">Greeting</option>
                    <option value="workflow">Workflow</option>
                    <option value="condition">Condition</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Response Content</label>
                <textarea 
                  name="content" 
                  defaultValue={currentResponse?.content}
                  required
                  rows={4}
                  placeholder="What should the voice assistant say?"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 outline-none resize-none"
                ></textarea>
              </div>
              <div className="flex gap-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 px-4 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-3 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                  Save Response
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceResponses;
