'use client';

import { Mic } from 'lucide-react';
import styles from './TalkToSarahWidget.module.css';

export const TALK_TO_SARAH_EVENT = 'smg-talk-to-sarah';

export default function TalkToSarahTrigger({
  className = 'btn secondary',
  label = 'Talk to Sarah',
}: {
  className?: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      className={`${className} ${styles.trigger}`}
      onClick={() => window.dispatchEvent(new Event(TALK_TO_SARAH_EVENT))}
    >
      <Mic size={16} />
      {label}
    </button>
  );
}
