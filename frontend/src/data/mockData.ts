export const MOCK_CALLS = [
  {
    id: '1',
    phoneNumber: '+1 (555) 123-4567',
    status: 'completed',
    startTime: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    duration: '5m 23s',
    outcome: 'Resolved',
    transcript: [
      { speaker: 'Assistant', text: 'Hello, how can I help you today?' },
      { speaker: 'User', text: 'I need to check my order status.' },
      { speaker: 'Assistant', text: 'Sure, I can help with that. Can you provide your order ID?' },
      { speaker: 'User', text: 'It is ORDER-12345.' },
      { speaker: 'Assistant', text: 'Thank you. Your order is currently out for delivery.' },
    ]
  },
  {
    id: '2',
    phoneNumber: '+1 (555) 987-6543',
    status: 'completed',
    startTime: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    duration: '2m 10s',
    outcome: 'Transferred',
    transcript: [
      { speaker: 'Assistant', text: 'Welcome to Tech Support. How can I assist?' },
      { speaker: 'User', text: 'My internet is down.' },
      { speaker: 'Assistant', text: 'I see. Let me transfer you to a technician.' },
    ]
  },
  {
    id: '3',
    phoneNumber: '+1 (555) 246-8135',
    status: 'scheduled',
    startTime: new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString(),
    duration: '-',
    outcome: '-',
    transcript: []
  }
];

export const MOCK_RESPONSES = [
  {
    id: '1',
    name: 'Standard Greeting',
    trigger: 'Incoming Call',
    content: 'Hello! You have reached our automated service. How may I help you today?',
    type: 'greeting'
  },
  {
    id: '2',
    name: 'Order Status Flow',
    trigger: 'Intent: Order Status',
    content: 'Please provide your order number so I can check that for you.',
    type: 'workflow'
  },
  {
    id: '3',
    name: 'Out of Hours',
    trigger: 'Time: 6PM - 8AM',
    content: 'We are currently closed. Please call back during business hours.',
    type: 'condition'
  }
];

export const MOCK_ANALYTICS = {
  dailyCalls: [
    { name: 'Mon', calls: 120, success: 95 },
    { name: 'Tue', calls: 150, success: 110 },
    { name: 'Wed', calls: 200, success: 180 },
    { name: 'Thu', calls: 180, success: 160 },
    { name: 'Fri', calls: 250, success: 220 },
    { name: 'Sat', calls: 80, success: 70 },
    { name: 'Sun', calls: 40, success: 35 },
  ],
  outcomeStats: [
    { name: 'Resolved', value: 450 },
    { name: 'Transferred', value: 120 },
    { name: 'Dropped', value: 30 },
  ],
  totalVolume: 1245,
  avgDuration: '3m 45s',
  successRate: '88%'
};
