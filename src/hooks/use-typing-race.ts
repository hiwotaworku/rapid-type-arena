import { useState, useEffect, useCallback, useRef } from 'react';

export interface TypingStats {
  wpm: number;
  accuracy: number;
  correctChars: number;
  errorChars: number;
  totalChars: number;
  elapsedTime: number;
}

export const useTypingRace = (targetText: string) => {
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [stats, setStats] = useState<TypingStats>({
    wpm: 0,
    accuracy: 100,
    correctChars: 0,
    errorChars: 0,
    totalChars: 0,
    elapsedTime: 0,
  });

  const timerRef = useRef<number | null>(null);

  const calculateStats = useCallback((input: string, timeElapsed: number) => {
    let correct = 0;
    let errors = 0;

    for (let i = 0; i < input.length; i++) {
      if (input[i] === targetText[i]) {
        correct++;
      } else {
        errors++;
      }
    }

    // WPM = (correct chars / 5) / (time in minutes)
    const timeInMinutes = Math.max(timeElapsed / 60, 0.01);
    const wpm = Math.round((correct / 5) / timeInMinutes);
    const accuracy = input.length > 0 ? Math.round((correct / input.length) * 100) : 100;

    return {
      wpm,
      accuracy,
      correctChars: correct,
      errorChars: errors,
      totalChars: input.length,
      elapsedTime: timeElapsed,
    };
  }, [targetText]);

  const handleInput = useCallback((value: string) => {
    if (isFinished) return;

    if (!startTime && value.length > 0) {
      setStartTime(Date.now());
    }

    setUserInput(value);

    if (value.length === targetText.length) {
      setEndTime(Date.now());
      setIsFinished(true);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  }, [isFinished, startTime, targetText.length]);

  useEffect(() => {
    if (startTime && !isFinished) {
      timerRef.current = window.setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000;
        setStats(calculateStats(userInput, elapsed));
      }, 100);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTime, isFinished, userInput, calculateStats]);

  const reset = useCallback((newText: string) => {
    setUserInput('');
    setStartTime(null);
    setEndTime(null);
    setIsFinished(false);
    setStats({
      wpm: 0,
      accuracy: 100,
      correctChars: 0,
      errorChars: 0,
      totalChars: 0,
      elapsedTime: 0,
    });
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  return {
    userInput,
    handleInput,
    isFinished,
    stats,
    reset,
    progress: (userInput.length / targetText.length) * 100,
  };
};