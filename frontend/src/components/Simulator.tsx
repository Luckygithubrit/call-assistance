import React, { useState, useEffect, useRef } from 'react';
import { 
  Phone, 
  PhoneOff, 
  User, 
  Bot, 
  Send, 
  Circle,
  Play
} from 'lucide-react';
import { callService } from '@/services/callService';
import { cn } from '@/lib/utils';

const Simulator = () => {
  const [isActive, setIsActive] = useState(false);
  const [currentCall, setCurrentCall] = useState<any>(null);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentCall?.transcript]);

  const startCall = async () => {
    const phoneNumber = '+1 (555) ' + Math.floor(1000 + Math.random() * 9000);
    const call = await callService.initiateIncomingCall(phoneNumber);
    setCurrentCall(call);
    setIsActive(true);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !currentCall) return;

    const userText = inputText;
    setInputText('');
    
    // Add user message
    await callService.addTranscriptLine(currentCall.id, 'User', userText);
    updateLocalTranscript('User', userText);

    // Simulate Bot thinking
    setIsTyping(true);
    setTimeout(async () => {
      let botResponse = "I'm not sure how to help with that. Could you please rephrase?";
      
      if (userText.toLowerCase().includes('order')) {
        botResponse = "I can definitely help you with your order. What is your order number?";
      } else if (userText.toLowerCase().includes('hours')) {
        botResponse = "Our business hours are 9 AM to 6 PM, Monday through Friday.";
      } else if (userText.toLowerCase().includes('agent') || userText.toLowerCase().includes('person')) {
        botResponse = "Connecting you to a live representative now. Please stay on the line.";
        setTimeout(() => endCall(), 3000);
      }

      await callService.addTranscriptLine(currentCall.id, 'Assistant', botResponse);
      updateLocalTranscript('Assistant', botResponse);
      setIsTyping(false);
    }, 1500);
  };

  const updateLocalTranscript = (speaker: string, text: string) => {
    setCurrentCall((prev: any) => ({
      ...prev,
      transcript: [...prev.transcript, { speaker, text }]
    }));
  };

  const endCall = async () => {
    if (currentCall) {
      await callService.completeCall(currentCall.id);
    }
    setIsActive(false);
    setCurrentCall(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[600px]">
      <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-3 h-3 rounded-full animate-pulse",
            isActive ? "bg-green-500" : "bg-slate-300"
          )} />
          <h2 className="font-bold text-slate-900">Voice Automation Simulator</h2>
        </div>
        {!isActive ? (
          <button 
            onClick={startCall}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
          >
            <Play className="w-4 h-4 fill-current" />
            Simulate Incoming Call
          </button>
        ) : (
          <button 
            onClick={endCall}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-600 transition-colors"
          >
            <PhoneOff className="w-4 h-4" />
            End Call
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30" ref={scrollRef}>
        {!isActive ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-8">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4">
              <Phone className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-slate-900 mb-2">Ready to test?</h3>
            <p className="text-slate-500 text-sm max-w-xs">
              Click the button above to simulate an incoming call and see how your automated responses handle various intents.
            </p>
          </div>
        ) : (
          <>
            <div className="flex justify-center mb-6">
              <div className="bg-white px-4 py-1 rounded-full border border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                Call started with {currentCall.phoneNumber}
              </div>
            </div>
            {currentCall.transcript.map((msg: any, i: number) => (
              <div key={i} className={cn(
                "flex gap-3 max-w-[85%]",
                msg.speaker === 'Assistant' ? "mr-auto" : "ml-auto flex-row-reverse"
              )}>
                <div className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                  msg.speaker === 'Assistant' ? "bg-blue-100 text-blue-600" : "bg-slate-900 text-white"
                )}>
                  {msg.speaker === 'Assistant' ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                </div>
                <div>
                  <div className={cn(
                    "px-4 py-2 rounded-2xl text-sm",
                    msg.speaker === 'Assistant' 
                      ? "bg-white border border-slate-200 text-slate-800 rounded-tl-none" 
                      : "bg-blue-600 text-white rounded-tr-none"
                  )}>
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="bg-white border border-slate-200 px-4 py-2 rounded-2xl rounded-tl-none flex gap-1 items-center">
                  <Circle className="w-1 h-1 fill-slate-400 text-slate-400 animate-bounce" />
                  <Circle className="w-1 h-1 fill-slate-400 text-slate-400 animate-bounce [animation-delay:0.2s]" />
                  <Circle className="w-1 h-1 fill-slate-400 text-slate-400 animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <div className="p-4 border-t border-slate-100 bg-white">
        <form onSubmit={handleSend} className="flex gap-2">
          <input 
            type="text"
            disabled={!isActive}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={isActive ? "Type caller's response..." : "Start a call to begin simulating"}
            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all disabled:opacity-50"
          />
          <button 
            type="submit"
            disabled={!isActive || !inputText.trim()}
            className="bg-slate-900 text-white p-3 rounded-xl hover:bg-slate-800 transition-colors disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Simulator;
