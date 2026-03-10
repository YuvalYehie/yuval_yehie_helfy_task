import React, { useState, useEffect, useRef } from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onToggle, onDelete, onEdit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [tasks.length]);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % tasks.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev === 0 ? tasks.length - 1 : prev - 1));

  if (tasks.length === 0) return <div className="empty-state">No tasks found.</div>;

  return (
    <div className="carousel-container">
      {tasks.length > 1 && (
        <>
          <button className="carousel-btn carousel-btn-prev" onClick={prevSlide}>&#10094;</button>
          <button className="carousel-btn carousel-btn-next" onClick={nextSlide}>&#10095;</button>
        </>
      )}

      <div className="carousel-viewport">
        <div 
          className="carousel-track" 
          style={{ transform: `translateX(-${currentIndex * 100}%)`, transition: 'transform 0.5s ease-in-out' }}
        >
          {tasks.map((task) => (
            <div className="carousel-slide" key={task.id} style={{ minWidth: '100%' }}>
              <TaskItem task={task} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
            </div>
          ))}
        </div>
      </div>
      
      <div className="carousel-dots">
        <span className="page-indicator">{currentIndex + 1} / {tasks.length}</span>
      </div>
    </div>
  );
};

export default TaskList;