import { useEffect, useState } from 'react';

/**
 * Smooth typewriter effect cycling through role titles.
 * Respects prefers-reduced-motion by returning the first role statically.
 */
export function useTypewriter(words, typingSpeed = 80, deletingSpeed = 45, pauseMs = 1700) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState(() => words[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setDisplayText(words[0]);
      return;
    }

    const currentWord = words[wordIndex % words.length];

    let delay = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && displayText === currentWord) {
      delay = pauseMs;
    } else if (isDeleting && displayText === '') {
      delay = 350;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayText === currentWord) {
        setIsDeleting(true);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      } else if (isDeleting) {
        setDisplayText(currentWord.slice(0, displayText.length - 1));
      } else {
        setDisplayText(currentWord.slice(0, displayText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [words, wordIndex, displayText, isDeleting, typingSpeed, deletingSpeed, pauseMs]);

  return displayText;
}
