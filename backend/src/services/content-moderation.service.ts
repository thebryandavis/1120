import { ContentModerationResult } from '../types';

export class ContentModerationService {
  // Prohibited words/phrases for children's content
  private prohibitedPatterns = [
    /\b(kill|death|die|blood|weapon|gun|knife|sword|fight|attack)\b/gi,
    /\b(scary|terrifying|horror|nightmare|monster)\b/gi,
    /\b(hate|stupid|dumb|idiot)\b/gi,
    /\b(alcohol|drug|cigarette|smoke)\b/gi
  ];

  // Safe alternatives
  private safeAlternatives: { [key: string]: string } = {
    'scary': 'surprising',
    'monster': 'friendly creature',
    'fight': 'play',
    'attack': 'approach',
    'stupid': 'silly',
    'dumb': 'confused',
    'hate': 'dislike',
    'kill': 'stop',
    'death': 'sleep',
    'die': 'rest'
  };

  /**
   * Quick regex-based content filter (first line of defense)
   */
  filterContent(text: string): ContentModerationResult {
    const concerns: string[] = [];
    let filteredContent = text;
    let isAppropriate = true;

    // Check for prohibited patterns
    for (const pattern of this.prohibitedPatterns) {
      const matches = text.match(pattern);
      if (matches) {
        isAppropriate = false;
        matches.forEach(match => {
          concerns.push(`Found potentially inappropriate word: "${match}"`);

          // Try to replace with safe alternative
          const lowerMatch = match.toLowerCase();
          if (this.safeAlternatives[lowerMatch]) {
            filteredContent = filteredContent.replace(
              new RegExp(`\\b${match}\\b`, 'gi'),
              this.safeAlternatives[lowerMatch]
            );
          }
        });
      }
    }

    // Check for excessive punctuation (shouting, aggression)
    if (/[!?]{3,}/.test(text)) {
      concerns.push('Excessive punctuation detected');
      filteredContent = filteredContent.replace(/[!?]{3,}/g, '!');
    }

    // Check for all caps (shouting)
    const capsRatio = (text.match(/[A-Z]/g) || []).length / text.length;
    if (capsRatio > 0.5 && text.length > 20) {
      concerns.push('Excessive capital letters detected');
      filteredContent = filteredContent.toLowerCase()
        .replace(/^\w/, c => c.toUpperCase())
        .replace(/\.\s+\w/g, c => c.toUpperCase());
    }

    const suggestions: string[] = [];
    if (!isAppropriate) {
      suggestions.push('Consider using more positive and gentle language');
      suggestions.push('Focus on friendship, kindness, and learning themes');
    }

    return {
      isAppropriate,
      concerns,
      suggestions,
      filteredContent: isAppropriate ? text : filteredContent
    };
  }

  /**
   * Validate age-appropriateness of content structure
   */
  validateStructure(text: string, readingLevel: 'beginner' | 'intermediate' | 'advanced'): {
    isValid: boolean;
    issues: string[];
  } {
    const issues: string[] = [];
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);

    const avgWordCount = sentences.reduce((sum, s) => {
      return sum + s.trim().split(/\s+/).length;
    }, 0) / sentences.length;

    // Check sentence length based on reading level
    const maxWordsByLevel = {
      beginner: 10,
      intermediate: 15,
      advanced: 20
    };

    if (avgWordCount > maxWordsByLevel[readingLevel]) {
      issues.push(`Sentences are too long for ${readingLevel} level (avg: ${Math.round(avgWordCount)} words)`);
    }

    // Check for very long words that might be too complex
    const words = text.split(/\s+/);
    const longWords = words.filter(w => w.length > 12);
    if (longWords.length > words.length * 0.1) {
      issues.push('Contains many complex/long words');
    }

    return {
      isValid: issues.length === 0,
      issues
    };
  }

  /**
   * Comprehensive moderation check
   */
  async moderateFullContent(
    text: string,
    readingLevel: 'beginner' | 'intermediate' | 'advanced'
  ): Promise<ContentModerationResult> {
    // First pass: regex filter
    const filterResult = this.filterContent(text);

    // Second pass: structure validation
    const structureResult = this.validateStructure(filterResult.filteredContent || text, readingLevel);

    const allConcerns = [
      ...filterResult.concerns,
      ...structureResult.issues
    ];

    return {
      isAppropriate: filterResult.isAppropriate && structureResult.isValid,
      concerns: allConcerns,
      suggestions: filterResult.suggestions,
      filteredContent: filterResult.filteredContent
    };
  }
}
