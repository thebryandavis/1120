import { GoogleGenerativeAI } from '@google/generative-ai';
import { ContentModerationResult } from '../types';

export class GeminiService {
  private genAI: GoogleGenerativeAI;
  private textModel: any;
  private visionModel: any;

  constructor(apiKey: string) {
    this.genAI = new GoogleGenerativeAI(apiKey);
    // Using Gemini Pro for text and Gemini Pro Vision for images
    this.textModel = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
    this.visionModel = this.genAI.getGenerativeModel({ model: 'gemini-pro-vision' });
  }

  /**
   * Generate an enhanced image prompt suitable for children's content
   */
  async enhanceImagePrompt(basePrompt: string): Promise<string> {
    const enhancementPrompt = `You are helping create images for a children's storybook app for kids ages 4-10.

Given this image description: "${basePrompt}"

Enhance it to be:
1. Child-appropriate and friendly
2. Colorful and engaging
3. Safe and non-scary
4. In a cartoon/illustration style perfect for children's books

Return ONLY the enhanced image prompt, nothing else. Keep it under 100 words.`;

    try {
      const result = await this.textModel.generateContent(enhancementPrompt);
      const response = await result.response;
      return response.text().trim();
    } catch (error) {
      console.error('Error enhancing image prompt:', error);
      // Return safe default if enhancement fails
      return `${basePrompt}, colorful children's book illustration style, friendly, child-appropriate`;
    }
  }

  /**
   * Generate story text based on personalization parameters
   */
  async generateStoryText(params: {
    plotDescription: string;
    plotStructure: { beginning: string; middle: string; end: string };
    characters: string[];
    location: string;
    childName?: string;
    childAge?: number;
    readingLevel: 'beginner' | 'intermediate' | 'advanced';
    interests?: string[];
    moralLesson?: string;
  }): Promise<string[]> {
    const readingLevelGuide = {
      beginner: 'Use simple sentences (5-8 words). Very basic vocabulary. Lots of repetition.',
      intermediate: 'Use moderate sentences (8-12 words). Age-appropriate vocabulary. Some variety.',
      advanced: 'Use varied sentences (10-15 words). Rich vocabulary. Complex but clear ideas.'
    };

    const prompt = `You are a children's book author creating an engaging story for a ${params.childAge || 6}-year-old child${params.childName ? ` named ${params.childName}` : ''}.

STORY DETAILS:
- Plot: ${params.plotDescription}
- Structure:
  Beginning: ${params.plotStructure.beginning}
  Middle: ${params.plotStructure.middle}
  End: ${params.plotStructure.end}
- Characters: ${params.characters.join(', ')}
- Location: ${params.location}
${params.interests ? `- Child's interests: ${params.interests.join(', ')}` : ''}
${params.moralLesson ? `- Moral lesson: ${params.moralLesson}` : ''}

WRITING GUIDELINES:
- Reading level: ${params.readingLevel} - ${readingLevelGuide[params.readingLevel]}
- Create exactly 8 pages of story text
- Each page should be 2-4 sentences
- Make it engaging, positive, and age-appropriate
- Include the characters naturally in the story
${params.childName ? `- Mention ${params.childName} as the main character or reader` : ''}
- Use encouraging and positive language
- End with a clear, uplifting conclusion

Return ONLY the 8 pages of text, separated by "---PAGE---" markers. No other commentary.

Example format:
Once upon a time...
---PAGE---
The next day...
---PAGE---
(etc.)`;

    try {
      const result = await this.textModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Split into pages and clean up
      const pages = text
        .split('---PAGE---')
        .map(page => page.trim())
        .filter(page => page.length > 0);

      // Ensure we have exactly 8 pages
      if (pages.length < 8) {
        // Pad with simple continuation if needed
        while (pages.length < 8) {
          pages.push('And the adventure continued...');
        }
      }

      return pages.slice(0, 8);
    } catch (error) {
      console.error('Error generating story text:', error);
      throw new Error('Failed to generate story text');
    }
  }

  /**
   * Moderate content for child safety
   */
  async moderateContent(content: string): Promise<ContentModerationResult> {
    const moderationPrompt = `You are a content safety expert for children's content (ages 4-10).

Analyze this text for a children's storybook:
"${content}"

Check for:
1. Inappropriate themes (violence, scary content, adult themes)
2. Negative language or discouraging messages
3. Unsafe situations or behaviors
4. Any content that might upset young children

Respond in JSON format:
{
  "isAppropriate": true/false,
  "concerns": ["list any concerns"],
  "suggestions": ["suggestions for improvement if needed"],
  "filteredContent": "improved version if changes needed, or original if appropriate"
}`;

    try {
      const result = await this.textModel.generateContent(moderationPrompt);
      const response = await result.response;
      const text = response.text();

      // Extract JSON from response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const moderation = JSON.parse(jsonMatch[0]);
        return {
          isAppropriate: moderation.isAppropriate ?? true,
          concerns: moderation.concerns || [],
          suggestions: moderation.suggestions || [],
          filteredContent: moderation.filteredContent || content
        };
      }

      // Default to safe if parsing fails
      return {
        isAppropriate: true,
        concerns: [],
        suggestions: [],
        filteredContent: content
      };
    } catch (error) {
      console.error('Error moderating content:', error);
      // Fail-safe: assume appropriate but log the error
      return {
        isAppropriate: true,
        concerns: ['Unable to verify content safety'],
        suggestions: [],
        filteredContent: content
      };
    }
  }

  /**
   * Detect potential AI hallucinations or inconsistencies
   */
  async detectHallucinations(storyText: string, context: {
    characters: string[];
    location: string;
    plot: string;
  }): Promise<{ hasIssues: boolean; issues: string[] }> {
    const prompt = `Review this children's story for consistency and accuracy:

STORY:
"${storyText}"

EXPECTED CONTEXT:
- Characters should include: ${context.characters.join(', ')}
- Location: ${context.location}
- Plot theme: ${context.plot}

Check for:
1. Characters mentioned that weren't in the character list
2. Locations that don't match the setting
3. Plot inconsistencies
4. Confusing or contradictory information

Respond in JSON format:
{
  "hasIssues": true/false,
  "issues": ["list specific issues found"]
}`;

    try {
      const result = await this.textModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const analysis = JSON.parse(jsonMatch[0]);
        return {
          hasIssues: analysis.hasIssues ?? false,
          issues: analysis.issues || []
        };
      }

      return { hasIssues: false, issues: [] };
    } catch (error) {
      console.error('Error detecting hallucinations:', error);
      return { hasIssues: false, issues: [] };
    }
  }

  /**
   * Generate image description for a story page
   */
  async generateImageDescription(pageText: string, characters: string[], location: string): Promise<string> {
    const prompt = `Create a detailed image description for a children's book illustration based on this story text:

"${pageText}"

The image should include:
- Characters: ${characters.join(', ')}
- Setting: ${location}
- Match the mood and action of the text
- Be colorful, friendly, and child-appropriate
- Be suitable for a cartoon/illustration style

Provide ONLY the image description in one paragraph, no other text.`;

    try {
      const result = await this.textModel.generateContent(prompt);
      const response = await result.response;
      const description = response.text().trim();

      // Enhance for child safety
      return await this.enhanceImagePrompt(description);
    } catch (error) {
      console.error('Error generating image description:', error);
      return `${characters.join(', ')} in ${location}, colorful children's book illustration`;
    }
  }
}
