/**
 * Check if the browser supports the Web Animation API
 */
export const hasSupport = (): boolean => {
  return 'animate' in document.createElement('div');
};

/**
 * Animate a box element using the Web Animation API
 * @param element HTML element to animate
 */
export const animateBox = (element: HTMLElement) => {
  element.animate(
    [
      { transform: 'translateX(0px)', background: 'red' },
      { transform: 'translateX(200px)', background: 'blue' },
      { transform: 'translateX(0px)', background: 'red' },
    ],
    {
      duration: 2000,
      iterations: Infinity,
      easing: 'ease-in-out',
    }
  );
};
