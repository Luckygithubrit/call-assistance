import type { AgentConfig } from './types';
import { z } from 'zod';

export const AGENT_CONFIGS: AgentConfig[] = [
  {
    "id": "5ff3a6a4-d484-44e9-b4d7-f49793360f38",
    "name": "Voice Automation Assistant",
    "description": "An intelligent voice automation assistant for handling voice communications, utilizing NLP for caller intent, FAQ responses, and task execution.",
    "triggerEvents": [
      {
        "name": "incoming_call_initiated",
        "description": "When an incoming call is detected, the agent activates to greet the caller and begin the automated dialogue.",
        "type": "async"
      },
      {
        "name": "voice_intent_detected",
        "description": "When the caller speaks a specific keyword or phrase, the agent triggers a corresponding workflow or database update.",
        "type": "sync",
        "outputSchema": z.object({
          intent: z.string(),
          confidence: z.number(),
          action: z.string().optional()
        })
      },
      {
        "name": "call_completion_event",
        "description": "When a call ends, the agent automatically generates a transcript summary and sends a notification to the user.",
        "type": "async"
      }
    ],
    "config": {
      "appId": "008ecd67-5a3e-40e1-abb7-beeeb56f8d30",
      "accountId": "35d9d3a1-0386-418a-9ae8-c240418a6c7e",
      "widgetKey": "t74Eq8h8nqnCsUAzpUsY99fitoPuK6RZYvwgxewl"
    }
  }
];