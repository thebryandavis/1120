import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { SortablePage } from './SortablePage';
import { Book, Eye, Save, Sparkles } from 'lucide-react';
import './Storyboard.css';

export const Storyboard: React.FC = () => {
  const { currentStory, updateStoryPages, publishStory, loading, setCurrentStep } = useStore();
  const [pages, setPages] = useState(currentStory?.pages || []);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setPages((items) => {
        const oldIndex = items.findIndex(item => item.id === active.id);
        const newIndex = items.findIndex(item => item.id === over.id);

        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const handleSaveOrder = async () => {
    await updateStoryPages(pages);
  };

  const handlePreview = () => {
    setCurrentStep('reader');
  };

  const handlePublish = async () => {
    if (window.confirm('Are you ready to publish your story? This will make it final!')) {
      await publishStory();
      setCurrentStep('reader');
    }
  };

  if (!currentStory) {
    return (
      <div className="storyboard-empty">
        <p>No story loaded</p>
      </div>
    );
  }

  const hasChanges = JSON.stringify(pages) !== JSON.stringify(currentStory.pages);

  return (
    <div className="storyboard">
      <div className="storyboard-header">
        <div>
          <h1>{currentStory.title}</h1>
          <p className="story-meta">
            {currentStory.childName && `For ${currentStory.childName} • `}
            {pages.length} pages
          </p>
        </div>

        <div className="header-actions">
          {hasChanges && (
            <button
              className="btn btn-accent"
              onClick={handleSaveOrder}
              disabled={loading}
            >
              <Save size={20} /> Save Changes
            </button>
          )}

          <button className="btn btn-secondary" onClick={handlePreview}>
            <Eye size={20} /> Preview Story
          </button>

          {!currentStory.isPublished && (
            <button
              className="btn btn-primary"
              onClick={handlePublish}
              disabled={loading}
            >
              <Sparkles size={20} /> Publish Story
            </button>
          )}
        </div>
      </div>

      <div className="storyboard-instructions">
        <Book size={24} />
        <p>Drag and drop pages to rearrange your story!</p>
      </div>

      <div className="pages-container scrollable">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={pages.map(p => p.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="pages-list">
              {pages.map((page) => (
                <SortablePage key={page.id} page={page} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>

      {currentStory.isPublished && (
        <div className="published-banner">
          <Sparkles size={24} />
          <span>This story has been published!</span>
        </div>
      )}
    </div>
  );
};
