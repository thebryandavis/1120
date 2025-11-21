import { v4 as uuidv4 } from 'uuid';
import { Story, StoryPage, Character, Plot, Location, PersonalizeStoryRequest } from '../types';
import { GeminiService } from './gemini.service';
import { ContentModerationService } from './content-moderation.service';
import { characters } from '../data/characters';
import { plots } from '../data/plots';
import { locations } from '../data/locations';

export class StoryService {
  private stories: Map<string, Story> = new Map();
  private geminiService: GeminiService;
  private moderationService: ContentModerationService;

  constructor(geminiApiKey: string) {
    this.geminiService = new GeminiService(geminiApiKey);
    this.moderationService = new ContentModerationService();
  }

  /**
   * Get all available characters
   */
  getCharacters(): Character[] {
    return characters;
  }

  /**
   * Get all available plots
   */
  getPlots(): Plot[] {
    return plots;
  }

  /**
   * Get all available locations
   */
  getLocations(): Location[] {
    return locations;
  }

  /**
   * Get a specific character by ID
   */
  getCharacterById(id: string): Character | undefined {
    return characters.find(c => c.id === id);
  }

  /**
   * Get a specific plot by ID
   */
  getPlotById(id: string): Plot | undefined {
    return plots.find(p => p.id === id);
  }

  /**
   * Get a specific location by ID
   */
  getLocationById(id: string): Location | undefined {
    return locations.find(l => l.id === id);
  }

  /**
   * Create a personalized story
   */
  async createPersonalizedStory(request: PersonalizeStoryRequest): Promise<Story> {
    // Fetch selected items
    const selectedCharacters = request.characterIds
      .map(id => this.getCharacterById(id))
      .filter(c => c !== undefined) as Character[];

    const selectedPlot = this.getPlotById(request.plotId);
    const selectedLocation = this.getLocationById(request.locationId);

    if (!selectedPlot || !selectedLocation || selectedCharacters.length === 0) {
      throw new Error('Invalid character, plot, or location selection');
    }

    // Generate story text using AI
    const storyPages = await this.geminiService.generateStoryText({
      plotDescription: selectedPlot.description,
      plotStructure: selectedPlot.structure,
      characters: selectedCharacters.map(c => c.name),
      location: selectedLocation.name,
      childName: request.childName,
      childAge: request.childAge,
      readingLevel: request.readingLevel,
      interests: request.interests,
      moralLesson: request.moralLesson
    });

    // Moderate each page
    const moderatedPages: StoryPage[] = [];

    for (let i = 0; i < storyPages.length; i++) {
      const pageText = storyPages[i];

      // Multi-layer moderation
      const quickFilter = await this.moderationService.moderateFullContent(
        pageText,
        request.readingLevel
      );

      const aiModeration = await this.geminiService.moderateContent(
        quickFilter.filteredContent || pageText
      );

      const finalText = aiModeration.filteredContent || quickFilter.filteredContent || pageText;

      // Generate image prompt for this page
      const imagePrompt = await this.geminiService.generateImageDescription(
        finalText,
        selectedCharacters.map(c => c.name),
        selectedLocation.name
      );

      moderatedPages.push({
        id: uuidv4(),
        pageNumber: i + 1,
        text: finalText,
        imagePrompt,
        characters: request.characterIds,
        location: request.locationId
      });

      // Log any concerns
      if (!quickFilter.isAppropriate || !aiModeration.isAppropriate) {
        console.warn(`Content moderation applied to page ${i + 1}:`, {
          quickFilterConcerns: quickFilter.concerns,
          aiModerationConcerns: aiModeration.concerns
        });
      }
    }

    // Check for hallucinations
    const fullStoryText = moderatedPages.map(p => p.text).join('\n\n');
    const hallucinationCheck = await this.geminiService.detectHallucinations(
      fullStoryText,
      {
        characters: selectedCharacters.map(c => c.name),
        location: selectedLocation.name,
        plot: selectedPlot.description
      }
    );

    if (hallucinationCheck.hasIssues) {
      console.warn('Potential hallucinations detected:', hallucinationCheck.issues);
    }

    // Create the story object
    const story: Story = {
      id: uuidv4(),
      title: selectedPlot.title,
      createdAt: new Date(),
      updatedAt: new Date(),
      childName: request.childName,
      childAge: request.childAge,
      selectedCharacters,
      selectedPlot,
      selectedLocation,
      pages: moderatedPages,
      isPublished: false,
      personalizationSettings: {
        readingLevel: request.readingLevel,
        interests: request.interests || [],
        moralLesson: request.moralLesson
      }
    };

    // Store the story
    this.stories.set(story.id, story);

    return story;
  }

  /**
   * Get a story by ID
   */
  getStory(id: string): Story | undefined {
    return this.stories.get(id);
  }

  /**
   * Get all stories
   */
  getAllStories(): Story[] {
    return Array.from(this.stories.values());
  }

  /**
   * Update story pages (for reordering)
   */
  updateStoryPages(storyId: string, pages: StoryPage[]): Story {
    const story = this.stories.get(storyId);
    if (!story) {
      throw new Error('Story not found');
    }

    // Update page numbers
    const updatedPages = pages.map((page, index) => ({
      ...page,
      pageNumber: index + 1
    }));

    const updatedStory: Story = {
      ...story,
      pages: updatedPages,
      updatedAt: new Date()
    };

    this.stories.set(storyId, updatedStory);
    return updatedStory;
  }

  /**
   * Update a single page's text
   */
  async updatePageText(storyId: string, pageId: string, newText: string): Promise<Story> {
    const story = this.stories.get(storyId);
    if (!story) {
      throw new Error('Story not found');
    }

    // Moderate the new text
    const moderation = await this.moderationService.moderateFullContent(
      newText,
      story.personalizationSettings.readingLevel
    );

    const aiModeration = await this.geminiService.moderateContent(
      moderation.filteredContent || newText
    );

    const finalText = aiModeration.filteredContent || moderation.filteredContent || newText;

    // Update the page
    const updatedPages = story.pages.map(page => {
      if (page.id === pageId) {
        return { ...page, text: finalText };
      }
      return page;
    });

    const updatedStory: Story = {
      ...story,
      pages: updatedPages,
      updatedAt: new Date()
    };

    this.stories.set(storyId, updatedStory);
    return updatedStory;
  }

  /**
   * Publish a story
   */
  publishStory(storyId: string): Story {
    const story = this.stories.get(storyId);
    if (!story) {
      throw new Error('Story not found');
    }

    const publishedStory: Story = {
      ...story,
      isPublished: true,
      updatedAt: new Date()
    };

    this.stories.set(storyId, publishedStory);
    return publishedStory;
  }

  /**
   * Delete a story
   */
  deleteStory(storyId: string): boolean {
    return this.stories.delete(storyId);
  }
}
