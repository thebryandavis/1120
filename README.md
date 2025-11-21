# 📚 Interactive Children's Storybook Creator

An AI-powered interactive application that helps children create personalized storybooks for iPad. Built with React, TypeScript, Node.js, and Google Gemini AI.

## ✨ Features

### Core Functionality
- **Interactive Story Building**: Guide children through creating stories by selecting characters, plots, and locations
- **AI-Powered Personalization**: Uses Google Gemini AI to generate age-appropriate, personalized story content
- **Content Safety**: Multi-layer content moderation system with guardrails against inappropriate content and AI hallucinations
- **Drag & Drop Storyboard**: Visual storyboard interface where kids can rearrange story pages
- **Page Reordering**: Intuitive drag-and-drop to reorganize story flow
- **Story Reader**: Beautiful reading mode optimized for iPad with page navigation
- **Publishing**: Finalize and publish completed stories

### Safety Features
1. **Content Moderation Service**:
   - Regex-based filtering for inappropriate words
   - Sentence structure validation based on reading level
   - Automatic safe word replacement

2. **AI Content Safety**:
   - Gemini AI-powered content moderation
   - Hallucination detection to ensure story consistency
   - Age-appropriate language verification

3. **Guardrails**:
   - Reading level enforcement (beginner/intermediate/advanced)
   - Character limit per selection
   - Age-appropriate themes only
   - No violent or scary content

## 🏗️ Architecture

### Frontend (React + TypeScript)
- **Framework**: React 18 with TypeScript
- **State Management**: Zustand
- **Drag & Drop**: @dnd-kit
- **Styling**: Custom CSS with iPad optimization
- **Build Tool**: Vite

### Backend (Node.js + Express)
- **Runtime**: Node.js 18+
- **Framework**: Express
- **AI Integration**: Google Gemini API
- **Type Safety**: TypeScript

## 📁 Project Structure

```
storybook-creator/
├── backend/
│   ├── src/
│   │   ├── data/
│   │   │   ├── characters.ts      # Pre-defined character options
│   │   │   ├── plots.ts           # Story plot templates
│   │   │   └── locations.ts       # Setting options
│   │   ├── services/
│   │   │   ├── gemini.service.ts          # Gemini AI integration
│   │   │   ├── content-moderation.service.ts  # Content safety
│   │   │   └── story.service.ts           # Story management
│   │   ├── routes/
│   │   │   └── story.routes.ts    # API endpoints
│   │   ├── types/
│   │   │   └── index.ts           # TypeScript types
│   │   └── index.ts               # Server entry point
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CharacterSelector.tsx     # Character selection UI
│   │   │   ├── PlotSelector.tsx          # Plot selection UI
│   │   │   ├── LocationSelector.tsx      # Location selection UI
│   │   │   ├── PersonalizationForm.tsx   # Story personalization
│   │   │   ├── Storyboard.tsx            # Drag-drop storyboard
│   │   │   ├── SortablePage.tsx          # Draggable page component
│   │   │   └── StoryReader.tsx           # Reading mode
│   │   ├── services/
│   │   │   └── api.ts             # Backend API client
│   │   ├── store/
│   │   │   └── useStore.ts        # Zustand state management
│   │   ├── styles/
│   │   │   └── global.css         # Global styles
│   │   ├── types/
│   │   │   └── index.ts           # TypeScript types
│   │   ├── App.tsx                # Main app component
│   │   └── main.tsx               # Entry point
│   ├── package.json
│   └── tsconfig.json
│
└── package.json                   # Root workspace config
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or yarn
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

1. **Clone the repository**:
```bash
git clone <repository-url>
cd storybook-creator
```

2. **Install dependencies**:
```bash
npm install
```

3. **Configure environment variables**:
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and add your Gemini API key:
```env
PORT=3001
GEMINI_API_KEY=your_api_key_here
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:5173
```

4. **Start the development servers**:

From the root directory:
```bash
npm run dev
```

This will start both the backend (port 3001) and frontend (port 5173) concurrently.

Alternatively, run them separately:

**Backend**:
```bash
cd backend
npm run dev
```

**Frontend**:
```bash
cd frontend
npm run dev
```

5. **Open in your browser**:
Navigate to `http://localhost:5173`

For iPad testing, find your local IP address and navigate to `http://<your-ip>:5173`

## 📱 iPad Optimization

The app is specifically optimized for iPad:
- Touch-friendly UI with large interactive elements (60px+ touch targets)
- Safe area insets for notch/home indicator
- No text selection (except in reading mode)
- Smooth scrolling with `-webkit-overflow-scrolling`
- Landscape-first design
- Prevents zooming and scrolling issues
- High-contrast, colorful child-friendly design

## 🎨 Available Story Elements

### Characters (10 total)
- **Heroes**: Sir Braveheart, Dr. Curious, Captain Stella
- **Friends**: Alex, Big Ben
- **Magical Creatures**: Sparkle the Dragon, Luna Lightbeam
- **Pets**: Buddy the Puppy, Giggles the Monkey
- **Mentors**: Professor Hoot

