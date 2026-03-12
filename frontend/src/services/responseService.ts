import { MOCK_RESPONSES } from '../data/mockData';

export const responseService = {
  async getResponses() {
    const saved = localStorage.getItem('voice_responses');
    if (saved) return JSON.parse(saved);
    return MOCK_RESPONSES;
  },

  async saveResponse(response: any) {
    const responses = await this.getResponses();
    let updated;
    if (response.id) {
      updated = responses.map((r: any) => r.id === response.id ? response : r);
    } else {
      updated = [...responses, { ...response, id: Math.random().toString(36).substr(2, 9) }];
    }
    localStorage.setItem('voice_responses', JSON.stringify(updated));
    return updated;
  },

  async deleteResponse(id: string) {
    const responses = await this.getResponses();
    const updated = responses.filter((r: any) => r.id !== id);
    localStorage.setItem('voice_responses', JSON.stringify(updated));
    return updated;
  }
};
