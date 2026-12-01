import { useEffect, useState } from 'react';

function formatLocalTime(date) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZoneName: 'short',
    }).format(date);
  } catch {
    return date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  }
}

/**
 * Returns a live formatted local time string updated every second.
 */
export function useLocalTime() {
  const [localTime, setLocalTime] = useState(() => formatLocalTime(new Date()));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLocalTime(formatLocalTime(new Date()));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return localTime;
}
