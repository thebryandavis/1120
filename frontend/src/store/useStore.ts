import { create } from 'zustand';
import { Character, Plot, Location, Story, PersonalizeStoryRequest } from '../types';
import { storyApi } from '../services/api';

interface StoryBuilderState {
  // Available options
  characters: Character[];
  plots: Plot[];
  locations: Location[];

  // User selections
  selectedCharacters: Character[];
  selectedPlot: Plot | null;
  selectedLocation: Location | null;

  // Personalization
  childName: string;
  childAge: number;
  readingLevel: 'beginner' | 'intermediate' | 'advanced';
  interests: string[];
  moralLesson: string;

  // Current story
  currentStory: Story | null;
  allStories: Story[];

  // UI state
  loading: boolean;
  error: string | null;
  currentStep: 'characters' | 'plot' | 'location' | 'personalize' | 'storyboard' | 'reader';

  // Actions
  loadData: () => Promise<void>;
  setSelectedCharacters: (characters: Character[]) => void;
  setSelectedPlot: (plot: Plot) => void;
  setSelectedLocation: (location: Location) => void;
  setPersonalization: (data: Partial<{
    childName: string;
    childAge: number;
    readingLevel: 'beginner' | 'intermediate' | 'advanced';
    interests: string[];
    moralLesson: string;
  }>) => void;
  setCurrentStep: (step: StoryBuilderState['currentStep']) => void;
  createStory: () => Promise<void>;
  loadAllStories: () => Promise<void>;
  loadStory: (id: string) => Promise<void>;
  updateStoryPages: (pages: Story['pages']) => Promise<void>;
  publishStory: () => Promise<void>;
  resetBuilder: () => void;
}

export const useStore = create<StoryBuilderState>((set, get) => ({
  // Initial state
  characters: [],
  plots: [],
  locations: [],
  selectedCharacters: [],
  selectedPlot: null,
  selectedLocation: null,
  childName: '',
  childAge: 6,
  readingLevel: 'beginner',
  interests: [],
  moralLesson: '',
  currentStory: null,
  allStories: [],
  loading: false,
  error: null,
  currentStep: 'characters',

  // Load initial data
  loadData: async () => {
    set({ loading: true, error: null });
    try {
      const [characters, plots, locations] = await Promise.all([
        storyApi.getCharacters(),
        storyApi.getPlots(),
        storyApi.getLocations()
      ]);
      set({ characters, plots, locations, loading: false });
    } catch (error: any) {
      set({ error: error.message || 'Failed to load data', loading: false });
    }
  },

  setSelectedCharacters: (characters) => {
    set({ selectedCharacters: characters });
  },

  setSelectedPlot: (plot) => {
    set({ selectedPlot: plot });
  },

  setSelectedLocation: (location) => {
    set({ selectedLocation: location });
  },

  setPersonalization: (data) => {
    set((state) => ({
      childName: data.childName ?? state.childName,
      childAge: data.childAge ?? state.childAge,
      readingLevel: data.readingLevel ?? state.readingLevel,
      interests: data.interests ?? state.interests,
      moralLesson: data.moralLesson ?? state.moralLesson
    }));
  },

  setCurrentStep: (step) => {
    set({ currentStep: step });
  },

  createStory: async () => {
    const state = get();

    if (!state.selectedPlot || !state.selectedLocation || state.selectedCharacters.length === 0) {
      set({ error: 'Please complete all selections' });
      return;
    }

    set({ loading: true, error: null });

    try {
      const request: PersonalizeStoryRequest = {
        plotId: state.selectedPlot.id,
        characterIds: state.selectedCharacters.map(c => c.id),
        locationId: state.selectedLocation.id,
        childName: state.childName || undefined,
        childAge: state.childAge,
        readingLevel: state.readingLevel,
        interests: state.interests.length > 0 ? state.interests : undefined,
        moralLesson: state.moralLesson || undefined
      };

      const story = await storyApi.createStory(request);
      set({ currentStory: story, loading: false, currentStep: 'storyboard' });
    } catch (error: any) {
      set({ error: error.message || 'Failed to create story', loading: false });
    }
  },

  loadAllStories: async () => {
    set({ loading: true, error: null });
    try {
      const stories = await storyApi.getAllStories();
      set({ allStories: stories, loading: false });
    } catch (error: any) {
      set({ error: error.message || 'Failed to load stories', loading: false });
    }
  },

  loadStory: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const story = await storyApi.getStory(id);
      set({ currentStory: story, loading: false, currentStep: 'storyboard' });
    } catch (error: any) {
      set({ error: error.message || 'Failed to load story', loading: false });
    }
  },

  updateStoryPages: async (pages) => {
    const state = get();
    if (!state.currentStory) return;

    set({ loading: true, error: null });
    try {
      const updatedStory = await storyApi.updateStoryPages(state.currentStory.id, pages);
      set({ currentStory: updatedStory, loading: false });
    } catch (error: any) {
      set({ error: error.message || 'Failed to update pages', loading: false });
    }
  },

  publishStory: async () => {
    const state = get();
    if (!state.currentStory) return;

    set({ loading: true, error: null });
    try {
      const publishedStory = await storyApi.publishStory(state.currentStory.id);
      set({ currentStory: publishedStory, loading: false });
    } catch (error: any) {
      set({ error: error.message || 'Failed to publish story', loading: false });
    }
  },

  resetBuilder: () => {
    set({
      selectedCharacters: [],
      selectedPlot: null,
      selectedLocation: null,
      childName: '',
      childAge: 6,
      readingLevel: 'beginner',
      interests: [],
      moralLesson: '',
      currentStory: null,
      currentStep: 'characters',
      error: null
    });
  }
}));
