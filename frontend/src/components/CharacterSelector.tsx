import React from 'react';
import { useStore } from '../store/useStore';
import { Character } from '../types';
import { Sparkles, Heart, Brain, Star } from 'lucide-react';
import './CharacterSelector.css';

const CHARACTER_TYPE_ICONS: Record<Character['type'], React.ReactNode> = {
  hero: <Star size={32} />,
  friend: <Heart size={32} />,
  mentor: <Brain size={32} />,
  pet: <Heart size={32} />,
  'magical-creature': <Sparkles size={32} />,
  villain: <Star size={32} />
};

export const CharacterSelector: React.FC = () => {
  const { characters, selectedCharacters, setSelectedCharacters, setCurrentStep } = useStore();

  const toggleCharacter = (character: Character) => {
    const isSelected = selectedCharacters.some(c => c.id === character.id);

    if (isSelected) {
      setSelectedCharacters(selectedCharacters.filter(c => c.id !== character.id));
    } else {
      if (selectedCharacters.length < 3) {
        setSelectedCharacters([...selectedCharacters, character]);
      }
    }
  };

  const handleNext = () => {
    if (selectedCharacters.length > 0) {
      setCurrentStep('plot');
    }
  };

  return (
    <div className="character-selector">
      <div className="header">
        <h1>Choose Your Characters</h1>
        <p className="subtitle">
          Select up to 3 characters for your story ({selectedCharacters.length}/3)
        </p>
      </div>

      <div className="characters-grid">
        {characters.map(character => {
          const isSelected = selectedCharacters.some(c => c.id === character.id);
          const isDisabled = !isSelected && selectedCharacters.length >= 3;

          return (
            <div
              key={character.id}
              className={`character-card ${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}`}
              onClick={() => !isDisabled && toggleCharacter(character)}
            >
              <div className="character-icon">
                {CHARACTER_TYPE_ICONS[character.type]}
              </div>

              <h3>{character.name}</h3>

              <p className="character-type">{character.type.replace('-', ' ')}</p>

              <p className="character-description">{character.description}</p>

              <div className="character-traits">
                {character.traits.slice(0, 3).map(trait => (
                  <span key={trait} className="trait-badge">
                    {trait}
                  </span>
                ))}
              </div>

              {isSelected && (
                <div className="selected-badge">
                  <Sparkles size={20} /> Selected
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="bottom-actions">
        <button
          className="btn btn-primary btn-large"
          onClick={handleNext}
          disabled={selectedCharacters.length === 0}
        >
          Next: Choose a Plot
        </button>
      </div>
    </div>
  );
};
