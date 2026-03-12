import { MOCK_CALLS, MOCK_ANALYTICS } from '../data/mockData';
import { emitter } from '@/agentSdk';

const AGENT_ID = '5ff3a6a4-d484-44e9-b4d7-f49793360f38';

export const callService = {
  async getCalls() {
    const saved = localStorage.getItem('voice_calls');
    if (saved) return JSON.parse(saved);
    // Initialize with mock data if empty
    localStorage.setItem('voice_calls', JSON.stringify(MOCK_CALLS));
    return MOCK_CALLS;
  },

  async getAnalytics() {
    return MOCK_ANALYTICS;
  },

  async scheduleCall(callData: any) {
    const calls = await this.getCalls();
    const newCall = {
      id: Math.random().toString(36).substr(2, 9),
      ...callData,
      status: 'scheduled',
      transcript: []
    };
    const updated = [newCall, ...calls];
    localStorage.setItem('voice_calls', JSON.stringify(updated));
    return newCall;
  },

  async initiateIncomingCall(phoneNumber: string) {
    // Trigger agent event
    await emitter.emit({
      agentId: AGENT_ID,
      event: 'incoming_call_initiated',
      payload: { phoneNumber },
      uid: crypto.randomUUID()
    });

    const calls = await this.getCalls();
    const newCall = {
      id: Math.random().toString(36).substr(2, 9),
      phoneNumber,
      status: 'active',
      startTime: new Date().toISOString(),
      duration: '0:00',
      outcome: '-',
      transcript: [
        { speaker: 'Assistant', text: 'Hello! You have reached our automated service. How may I help you today?' }
      ]
    };
    
    const updated = [newCall, ...calls];
    localStorage.setItem('voice_calls', JSON.stringify(updated));
    
    return newCall;
  },

  async addTranscriptLine(callId: string, speaker: string, text: string) {
    const calls = await this.getCalls();
    const updated = calls.map((c: any) => {
      if (c.id === callId) {
        return {
          ...c,
          transcript: [...c.transcript, { speaker, text }]
        };
      }
      return c;
    });
    localStorage.setItem('voice_calls', JSON.stringify(updated));

    if (speaker === 'User') {
      await this.detectIntent(callId, text);
    }
  },

  async detectIntent(callId: string, text: string) {
    const result = await emitter.emit({
      agentId: AGENT_ID,
      event: 'voice_intent_detected',
      payload: { callId, text },
      uid: crypto.randomUUID()
    });
    return result;
  },

  async completeCall(callId: string) {
    await emitter.emit({
      agentId: AGENT_ID,
      event: 'call_completion_event',
      payload: { callId },
      uid: crypto.randomUUID()
    });

    const calls = await this.getCalls();
    const updated = calls.map((c: any) => {
      if (c.id === callId) {
        return {
          ...c,
          status: 'completed',
          duration: '1m 30s', // Mock duration
          outcome: 'Resolved'
        };
      }
      return c;
    });
    localStorage.setItem('voice_calls', JSON.stringify(updated));
  }
};
