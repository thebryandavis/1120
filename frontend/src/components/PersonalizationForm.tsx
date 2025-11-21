import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { ChevronLeft, Sparkles } from 'lucide-react';
import './PersonalizationForm.css';

const INTEREST_OPTIONS = [
  'Animals', 'Space', 'Magic', 'Sports', 'Music', 'Art',
  'Science', 'Nature', 'Dinosaurs', 'Robots', 'Princesses', 'Superheroes'
];

const MORAL_LESSONS = [
  'Kindness and helping others',
  'Being brave and facing fears',
  'The importance of friendship',
  'Never giving up',
  'Being yourself',
  'Sharing and caring',
  'Learning from mistakes',
  'Respecting differences'
];

export const PersonalizationForm: React.FC = () => {
  const {
    childName,
    childAge,
    readingLevel,
    interests,
    moralLesson,
    setPersonalization,
    setCurrentStep,
    createStory,
    loading
  } = useStore();

  const [localName, setLocalName] = useState(childName);
  const [localAge, setLocalAge] = useState(childAge.toString());
  const [localLevel, setLocalLevel] = useState(readingLevel);
  const [localInterests, setLocalInterests] = useState<string[]>(interests);
  const [localLesson, setLocalLesson] = useState(moralLesson);

  const toggleInterest = (interest: string) => {
    if (localInterests.includes(interest)) {
      setLocalInterests(localInterests.filter(i => i !== interest));
    } else {
      if (localInterests.length < 3) {
        setLocalInterests([...localInterests, interest]);
      }
    }
  };

  const handleCreateStory = async () => {
    // Save personalization settings
    setPersonalization({
      childName: localName,
      childAge: parseInt(localAge) || 6,
      readingLevel: localLevel,
      interests: localInterests,
      moralLesson: localLesson
    });

    // Create the story
    await createStory();
  };

  const handleBack = () => {
    setCurrentStep('location');
  };

  return (
    <div className="personalization-form">
      <div className="header">
        <h1>Personalize Your Story</h1>
        <p className="subtitle">Make this story special and unique!</p>
      </div>

      <div className="form-container scrollable">
        <div className="form-section">
          <h3>Child's Name (Optional)</h3>
          <input
            type="text"
            value={localName}
            onChange={(e) => setLocalName(e.target.value)}
            placeholder="Enter child's name"
            className="text-input"
          />
          <p className="help-text">The story can be personalized with their name!</p>
        </div>

        <div className="form-section">
          <h3>Age</h3>
          <div className="age-selector">
            {[4, 5, 6, 7, 8, 9, 10].map(age => (
              <button
                key={age}
                className={`age-btn ${localAge === age.toString() ? 'active' : ''}`}
                onClick={() => setLocalAge(age.toString())}
              >
                {age}
              </button>
            ))}
          </div>
        </div>

        <div className="form-section">
          <h3>Reading Level</h3>
          <div className="reading-level-selector">
            <button
              className={`level-btn ${localLevel === 'beginner' ? 'active' : ''}`}
              onClick={() => setLocalLevel('beginner')}
            >
              <div className="level-title">Beginner</div>
              <div className="level-desc">Simple words & short sentences</div>
            </button>
            <button
              className={`level-btn ${localLevel === 'intermediate' ? 'active' : ''}`}
              onClick={() => setLocalLevel('intermediate')}
            >
              <div className="level-title">Intermediate</div>
              <div className="level-desc">Moderate vocabulary & sentences</div>
            </button>
            <button
              className={`level-btn ${localLevel === 'advanced' ? 'active' : ''}`}
              onClick={() => setLocalLevel('advanced')}
            >
              <div className="level-title">Advanced</div>
              <div className="level-desc">Rich vocabulary & varied sentences</div>
            </button>
          </div>
        </div>

        <div className="form-section">
          <h3>Interests (Choose up to 3)</h3>
          <div className="interests-grid">
            {INTEREST_OPTIONS.map(interest => {
              const isSelected = localInterests.includes(interest);
              const isDisabled = !isSelected && localInterests.length >= 3;

              return (
                <button
                  key={interest}
                  className={`interest-btn ${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}`}
                  onClick={() => !isDisabled && toggleInterest(interest)}
                  disabled={isDisabled}
                >
                  {interest}
                  {isSelected && <Sparkles size={16} />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="form-section">
          <h3>Moral Lesson (Optional)</h3>
          <select
            value={localLesson}
            onChange={(e) => setLocalLesson(e.target.value)}
            className="select-input"
          >
            <option value="">Choose a lesson...</option>
            {MORAL_LESSONS.map(lesson => (
              <option key={lesson} value={lesson}>
                {lesson}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="bottom-actions">
        <button className="btn btn-outline" onClick={handleBack} disabled={loading}>
          <ChevronLeft size={24} /> Back
        </button>
        <button
          className="btn btn-secondary btn-large"
          onClick={handleCreateStory}
          disabled={loading}
        >
          {loading ? (
            <>
              <div className="spinner-small"></div> Creating Your Story...
            </>
          ) : (
            <>
              <Sparkles size={24} /> Create My Story!
            </>
          )}
        </button>
      </div>
    </div>
  );
};
