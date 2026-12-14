import { useCallback, useEffect, useState } from 'react';

export type PlaybackRate = 1 | 1.25 | 1.5 | 2;

export function useSpeechNarrator(paragraphs: string[]) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [rate, setRate] = useState<PlaybackRate>(1);

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  }, []);

  const speakParagraph = useCallback(
    (index: number, playbackRate: PlaybackRate) => {
      const text = paragraphs[index];
      if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setIsPlaying(false);
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = playbackRate;
      utterance.onend = () => {
        if (index + 1 < paragraphs.length) {
          setActiveIndex(index + 1);
          speakParagraph(index + 1, playbackRate);
        } else {
          setIsPlaying(false);
        }
      };
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    },
    [paragraphs],
  );

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      stop();
    } else {
      speakParagraph(activeIndex, rate);
    }
  }, [activeIndex, isPlaying, rate, speakParagraph, stop]);

  const skipStep = useCallback(
    (delta: number) => {
      const nextIndex = Math.min(Math.max(0, activeIndex + delta), Math.max(0, paragraphs.length - 1));
      setActiveIndex(nextIndex);
      if (isPlaying) {
        speakParagraph(nextIndex, rate);
      }
    },
    [activeIndex, isPlaying, paragraphs.length, rate, speakParagraph],
  );

  useEffect(() => {
    return () => stop();
  }, [stop]);

  return {
    isPlaying,
    activeIndex,
    rate,
    setRate,
    togglePlay,
    skipStep,
    stop,
  };
}

