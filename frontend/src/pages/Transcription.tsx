import React, { useEffect, useState } from 'react';
import { 
  Search, 
  MessageSquare, 
  PhoneCall, 
  User, 
  Download, 
  Share2,
  PlayCircle,
  AlertCircle
} from 'lucide-react';
import { callService } from '../services/callService';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const Transcription = () => {
  const [calls, setCalls] = useState<any[]>([]);
  const [selectedCall, setSelectedCall] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetch = async () => {
      const data = await callService.getCalls();
      // Sort by date desc
      const sorted = [...data].sort((a, b) => 
        new Date(b.startTime).getTime() - new Date(a.startTime).getTime()
      );
      setCalls(sorted);
      if (sorted.length > 0 && !selectedCall) setSelectedCall(sorted[0]);
    };
    fetch();
    
    // Refresh periodically if there's an active call
    const interval = setInterval(fetch, 5000);
    return () => clearInterval(interval);
  }, [selectedCall]);

  const filteredCalls = calls.filter(c => 
    c.phoneNumber.includes(searchQuery) || 
    c.status.includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Real-time Transcription</h1>
        <p className="text-slate-500 mt-2">Access automated logs and transcripts of every conversation.</p>
      </div>

      <div className="flex-1 flex gap-8 overflow-hidden">
        {/* Call List */}
        <div className="w-80 flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                placeholder="Search logs..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {filteredCalls.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-sm italic">
                No matching calls found
              </div>
            ) : (
              filteredCalls.map((call) => (
                <button
                  key={call.id}
                  onClick={() => setSelectedCall(call)}
                  className={cn(
                    "w-full p-4 text-left hover:bg-slate-50 transition-colors flex flex-col gap-1",
                    selectedCall?.id === call.id ? "bg-blue-50/50 border-l-4 border-blue-600" : ""
                  )}
                >
                  <div className="flex justify-between items-start">
                    <div className="font-bold text-slate-900">{call.phoneNumber}</div>
                    <span className={cn(
                      "text-[10px] px-1.5 py-0.5 rounded font-bold uppercase",
                      call.status === 'completed' ? "bg-green-100 text-green-700" : 
                      call.status === 'active' ? "bg-blue-600 text-white animate-pulse" :
                      "bg-slate-100 text-slate-500"
                    )}>
                      {call.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 flex justify-between">
                    <span>{format(new Date(call.startTime), 'MMM d, h:mm a')}</span>
                    <span>{call.duration}</span>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Transcript View */}
        <div className="flex-1 flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {selectedCall ? (
            <>
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <PhoneCall className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">{selectedCall.phoneNumber}</div>
                    <div className="text-xs text-slate-500">Call ID: {selectedCall.id}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors bg-white rounded-lg shadow-sm border border-slate-100">
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors bg-white rounded-lg shadow-sm border border-slate-100">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-6">
                {selectedCall.transcript.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400 text-sm">
                    <AlertCircle className="w-12 h-12 mb-4 opacity-10" />
                    <p>No transcription available yet</p>
                  </div>
                ) : (
                  selectedCall.transcript.map((msg: any, i: number) => (
                    <div key={i} className={cn(
                      "flex flex-col gap-2 max-w-[80%]",
                      msg.speaker === 'Assistant' ? "ml-auto items-end" : "items-start"
                    )}>
                      <div className="flex items-center gap-2 px-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {msg.speaker}
                        </span>
                        {msg.speaker === 'Assistant' ? (
                          <MessageSquare className="w-3 h-3 text-blue-600" />
                        ) : (
                          <User className="w-3 h-3 text-slate-600" />
                        )}
                      </div>
                      <div className={cn(
                        "px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm",
                        msg.speaker === 'Assistant' 
                          ? "bg-blue-600 text-white rounded-tr-none" 
                          : "bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200"
                      )}>
                        {msg.text}
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-800 transition-colors disabled:opacity-50" disabled={selectedCall.status === 'active'}>
                    <PlayCircle className="w-4 h-4" />
                    Play Audio
                  </button>
                  <div className="h-1 w-48 bg-slate-200 rounded-full overflow-hidden">
                    <div className={cn(
                      "h-full bg-blue-600",
                      selectedCall.status === 'active' ? "w-0" : "w-1/3"
                    )}></div>
                  </div>
                  <span className="text-xs font-medium text-slate-500">
                    {selectedCall.status === 'active' ? '0:00' : '0:45'} / {selectedCall.duration}
                  </span>
                </div>
                <div className="text-xs font-medium text-slate-500 italic">
                  Transcription generated by VoiceFlow AI
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
              <MessageSquare className="w-16 h-16 mb-4 opacity-20" />
              <p>Select a call to view its transcript</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Transcription;