### Plots (8 total)
- Adventure: Lost Treasure Hunt, Space Adventure
- Mystery: Enchanted Forest Mystery
- Friendship: The New Friend, Surprise Festival
- Learning: First Day at Magic School, Brave in the Dark
- Animal Story: Great Pet Rescue

### Locations (10 total)
- Enchanted Forest
- Rainbow City
- Sunny Beach
- Star Station (space)
- Crystal Castle
- Sunshine School
- Cozy Cottage
- Cloud Kingdom
- Coral Cove (underwater)
- Autumn Village

## 🔒 Content Safety System

### Three Layers of Protection:

1. **Regex Filter** (Instant)
   - Blocks inappropriate words
   - Filters negative language
   - Replaces with safe alternatives

2. **AI Moderation** (Gemini-powered)
   - Context-aware content analysis
   - Age-appropriateness verification
   - Positive message reinforcement

3. **Hallucination Detection**
   - Ensures story consistency
   - Validates character presence
   - Checks location accuracy

## 🎯 User Flow

1. **Select Characters** → Choose up to 3 characters
2. **Choose Plot** → Select a story type and theme
3. **Pick Location** → Choose where the story takes place
4. **Personalize** → Add child's name, age, reading level, interests
5. **AI Generation** → Gemini creates personalized 8-page story
6. **Storyboard** → Drag and drop to reorder pages
7. **Preview & Read** → Read the completed story
8. **Publish** → Finalize the story

## 🛠️ API Endpoints

### Stories

```
GET    /api/stories/characters     # Get all characters
GET    /api/stories/plots          # Get all plots
GET    /api/stories/locations      # Get all locations
POST   /api/stories/create         # Create personalized story
GET    /api/stories                # Get all stories
GET    /api/stories/:id            # Get specific story
PUT    /api/stories/:id/pages      # Update page order
PUT    /api/stories/:id/pages/:pageId  # Update page text
POST   /api/stories/:id/publish    # Publish story
DELETE /api/stories/:id            # Delete story
```

### Health Check
```
GET    /health                     # Server health check
```

## 🧪 Story Generation Process

1. **Input Collection**: Gather character, plot, location, and personalization data
2. **AI Prompt Construction**: Build comprehensive prompt for Gemini
3. **Content Generation**: Generate 8 pages of story text
4. **Moderation Pass 1**: Quick regex-based filtering
5. **Moderation Pass 2**: AI-powered content safety check
6. **Hallucination Check**: Verify story consistency
7. **Image Prompt Generation**: Create child-friendly image descriptions
8. **Story Assembly**: Combine all elements into final story

## 🎨 Design System

### Colors
- **Primary**: `#FF6B6B` (Coral Red)
- **Secondary**: `#4ECDC4` (Turquoise)
- **Accent**: `#FFE66D` (Sunshine Yellow)
- **Success**: `#51CF66` (Green)
- **Warning**: `#FFA94D` (Orange)

### Typography
- **Headings**: System font stack with fallback to system UI fonts
- **Body**: 18px base size for readability
- **Story Text**: 28px Georgia serif for reading mode

### Spacing Scale
- XS: 4px
- SM: 8px
- MD: 16px
- LG: 24px
- XL: 32px
- 2XL: 48px

## 🚢 Building for Production

### Build both frontend and backend:
```bash
npm run build
```

### Start production server:
```bash
npm start
```

The frontend will be built to `frontend/dist` and the backend to `backend/dist`.

## 🔮 Future Enhancements

- [ ] Actual image generation with Gemini 3 Vision API
- [ ] Export story as PDF
- [ ] Audio narration for stories
- [ ] Multi-language support
- [ ] User authentication and saved stories
- [ ] Collaborative story building
- [ ] Custom character creation
- [ ] Story sharing features
- [ ] Offline mode support

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Google Gemini AI for content generation
- React and TypeScript communities
- @dnd-kit for drag and drop functionality
- All the children who will create amazing stories with this app!

## 💡 Tips for Best Results

1. **Start Simple**: For younger children (4-6), use beginner reading level
2. **Limit Interests**: Choose 1-3 specific interests for more focused stories
3. **Age Matters**: The AI adjusts vocabulary and complexity based on age
4. **Reorder Freely**: Experiment with different page orders in the storyboard
5. **Preview Often**: Use the preview feature to see how the story flows

## 🐛 Troubleshooting

### Backend won't start
- Check if `GEMINI_API_KEY` is set in `backend/.env`
- Verify Node.js version is 18+
- Check if port 3001 is available

### Frontend can't connect to backend
- Ensure backend is running on port 3001
- Check CORS settings in `backend/src/index.ts`
- Verify proxy settings in `frontend/vite.config.ts`

### Story generation fails
- Verify Gemini API key is valid
- Check API quota limits
- Review backend logs for detailed errors

## 📞 Support

For issues, questions, or contributions, please open an issue on GitHub.

---

**Made with ❤️ for children and their imagination**
