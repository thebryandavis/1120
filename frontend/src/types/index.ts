// Shared types between frontend and backend

export interface Character {
  id: string;
  name: string;
  type: 'hero' | 'friend' | 'mentor' | 'pet' | 'magical-creature' | 'villain';
  description: string;
  traits: string[];
  imagePrompt?: string;
  imageUrl?: string;
}

export interface Plot {
  id: string;
  title: string;
  type: 'adventure' | 'mystery' | 'friendship' | 'learning' | 'fantasy' | 'animal-story';
  description: string;
  structure: {
    beginning: string;
    middle: string;
    end: string;
  };
  themes: string[];
}

export interface Location {
  id: string;
  name: string;
  type: 'forest' | 'city' | 'beach' | 'space' | 'castle' | 'school' | 'home' | 'magical-world';
  description: string;
  mood: string;
  imagePrompt?: string;
  imageUrl?: string;
}

export interface StoryPage {
  id: string;
  pageNumber: number;
  text: string;
  imagePrompt: string;
  imageUrl?: string;
  characters: string[];
  location?: string;
}

export interface Story {
  id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
  childName?: string;
  childAge?: number;
  selectedCharacters: Character[];
  selectedPlot: Plot;
  selectedLocation: Location;
  pages: StoryPage[];
  isPublished: boolean;
  personalizationSettings: {
    readingLevel: 'beginner' | 'intermediate' | 'advanced';
    interests: string[];
    moralLesson?: string;
  };
}

export interface PersonalizeStoryRequest {
  plotId: string;
  characterIds: string[];
  locationId: string;
  childName?: string;
  childAge?: number;
  readingLevel: 'beginner' | 'intermediate' | 'advanced';
  interests?: string[];
  moralLesson?: string;
}
