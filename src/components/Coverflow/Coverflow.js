import React, { useState, useEffect, useRef, useCallback, useMemo, useLayoutEffect } from 'react';
import PropTypes from 'prop-types';
import './Coverflow.css';

// Utility functions from Carousel A
function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max));
}

function lerp(n, a, b, c, d) {
  return ((n - a) * (d - c) / (b - a)) + c;
}

function useMeasure(ref) {
  const [rect, setRect] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    function update() {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setRect({ width: r.width, height: r.height });
    }

    update();
    const ro = new ResizeObserver(update);
    if (ref.current) ro.observe(ref.current);
    window.addEventListener('resize', update);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [ref]);

  return rect;
}

function useRafTween(target, { duration = 350 } = {}) {

  const [value, setValue] = useState(target);
  const fromRef = useRef(target);
  const toRef = useRef(target);
  const rafRef = useRef(0);

  useEffect(() => {
    cancelAnimationFrame(rafRef.current);
    fromRef.current = value;
    toRef.current = target;
    const start = performance.now();

    const tick = (now) => {
      const t = clamp((now - start) / duration, 0, 1);
      const easeT = t * (2 - t); // Ease out
      const v = fromRef.current + (toRef.current - fromRef.current) * easeT;
      setValue(v);
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]); // eslint-disable-line react-hooks/exhaustive-deps


  return value;
}

function Coverflow({ 
  images, 
  componentTypes, 
  onComponentChange, 
  type = 'top' 
}) {
  const containerRef = useRef(null);
  const imageRefs = useRef([]);
  const animationRef = useRef(null);
  
  // Position state for infinite 360° rotation (from Carousel A)
  const [currentPosition, setCurrentPosition] = useState(0);
  const frame = useRafTween(currentPosition, { duration: 350 });
  const { width: containerWidth } = useMeasure(containerRef);

  // Real active index based on position
  const activeIndex = useMemo(() => {
    if (images.length === 0) return 0;
    return ((Math.round(frame) % images.length) + images.length) % images.length;
  }, [frame, images.length]);

  // Configuration from Carousel A with adjustments for your design
  const config = {
    density: 2.4,
    innerOffset: 65,
    innerScale: 0.85,
    innerAngle: -65,
    outerAngle: -20,
    outerScale: 0.35,
    width: 340,
    height: 250
  };

  // Adjust refs when images change
  useEffect(() => {
    imageRefs.current = imageRefs.current.slice(0, images.length);
    while (imageRefs.current.length < images.length) {
      imageRefs.current.push(React.createRef());
    }
  }, [images.length]);

  const [coverWidth, setCoverWidth] = useState(config.width);

  // Measure real cover width
  useLayoutEffect(() => {
    const el = imageRefs.current[activeIndex]?.current;
    if (el) {
      const { width: measuredWidth } = el.getBoundingClientRect();
      if (measuredWidth > 0) setCoverWidth(measuredWidth);
    }
  }, [activeIndex, containerWidth]);

  const visible = useMemo(() => {
    if (!containerWidth) return 3;
    return Math.max(3, Math.round((containerWidth * config.density) / coverWidth));
  }, [containerWidth, config.density, coverWidth]);

  // Navigation with 360° infinite rotation
  const navigate = useCallback((direction) => {
    // Clear auto rotation
    if (animationRef.current) {
      clearTimeout(animationRef.current);
      animationRef.current = null;
    }

    setCurrentPosition(prev => {
      if (direction === 'next') return prev + 1;
      if (direction === 'prev') return prev - 1;
      if (typeof direction === 'number') {
        // Direct navigation - find shortest path
        const currentReal = ((Math.round(prev) % images.length) + images.length) % images.length;
        const targetReal = direction;

        let diff = targetReal - currentReal;
        if (diff > images.length / 2) {
          diff -= images.length;
        } else if (diff < -images.length / 2) {
          diff += images.length;
        }

        return prev + diff;
      }
      return prev;
    });

    // Restart auto rotation
    if (images.length > 1) {
      animationRef.current = setTimeout(() => {
        setCurrentPosition(prev => prev + 1);
      }, 50000);
    }
  }, [images.length]);

  // Your original navigation methods adapted
  const handlePrev = useCallback(() => {
    navigate('prev');
  }, [navigate]);

  const handleNext = useCallback(() => {
    navigate('next');
  }, [navigate]);

  const handleImageClick = useCallback((index) => {
    navigate(index);
    if (componentTypes?.[index]) {
      onComponentChange(componentTypes[index]);
    }
  }, [componentTypes, onComponentChange, navigate]);

  // Auto rotation (your original logic maintained)
  useEffect(() => {
    if (images.length > 1) {
      animationRef.current = setTimeout(() => {
        handleNext();
      }, 50000);
    }
    
    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
    };
  }, [activeIndex, images.length, handleNext]);

  // Event handlers with smooth navigation
  const handleKeyDown = useCallback((event) => {
    if (event.key === 'ArrowLeft') handlePrev();
    if (event.key === 'ArrowRight') handleNext();
  }, [handlePrev, handleNext]);

  const handleWheel = useCallback((event) => {
    event.preventDefault();
    event.deltaY > 0 ? handleNext() : handlePrev();
  }, [handleNext, handlePrev]);

  // Layout calculations from Carousel A
  const layoutData = useMemo(() => {
    const baseCenter = (containerWidth * 0.5) - (config.width * 0.8);
    const space = (containerWidth - (config.outerScale * config.width)) * 0.7;
    return { baseCenter, space };
  }, [containerWidth, config.width, config.outerScale]);

  // Create extended items for infinite display
  const extendedItems = useMemo(() => {
    const itemsToShow = visible * 2 + 1;
    const extended = [];

    for (let i = -itemsToShow; i <= itemsToShow; i++) {
      const index = ((Math.floor(frame) + i) % images.length + images.length) % images.length;
      const position = i;
      extended.push({
        src: images[index],
        originalIndex: index,
        position: position,
        globalPosition: Math.floor(frame) + i
      });
    }

    return extended;
  }, [frame, images, visible]);

  // Setup event listeners
  useEffect(() => {
    const container = containerRef.current;
    if (!container || images.length === 0) return;
    
    container.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      container.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleWheel, handleKeyDown, images.length]);

  if (images.length === 0) {
    return <div className={`coverflow coverflow-${type}`}>No images available</div>;
  }

  return (
    <div 
      ref={containerRef}
      className={`coverflow coverflow-${type}`}
      style={{
        backgroundImage: `url('/imagenes/background-coverflow.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        height: `${config.height + 80}px`,
        overflow: 'hidden',
        userSelect: 'none',
        cursor: 'grab',
        perspective: '1200px'
      }}
      tabIndex={0}
    >
      <div className="coverflow-navigation">
        <button 
          className="coverflow-nav-button coverflow-prev"
          onClick={handlePrev}
          aria-label="Imagen anterior"
        >
          ←
        </button>
        
        <div className="coverflow-scene">
          <div 
            className="coverflow-container"
            style={{ 
              perspective: '1200px',
              position: 'relative',
              width: '100%',
              height: '100%'
            }}
          >
            {extendedItems.map((item) => {
              const position = item.position - (frame - Math.floor(frame));
              const isVisible = Math.abs(position) <= visible + 0.5;
              const isCenter = Math.abs(position) < 0.1;

              if (!isVisible) return null;

              const offset = clamp(position / visible, -1, 1);
              const sin = Math.sin(offset * Math.PI * 0.5);
              const cos = Math.cos(offset * Math.PI * 0.5);

          
              let left = Math.sign(sin) * lerp(Math.abs(sin), 0, 1, config.innerOffset * config.density, layoutData.space);
              let scale = lerp(Math.abs(cos), 1, 0, config.innerScale, config.outerScale);
              let angle = Math.sign(sin) * lerp(Math.abs(sin), 0, 1, config.innerAngle, config.outerAngle);
              let opacity = Math.max(0.3, 1 - Math.abs(offset) * 0.7);

              // Smooth center transition
              if (Math.abs(position) < 1) {
                const centerFactor = 1 - Math.abs(position);
                angle *= (1 - centerFactor);
                scale = lerp(centerFactor, 0, 1, scale, 1);
                left *= (1 - centerFactor);
                opacity = Math.max(opacity, 0.7 + centerFactor * 0.3);
              }

              const transform = `translateY(-50%) scale(${scale}) rotateY(${angle}deg)`;
              const zIndex = Math.round(1000 - Math.abs(position) * 10);

              const imageStyle = {
                position: 'absolute',
                top: '50%',
                transformStyle: 'preserve-3d',
                transformOrigin: '50% 50%',
                willChange: 'transform, left, opacity',
                boxShadow: `0 ${8 * scale}px ${30 * scale}px rgba(0,0,0,${0.15 * opacity})`,
                borderRadius: 8,
                overflow: 'hidden',
                cursor: 'pointer',
                background: '#fff',
                width: config.width,
                height: config.height,
                left: Math.abs(position) < 0.1 ? layoutData.baseCenter : layoutData.baseCenter + left,
                zIndex,
                transform,
                opacity,
                transition: isCenter ? 'none' : 'opacity 0.3s ease',
              };

              return (
                <div 
                  key={`coverflow-item-${item.originalIndex}-${item.globalPosition}`}
                  ref={item.originalIndex === activeIndex ? el => imageRefs.current[item.originalIndex] = { current: el } : null}
                  className={`coverflow-image-wrapper ${isCenter ? 'active' : ''}`}
                  style={imageStyle}
                  onClick={() => handleImageClick(item.originalIndex)}
                >
                  <div className="coverflow-image-link">
                    <img 
                      src={item.src} 
                      alt={`Imagen ${item.originalIndex + 1}`} 
                      className="coverflow-image"
                      draggable="false"
                      style={{
                        display: 'block',
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        userSelect: 'none',
                        pointerEvents: 'none'
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        <button 
          className="coverflow-nav-button coverflow-next"
          onClick={handleNext}
          aria-label="Siguiente imagen"
        >
          →
        </button>
      </div>
      
      <div className="coverflow-indicators">
        {images.map((_, index) => (
          <button
            key={`indicator-${index}`}
            className={`coverflow-indicator ${index === activeIndex ? 'active' : ''}`}
            onClick={() => handleImageClick(index)}
            aria-label={`Ir a imagen ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

Coverflow.propTypes = {
  images: PropTypes.arrayOf(PropTypes.string).isRequired,
  componentTypes: PropTypes.arrayOf(PropTypes.string).isRequired,
  onComponentChange: PropTypes.func.isRequired,
  type: PropTypes.oneOf(['top', 'bottom'])
};

export default Coverflow;