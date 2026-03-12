import React, { useEffect, useState } from 'react';
import { 
  PhoneCall, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  ArrowUpRight,
  MessageSquare,
  Zap,
  Play
} from 'lucide-react';
import { callService } from '../services/callService';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import Simulator from '@/components/Simulator';

const Dashboard = () => {
  const [calls, setCalls] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const callData = await callService.getCalls();
      const analyticData = await callService.getAnalytics();
      setCalls(callData.slice(0, 5));
      setAnalytics(analyticData);
    };
    fetchData();
  }, []);

  if (!analytics) return <div>Loading...</div>;

  const stats = [
    { label: 'Total Calls', value: analytics.totalVolume, icon: PhoneCall, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Avg Duration', value: analytics.avgDuration, icon: Clock, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Success Rate', value: analytics.successRate, icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Active Issues', value: '12', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-100' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-500 mt-2">Monitor your voice automation performance in real-time.</p>
        </div>
        <div className="flex items-center gap-3 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100">
          <Zap className="w-5 h-5 text-blue-600" />
          <div className="text-sm font-bold text-blue-900">System Live</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
            <div className="text-sm font-medium text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Simulator Section */}
          <Simulator />

          {/* Recent Calls List */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Recent Calls</h2>
              <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">View All</button>
            </div>
            <div className="divide-y divide-slate-100">
              {calls.map((call) => (
                <div key={call.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                      <PhoneCall className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">{call.phoneNumber}</div>
                      <div className="text-sm text-slate-500">{format(new Date(call.startTime), 'MMM d, h:mm a')}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-8 text-right">
                    <div>
                      <div className="text-sm font-medium text-slate-900">{call.duration}</div>
                      <div className="text-xs text-slate-500">Duration</div>
                    </div>
                    <div className="w-32">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
                        call.status === 'completed' ? "bg-green-100 text-green-700" : 
                        call.status === 'active' ? "bg-blue-600 text-white animate-pulse" :
                        "bg-slate-100 text-slate-700"
                      )}>
                        {call.status}
                      </span>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-300" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Quick Actions</h2>
            <div className="space-y-4">
              <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                <PhoneCall className="w-5 h-5" />
                Schedule New Call
              </button>
              <button className="w-full bg-slate-900 text-white py-3 px-4 rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                <MessageSquare className="w-5 h-5" />
                New Voice Response
              </button>
            </div>
          </div>

          {/* How it works info */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-blue-400" />
              How it works
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">1</div>
                <div>
                  <div className="font-bold text-sm mb-1">Define Responses</div>
                  <p className="text-slate-400 text-xs leading-relaxed">Create voice scripts and triggers in the Responses tab.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">2</div>
                <div>
                  <div className="font-bold text-sm mb-1">Set Schedule</div>
                  <p className="text-slate-400 text-xs leading-relaxed">Automate outbound calls by scheduling dates and target numbers.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">3</div>
                <div>
                  <div className="font-bold text-sm mb-1">Automation Runs</div>
                  <p className="text-slate-400 text-xs leading-relaxed">The AI Agent handles calls, detects intent, and executes workflows.</p>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-800">
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Integration Endpoint</div>
                <div className="bg-slate-800 p-2 rounded text-[10px] font-mono text-blue-300 break-all">
                  wss://api.voiceflow.ai/v1/stream
                </div>
              </div>
            </div>
          </div>

          {/* System Status */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="text-sm font-bold text-slate-900 mb-4">System Status</div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Voice Engine</span>
                <span className="text-green-500 font-bold flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Online
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Transcription API</span>
                <span className="text-green-500 font-bold flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Online
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Analytics Sync</span>
                <span className="text-slate-400 font-medium">Idle</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
