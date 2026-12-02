'use client';

import { useEffect, useState } from 'react';
import { JURISDICTIONS } from '../data/averexaData';

export interface DeskClockSnapshot {
  id: string;
  shortTime: string; // HH:MM
  fullTime: string; // HH:MM:SS
  status: 'Open' | 'Closing' | 'Standby';
}

function getSnapshotForTimeZone(
  timeZone: string,
  now: Date,
  startHour: number,
  endHour: number
): Omit<DeskClockSnapshot, 'id'> {
  const fullFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = fullFormatter.formatToParts(now);
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '00';
  const secondStr = parts.find((p) => p.type === 'second')?.value ?? '00';

  const normalizedHour = hourStr === '24' ? '00' : hourStr;
  const numericHour = parseInt(normalizedHour, 10);

  let status: 'Open' | 'Closing' | 'Standby' = 'Standby';
  if (numericHour >= startHour && numericHour < endHour - 1) {
    status = 'Open';
  } else if (numericHour >= endHour - 1 && numericHour < endHour + 1) {
    status = 'Closing';
  }

  return {
    shortTime: `${normalizedHour}:${minuteStr}`,
    fullTime: `${normalizedHour}:${minuteStr}:${secondStr}`,
    status,
  };
}

function computeAllClocks(): Record<string, DeskClockSnapshot> {
  const now = new Date();
  const map: Record<string, DeskClockSnapshot> = {};
  for (const j of JURISDICTIONS) {
    map[j.id] = {
      id: j.id,
      ...getSnapshotForTimeZone(j.timeZone, now, j.deskHoursStart, j.deskHoursEnd),
    };
  }
  return map;
}

export function useDeskClocks(): Record<string, DeskClockSnapshot> {
  // Start empty on initial SSR + hydration pass to prevent server/client clock mismatch
  const [clocks, setClocks] = useState<Record<string, DeskClockSnapshot>>({});

  useEffect(() => {
    setClocks(computeAllClocks());
    const interval = window.setInterval(() => {
      setClocks(computeAllClocks());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return clocks;
}
