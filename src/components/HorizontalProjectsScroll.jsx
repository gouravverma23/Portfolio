import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

const SPRING_CONFIG = {
  stiffness: 90,
  damping: 22,
  mass: 0.4,
  restDelta: 0.001,
};

const HorizontalProjectsScroll = ({ header, trailingCta, children }) => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [dimensions, setDimensions] = useState({
    scrollDistance: 0,
    viewportHeight: 0,
    containerHeight: undefined,
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateDimensions = () => {
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const trackScrollWidth = track.scrollWidth;
      const scrollDistance = Math.max(0, trackScrollWidth - viewportWidth);
      const containerHeight = Math.max(
        viewportHeight,
        scrollDistance + viewportHeight
      );

      setDimensions((prev) => {
        if (
          prev.scrollDistance === scrollDistance &&
          prev.viewportHeight === viewportHeight &&
          prev.containerHeight === containerHeight
        ) {
          return prev;
        }
        return { scrollDistance, viewportHeight, containerHeight };
      });
    };

    updateDimensions();

    const resizeObserver = new ResizeObserver(updateDimensions);
    resizeObserver.observe(track);

    // Re-measure after any card images finish loading
    const images = track.querySelectorAll('img');
    const cleanups = [];
    images.forEach((img) => {
      if (!img.complete) {
        img.addEventListener('load', updateDimensions, { once: true });
        cleanups.push(() => img.removeEventListener('load', updateDimensions));
      }
    });

    window.addEventListener('resize', updateDimensions);

    return () => {
      resizeObserver.disconnect();
      cleanups.forEach((fn) => fn());
      window.removeEventListener('resize', updateDimensions);
    };
  }, [children]);

  // Track from when the section pins at the top ('start start') all the way
  // until it completely exits the top of the viewport ('end start').
  // Continuing translateX during the unpin phase keeps the motion flowing
  // diagonally toward the top-left (left + up simultaneously) with zero pause.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const totalHorizontalTravel =
    dimensions.scrollDistance + dimensions.viewportHeight;

  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);
  const x = useTransform(smoothProgress, [0, 1], [0, -totalHorizontalTravel]);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative w-full z-10"
      style={{
        height: dimensions.containerHeight
          ? `${dimensions.containerHeight}px`
          : '100vh',
      }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
        <div className="w-full flex flex-col justify-center">
          {header}
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex flex-nowrap items-stretch w-max will-change-transform gap-6 md:gap-8 pl-[8vw] sm:pl-[20vw] md:pl-[35vw] pr-6 md:pr-[7.6923%]"
          >
            {children}
            {trailingCta}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HorizontalProjectsScroll;
