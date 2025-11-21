import React, { useEffect } from 'react';
import { useStore } from './store/useStore';
import { CharacterSelector } from './components/CharacterSelector';
import { PlotSelector } from './components/PlotSelector';
import { LocationSelector } from './components/LocationSelector';
import { PersonalizationForm } from './components/PersonalizationForm';
import { Storyboard } from './components/Storyboard';
import { StoryReader } from './components/StoryReader';
import { BookOpen } from 'lucide-react';
import './App.css';

export const App: React.FC = () => {
  const { currentStep, loading, error, loadData } = useStore();

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading && currentStep === 'characters') {
    return (
      <div className="app-loading">
        <div className="loading-content">
          <BookOpen size={80} className="loading-icon" />
          <div className="spinner"></div>
          <p>Loading your storybook creator...</p>
        </div>
      </div>
    );
  }

  if (error && currentStep === 'characters') {
    return (
      <div className="app-error">
        <h2>Oops! Something went wrong</h2>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="app safe-area-padding">
      {error && (
        <div className="error-banner">
          <p>{error}</p>
        </div>
      )}

      <div className="app-content">
        {currentStep === 'characters' && <CharacterSelector />}
        {currentStep === 'plot' && <PlotSelector />}
        {currentStep === 'location' && <LocationSelector />}
        {currentStep === 'personalize' && <PersonalizationForm />}
        {currentStep === 'storyboard' && <Storyboard />}
        {currentStep === 'reader' && <StoryReader />}
      </div>

      {loading && currentStep !== 'characters' && (
        <div className="loading-overlay">
          <div className="loading-content">
            <div className="spinner"></div>
            <p>Creating your magical story...</p>
          </div>
        </div>
      )}
    </div>
  );
};
