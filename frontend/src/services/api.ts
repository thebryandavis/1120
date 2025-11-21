import axios from 'axios';
import { Character, Plot, Location, Story, PersonalizeStoryRequest, StoryPage } from '../types';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const storyApi = {
  // Get all characters
  async getCharacters(): Promise<Character[]> {
    const response = await api.get('/stories/characters');
    return response.data.data;
  },

  // Get all plots
  async getPlots(): Promise<Plot[]> {
    const response = await api.get('/stories/plots');
    return response.data.data;
  },

  // Get all locations
  async getLocations(): Promise<Location[]> {
    const response = await api.get('/stories/locations');
    return response.data.data;
  },

  // Create a personalized story
  async createStory(request: PersonalizeStoryRequest): Promise<Story> {
    const response = await api.post('/stories/create', request);
    return response.data.data;
  },

  // Get all stories
  async getAllStories(): Promise<Story[]> {
    const response = await api.get('/stories');
    return response.data.data;
  },

  // Get a specific story
  async getStory(id: string): Promise<Story> {
    const response = await api.get(`/stories/${id}`);
    return response.data.data;
  },

  // Update story pages (reorder)
  async updateStoryPages(storyId: string, pages: StoryPage[]): Promise<Story> {
    const response = await api.put(`/stories/${storyId}/pages`, { pages });
    return response.data.data;
  },

  // Update a specific page's text
  async updatePageText(storyId: string, pageId: string, text: string): Promise<Story> {
    const response = await api.put(`/stories/${storyId}/pages/${pageId}`, { text });
    return response.data.data;
  },

  // Publish a story
  async publishStory(storyId: string): Promise<Story> {
    const response = await api.post(`/stories/${storyId}/publish`);
    return response.data.data;
  },

  // Delete a story
  async deleteStory(storyId: string): Promise<void> {
    await api.delete(`/stories/${storyId}`);
  }
};
