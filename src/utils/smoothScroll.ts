/**
 * Custom smooth scroll utility with enhanced easing and timing
 */

interface ScrollOptions {
  duration: number;
  easing: (t: number) => number;
  offset: number;
}

const defaultOptions: ScrollOptions = {
  duration: 800,
  easing: (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t), // quadratic easing
  offset: 0,
};

/** Cubic ease-in-out used for navigation link scrolling */
const cubicEasing = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;

/** Pixel offset for the fixed header (--header-height), defaulting to 80 */
const getHeaderOffset = (): number =>
  parseInt(
    getComputedStyle(document.documentElement).getPropertyValue(
      "--header-height",
    ),
  ) || 80;

/**
 * Animate window scrolling over `distance` pixels from `startPosition`.
 * Shared by smoothScrollTo and scrollToTop so both animate identically.
 */
const animateScroll = (
  startPosition: number,
  distance: number,
  duration: number,
  easing: (t: number) => number,
): void => {
  let startTime: number | null = null;

  const animation = (currentTime: number) => {
    startTime ??= currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);

    const easeProgress = easing(progress);
    window.scrollTo(0, startPosition + distance * easeProgress);

    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    }
  };

  requestAnimationFrame(animation);
};

/**
 * Smoothly scroll to a target element
 */
export const smoothScrollTo = (
  target: HTMLElement | string,
  options: Partial<ScrollOptions> = {},
): void => {
  const { duration, easing, offset } = { ...defaultOptions, ...options };

  const targetElement =
    typeof target === "string"
      ? (document.querySelector(target) as HTMLElement)
      : target;

  if (!targetElement) {
    console.warn("Smooth scroll target not found:", target);
    return;
  }

  const startPosition = window.pageYOffset;
  const targetPosition =
    targetElement.getBoundingClientRect().top + startPosition - offset;
  const distance = targetPosition - startPosition;

  animateScroll(startPosition, distance, duration, easing);
};

/**
 * Initialize smooth scrolling for navigation links
 */
export const initSmoothScrolling = (): void => {
  // Remove the native smooth scroll behavior
  document.documentElement.style.scrollBehavior = "auto";

  const handleNavLinkClick =
    (link: Element) =>
    (e: Event): void => {
      const href = link.getAttribute("href");

      if (!href || href === "#") {
        return;
      }

      e.preventDefault();

      // Add a small delay for a more polished feel
      setTimeout(() => {
        smoothScrollTo(href, {
          duration: 1000, // Slightly longer duration for smoother feel
          easing: cubicEasing,
          offset: getHeaderOffset(),
        });
      }, 50);
    };

  // Add click event listeners to all navigation links
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach((link) => {
    link.addEventListener("click", handleNavLinkClick(link));
  });
};

/**
 * Scroll to top with smooth animation
 */
export const scrollToTop = (options: Partial<ScrollOptions> = {}): void => {
  const { duration, easing } = { ...defaultOptions, ...options };

  const startPosition = window.pageYOffset;
  const distance = -startPosition;

  animateScroll(startPosition, distance, duration, easing);
};

// Export an empty object to make this a module
export {};
