import { useEffect, useState } from 'react';

export function useTypingEffect(words: string[], typingSpeed = 65, deletingSpeed = 38, pauseMs = 1800) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || words.length === 0) return;

    const currentWord = words[wordIndex % words.length];
    let timeoutId: number;

    if (!isDeleting && charIndex < currentWord.length) {
      timeoutId = window.setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, typingSpeed);
    } else if (!isDeleting && charIndex === currentWord.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, pauseMs);
    } else if (isDeleting && charIndex > 0) {
      timeoutId = window.setTimeout(() => {
        setCharIndex((prev) => prev - 1);
      }, deletingSpeed);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => window.clearTimeout(timeoutId);
  }, [words, wordIndex, charIndex, isDeleting, typingSpeed, deletingSpeed, pauseMs, prefersReducedMotion]);

  if (words.length === 0) {
    return { text: '', isReducedMotion: prefersReducedMotion };
  }

  if (prefersReducedMotion) {
    return { text: words[0], isReducedMotion: true };
  }

  const activeWord = words[wordIndex % words.length];
  return {
    text: activeWord.slice(0, charIndex),
    isReducedMotion: false,
  };
}
