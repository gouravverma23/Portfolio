import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

const SPRING_CONFIG = {
  stiffness: 90,
  damping: 22,
  mass: 0.4,
  restDelta: 0.001,
};

// Horizontal speed multiplier during vertical entry (bottom -> top) and exit (unpin -> offscreen)
// Keeping it below 1.0 creates a gentler, slower diagonal top-left glide than the 1:1 pinned phase.
const DIAGONAL_DRIFT_FACTOR = 0.5;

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

  // Track the full lifecycle from entering the bottom ('start end') to
  // completely exiting the top ('end start'):
  //   0 -> pinStart : gentle diagonal top-left entry while rising into view
  //   pinStart -> pinEnd : 1:1 pinned horizontal glide across cards & CTA
  //   pinEnd -> 1 : gentle diagonal top-left exit while scrolling out
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const { scrollDistance, viewportHeight } = dimensions;
  const totalScroll = viewportHeight + scrollDistance + viewportHeight;
  const pinStart = totalScroll > 0 ? viewportHeight / totalScroll : 0.33;
  const pinEnd =
    totalScroll > 0 ? (viewportHeight + scrollDistance) / totalScroll : 0.67;

  const entryOffset = Math.round(viewportHeight * DIAGONAL_DRIFT_FACTOR);
  const exitOffset = Math.round(viewportHeight * DIAGONAL_DRIFT_FACTOR);

  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);
  const x = useTransform(
    smoothProgress,
    [0, pinStart, pinEnd, 1],
    [entryOffset, 0, -scrollDistance, -(scrollDistance + exitOffset)]
  );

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
      <div className="sticky top-0 h-screen h-[100svh] w-full overflow-hidden flex items-center">
        <div className="w-full flex flex-col justify-center">
          {header}
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex flex-nowrap items-stretch w-max will-change-transform gap-5 sm:gap-6 md:gap-8 pl-[8vw] sm:pl-[16vw] md:pl-[35vw] pr-[8vw] md:pr-[7.6923%]"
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
