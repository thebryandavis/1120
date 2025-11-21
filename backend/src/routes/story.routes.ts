import { Router, Request, Response } from 'express';
import { StoryService } from '../services/story.service';
import { PersonalizeStoryRequest, StoryPage } from '../types';

export function createStoryRouter(storyService: StoryService): Router {
  const router = Router();

  /**
   * GET /api/stories/characters - Get all available characters
   */
  router.get('/characters', (req: Request, res: Response) => {
    try {
      const characters = storyService.getCharacters();
      res.json({ success: true, data: characters });
    } catch (error) {
      console.error('Error fetching characters:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch characters' });
    }
  });

  /**
   * GET /api/stories/plots - Get all available plots
   */
  router.get('/plots', (req: Request, res: Response) => {
    try {
      const plots = storyService.getPlots();
      res.json({ success: true, data: plots });
    } catch (error) {
      console.error('Error fetching plots:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch plots' });
    }
  });

  /**
   * GET /api/stories/locations - Get all available locations
   */
  router.get('/locations', (req: Request, res: Response) => {
    try {
      const locations = storyService.getLocations();
      res.json({ success: true, data: locations });
    } catch (error) {
      console.error('Error fetching locations:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch locations' });
    }
  });

  /**
   * POST /api/stories/create - Create a personalized story
   */
  router.post('/create', async (req: Request, res: Response) => {
    try {
      const request: PersonalizeStoryRequest = req.body;

      // Validate request
      if (!request.plotId || !request.characterIds || !request.locationId) {
        return res.status(400).json({
          success: false,
          error: 'Missing required fields: plotId, characterIds, locationId'
        });
      }

      if (request.characterIds.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'At least one character must be selected'
        });
      }

      // Create the story
      const story = await storyService.createPersonalizedStory(request);

      res.json({ success: true, data: story });
    } catch (error: any) {
      console.error('Error creating story:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to create story'
      });
    }
  });

  /**
   * GET /api/stories - Get all stories
   */
  router.get('/', (req: Request, res: Response) => {
    try {
      const stories = storyService.getAllStories();
      res.json({ success: true, data: stories });
    } catch (error) {
      console.error('Error fetching stories:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch stories' });
    }
  });

  /**
   * GET /api/stories/:id - Get a specific story
   */
  router.get('/:id', (req: Request, res: Response) => {
    try {
      const story = storyService.getStory(req.params.id);

      if (!story) {
        return res.status(404).json({
          success: false,
          error: 'Story not found'
        });
      }

      res.json({ success: true, data: story });
    } catch (error) {
      console.error('Error fetching story:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch story' });
    }
  });

  /**
   * PUT /api/stories/:id/pages - Update story pages (reorder)
   */
  router.put('/:id/pages', (req: Request, res: Response) => {
    try {
      const { pages }: { pages: StoryPage[] } = req.body;

      if (!pages || !Array.isArray(pages)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid pages data'
        });
      }

      const story = storyService.updateStoryPages(req.params.id, pages);
      res.json({ success: true, data: story });
    } catch (error: any) {
      console.error('Error updating pages:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to update pages'
      });
    }
  });

  /**
   * PUT /api/stories/:id/pages/:pageId - Update a specific page's text
   */
  router.put('/:id/pages/:pageId', async (req: Request, res: Response) => {
    try {
      const { text } = req.body;

      if (!text || typeof text !== 'string') {
        return res.status(400).json({
          success: false,
          error: 'Invalid text data'
        });
      }

      const story = await storyService.updatePageText(
        req.params.id,
        req.params.pageId,
        text
      );

      res.json({ success: true, data: story });
    } catch (error: any) {
      console.error('Error updating page text:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to update page text'
      });
    }
  });

  /**
   * POST /api/stories/:id/publish - Publish a story
   */
  router.post('/:id/publish', (req: Request, res: Response) => {
    try {
      const story = storyService.publishStory(req.params.id);
      res.json({ success: true, data: story });
    } catch (error: any) {
      console.error('Error publishing story:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to publish story'
      });
    }
  });

  /**
   * DELETE /api/stories/:id - Delete a story
   */
  router.delete('/:id', (req: Request, res: Response) => {
    try {
      const deleted = storyService.deleteStory(req.params.id);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          error: 'Story not found'
        });
      }

      res.json({ success: true, message: 'Story deleted successfully' });
    } catch (error) {
      console.error('Error deleting story:', error);
      res.status(500).json({ success: false, error: 'Failed to delete story' });
    }
  });

  return router;
}
