import { Plot } from '../types';

export const plots: Plot[] = [
  {
    id: 'plot-lost-treasure',
    title: 'The Lost Treasure Hunt',
    type: 'adventure',
    description: 'An exciting adventure to find hidden treasure',
    structure: {
      beginning: 'Our heroes discover an old map leading to hidden treasure',
      middle: 'They face challenges and puzzles while following the map',
      end: 'They find the treasure and learn that friendship is the greatest treasure of all'
    },
    themes: ['teamwork', 'perseverance', 'friendship']
  },
  {
    id: 'plot-mystery-forest',
    title: 'Mystery in the Enchanted Forest',
    type: 'mystery',
    description: 'Solve the mystery of strange happenings in the magical forest',
    structure: {
      beginning: 'Strange lights appear in the forest at night',
      middle: 'Our heroes search for clues and meet helpful forest creatures',
      end: 'They discover the lights come from a magical celebration and everyone is invited'
    },
    themes: ['curiosity', 'problem-solving', 'acceptance']
  },
  {
    id: 'plot-new-friend',
    title: 'The New Friend',
    type: 'friendship',
    description: 'Making a new friend who seems different',
    structure: {
      beginning: 'A new friend arrives who seems very different',
      middle: 'Our hero learns about their new friend and what makes them special',
      end: 'They discover that differences make friendships more interesting and fun'
    },
    themes: ['acceptance', 'diversity', 'kindness']
  },
  {
    id: 'plot-learning-magic',
    title: 'First Day at Magic School',
    type: 'learning',
    description: 'Learning to use magical powers for the first time',
    structure: {
      beginning: 'It\'s the first day at a school for learning magic',
      middle: 'Our hero practices spells and makes mistakes while learning',
      end: 'They learn that practice and patience help us master new skills'
    },
    themes: ['growth', 'persistence', 'learning']
  },
  {
    id: 'plot-space-adventure',
    title: 'Journey to the Rainbow Planet',
    type: 'fantasy',
    description: 'A magical journey through space to a colorful world',
    structure: {
      beginning: 'Our heroes receive a message from a distant rainbow planet',
      middle: 'They travel through space, meeting alien friends along the way',
      end: 'They arrive at the rainbow planet and help bring color back to a gray moon'
    },
    themes: ['exploration', 'helping others', 'wonder']
  },
  {
    id: 'plot-pet-lost',
    title: 'The Great Pet Rescue',
    type: 'animal-story',
    description: 'Finding a lost pet and bringing them home',
    structure: {
      beginning: 'A beloved pet goes missing in the neighborhood',
      middle: 'Friends work together, following clues to find the pet',
      end: 'The pet is found safe and sound, and everyone celebrates together'
    },
    themes: ['responsibility', 'teamwork', 'love']
  },
  {
    id: 'plot-festival-surprise',
    title: 'The Surprise Festival',
    type: 'friendship',
    description: 'Planning a surprise celebration for someone special',
    structure: {
      beginning: 'Our heroes want to create a special surprise for a friend',
      middle: 'They secretly plan a festival with everyone\'s help',
      end: 'The surprise is revealed and everyone enjoys the celebration together'
    },
    themes: ['kindness', 'generosity', 'joy']
  },
  {
    id: 'plot-overcome-fear',
    title: 'Brave in the Dark',
    type: 'learning',
    description: 'Learning to be brave and overcome fears',
    structure: {
      beginning: 'Our hero is afraid of the dark or something new',
      middle: 'With help from friends, they learn about their fear and practice being brave',
      end: 'They discover they are braver than they thought and can face their fears'
    },
    themes: ['courage', 'growth', 'support']
  }
];
