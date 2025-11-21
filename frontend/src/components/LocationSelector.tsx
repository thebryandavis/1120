import React from 'react';
import { useStore } from '../store/useStore';
import { Location } from '../types';
import { TreePine, Building2, Waves, Rocket, Castle, School, Home, Sparkles, ChevronLeft } from 'lucide-react';
import './LocationSelector.css';

const LOCATION_TYPE_ICONS: Record<Location['type'], React.ReactNode> = {
  forest: <TreePine size={32} />,
  city: <Building2 size={32} />,
  beach: <Waves size={32} />,
  space: <Rocket size={32} />,
  castle: <Castle size={32} />,
  school: <School size={32} />,
  home: <Home size={32} />,
  'magical-world': <Sparkles size={32} />
};

export const LocationSelector: React.FC = () => {
  const { locations, selectedLocation, setSelectedLocation, setCurrentStep } = useStore();

  const handleSelectLocation = (location: Location) => {
    setSelectedLocation(location);
  };

  const handleNext = () => {
    if (selectedLocation) {
      setCurrentStep('personalize');
    }
  };

  const handleBack = () => {
    setCurrentStep('plot');
  };

  return (
    <div className="location-selector">
      <div className="header">
        <h1>Choose Your Setting</h1>
        <p className="subtitle">Where will your story take place?</p>
      </div>

      <div className="locations-grid">
        {locations.map(location => {
          const isSelected = selectedLocation?.id === location.id;

          return (
            <div
              key={location.id}
              className={`location-card ${isSelected ? 'selected' : ''}`}
              onClick={() => handleSelectLocation(location)}
            >
              <div className="location-icon">
                {LOCATION_TYPE_ICONS[location.type]}
              </div>

              <h3>{location.name}</h3>

              <p className="location-type">{location.type.replace('-', ' ')}</p>

              <p className="location-description">{location.description}</p>

              <div className="location-mood">
                <span className="mood-label">Mood:</span>
                <span className="mood-value">{location.mood}</span>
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
        <button className="btn btn-outline" onClick={handleBack}>
          <ChevronLeft size={24} /> Back
        </button>
        <button
          className="btn btn-primary btn-large"
          onClick={handleNext}
          disabled={!selectedLocation}
        >
          Next: Personalize Story
        </button>
      </div>
    </div>
  );
};
