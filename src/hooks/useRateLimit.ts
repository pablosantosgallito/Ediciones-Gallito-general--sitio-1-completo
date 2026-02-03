import { useState, useEffect } from 'react';

interface RateLimitConfig {
  key: string;
  maxAttempts: number;
  windowMs: number;
}

interface RateLimitState {
  isBlocked: boolean;
  remainingTime: number;
  canAttempt: () => boolean;
  recordAttempt: () => void;
  reset: () => void;
}

export function useRateLimit({
  key,
  maxAttempts,
  windowMs,
}: RateLimitConfig): RateLimitState {
  const [isBlocked, setIsBlocked] = useState(false);
  const [remainingTime, setRemainingTime] = useState(0);

  const storageKey = `rateLimit_${key}`;

  const getAttempts = (): { count: number; timestamp: number } => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (!stored) return { count: 0, timestamp: Date.now() };
      return JSON.parse(stored);
    } catch {
      return { count: 0, timestamp: Date.now() };
    }
  };

  const setAttempts = (count: number, timestamp: number) => {
    localStorage.setItem(storageKey, JSON.stringify({ count, timestamp }));
  };

  const checkBlockStatus = () => {
    const { count, timestamp } = getAttempts();
    const elapsed = Date.now() - timestamp;

    if (elapsed > windowMs) {
      setAttempts(0, Date.now());
      setIsBlocked(false);
      setRemainingTime(0);
      return false;
    }

    if (count >= maxAttempts) {
      const remaining = Math.ceil((windowMs - elapsed) / 1000);
      setIsBlocked(true);
      setRemainingTime(remaining);
      return true;
    }

    setIsBlocked(false);
    setRemainingTime(0);
    return false;
  };

  useEffect(() => {
    checkBlockStatus();

    const interval = setInterval(() => {
      checkBlockStatus();
    }, 1000);

    return () => clearInterval(interval);
  }, [key, maxAttempts, windowMs]);

  const canAttempt = (): boolean => {
    return !checkBlockStatus();
  };

  const recordAttempt = () => {
    const { count, timestamp } = getAttempts();
    const elapsed = Date.now() - timestamp;

    if (elapsed > windowMs) {
      setAttempts(1, Date.now());
    } else {
      setAttempts(count + 1, timestamp);
    }

    checkBlockStatus();
  };

  const reset = () => {
    setAttempts(0, Date.now());
    setIsBlocked(false);
    setRemainingTime(0);
  };

  return {
    isBlocked,
    remainingTime,
    canAttempt,
    recordAttempt,
    reset,
  };
}
