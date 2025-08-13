import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import './Coverflow.css'; 

function Coverflow({ 
  images, 
  componentTypes, 
  onComponentChange, 
  type = 'top' 
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);

  // Manual navigation methods
  const handlePrev = React.useCallback(() => {
    setActiveIndex((prevIndex) => 
      prevIndex > 0 ? prevIndex - 1 : images.length - 1
    );
  }, [images.length]);

  const handleNext = React.useCallback(() => {

    setActiveIndex((prevIndex) =>     
      prevIndex < images.length - 1 ? prevIndex + 1 : 0
    );
  }, [images.length]);

  // Handle image click to change component
  const handleImageClick = (index) => {
    setActiveIndex(index);
    // Añadir verificación de seguridad
    if (componentTypes && componentTypes[index]) {
      onComponentChange(componentTypes[index]);
    } else {
      console.error('Component type not found for index:', index);
    }
  };

  // Handle wheel scroll to navigate images
  const handleWheel = React.useCallback((event) => {
    if (event.deltaY > 0) {

      handleNext();
    } else {
      handlePrev();
    }
  }, [handleNext, handlePrev]);

  // Attach and detach wheel event listener
  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel);
    }
    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel);
      }
    };
  }, [handleWheel]);

  return (
    <div 
      ref={containerRef}
      className={`coverflow coverflow-${type}`}
      style={{
        backgroundImage: `url('/imagenes/background-coverflow.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        position: 'relative'
      }}
    >
      <div className="coverflow-navigation">
        <button 
          className="coverflow-nav-button coverflow-prev"
          onClick={handlePrev}
        >
          ←
        </button>
        
        <div className="coverflow-images-container">
          {images.map((image, index) => {
            const isActive = index === activeIndex;
            const isPrevious = index === (activeIndex > 0 ? activeIndex - 1 : images.length - 1);
            const isNext = index === (activeIndex < images.length - 1 ? activeIndex + 1 : 0);

            return (
              <div 
                key={index}
                className={`coverflow-image-wrapper 
                  ${isActive ? 'active' : ''}
                  ${isPrevious ? 'previous' : ''}
                  ${isNext ? 'next' : ''}`}
                onClick={() => handleImageClick(index)}
              >
                <div className="coverflow-image-link">
                  <img 
                    src={image} 
                    alt={`Coverflow image ${index + 1}`} 
                    className="coverflow-image"
                  />
                </div>
              </div>
            );
          })}
        </div>
        
        <button 
          className="coverflow-nav-button coverflow-next"
          onClick={handleNext}
        >
          →
        </button>
      </div>
    </div>
  );
}

// PropTypes for type checking
Coverflow.propTypes = {
  images: PropTypes.arrayOf(PropTypes.string).isRequired,
  componentTypes: PropTypes.arrayOf(PropTypes.string).isRequired,
  onComponentChange: PropTypes.func.isRequired,
  type: PropTypes.oneOf(['top', 'bottom'])
};

export default Coverflow;