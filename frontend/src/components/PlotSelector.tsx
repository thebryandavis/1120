import React from 'react';
import { useStore } from '../store/useStore';
import { Plot } from '../types';
import { BookOpen, Compass, Users, GraduationCap, Sparkles, PawPrint, ChevronLeft } from 'lucide-react';
import './PlotSelector.css';

const PLOT_TYPE_ICONS: Record<Plot['type'], React.ReactNode> = {
  adventure: <Compass size={32} />,
  mystery: <BookOpen size={32} />,
  friendship: <Users size={32} />,
  learning: <GraduationCap size={32} />,
  fantasy: <Sparkles size={32} />,
  'animal-story': <PawPrint size={32} />
};

export const PlotSelector: React.FC = () => {
  const { plots, selectedPlot, setSelectedPlot, setCurrentStep } = useStore();

  const handleSelectPlot = (plot: Plot) => {
    setSelectedPlot(plot);
  };

  const handleNext = () => {
    if (selectedPlot) {
      setCurrentStep('location');
    }
  };

  const handleBack = () => {
    setCurrentStep('characters');
  };

  return (
    <div className="plot-selector">
      <div className="header">
        <h1>Choose Your Plot</h1>
        <p className="subtitle">What kind of story would you like to tell?</p>
      </div>

      <div className="plots-grid">
        {plots.map(plot => {
          const isSelected = selectedPlot?.id === plot.id;

          return (
            <div
              key={plot.id}
              className={`plot-card ${isSelected ? 'selected' : ''}`}
              onClick={() => handleSelectPlot(plot)}
            >
              <div className="plot-icon">
                {PLOT_TYPE_ICONS[plot.type]}
              </div>

              <h3>{plot.title}</h3>

              <p className="plot-type">{plot.type.replace('-', ' ')}</p>

              <p className="plot-description">{plot.description}</p>

              <div className="plot-structure">
                <div className="structure-item">
                  <strong>Beginning:</strong> {plot.structure.beginning}
                </div>
                <div className="structure-item">
                  <strong>Middle:</strong> {plot.structure.middle}
                </div>
                <div className="structure-item">
                  <strong>End:</strong> {plot.structure.end}
                </div>
              </div>

              <div className="plot-themes">
                {plot.themes.map(theme => (
                  <span key={theme} className="theme-badge">
                    {theme}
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
        <button className="btn btn-outline" onClick={handleBack}>
          <ChevronLeft size={24} /> Back
        </button>
        <button
          className="btn btn-primary btn-large"
          onClick={handleNext}
          disabled={!selectedPlot}
        >
          Next: Choose a Location
        </button>
      </div>
    </div>
  );
};
