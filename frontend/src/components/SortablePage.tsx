import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { StoryPage } from '../types';
import { GripVertical } from 'lucide-react';
import './SortablePage.css';

interface SortablePageProps {
  page: StoryPage;
}

export const SortablePage: React.FC<SortablePageProps> = ({ page }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: page.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`sortable-page ${isDragging ? 'dragging' : ''}`}
    >
      <div className="drag-handle" {...attributes} {...listeners}>
        <GripVertical size={32} />
      </div>

      <div className="page-content">
        <div className="page-number">Page {page.pageNumber}</div>

        <div className="page-text selectable">{page.text}</div>

        <div className="page-meta">
          <div className="meta-item">
            <strong>Image:</strong> {page.imagePrompt.substring(0, 100)}...
          </div>
        </div>
      </div>
    </div>
  );
};
