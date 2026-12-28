'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Mic, MicOff, PhoneOff, X } from 'lucide-react';
import { RetellWebClient } from 'retell-client-js-sdk';
import { BOOKING_URL } from '../../lib/seo';
import { TALK_TO_SARAH_EVENT } from './TalkToSarahTrigger';
import styles from './TalkToSarahWidget.module.css';

type WidgetState = 'idle' | 'connecting' | 'active' | 'ended' | 'error';

type WebCallResponse = {
  ok?: boolean;
  code?: string;
  message?: string;
  access_token?: string;
  call_id?: string;
  transport?: 'gateway' | 'livekit';
  ice_servers?: RTCIceServer[];
};

function formatDuration(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

function fallbackMessage(code?: string) {
  if (code === 'RATE_LIMITED') {
    return 'Too many voice sessions from this network. Please wait a few minutes, or book a quick call below.';
  }
  if (code === 'RETELL_NOT_CONFIGURED') {
    return 'The browser voice demo is not configured yet. Book a quick call below and we will walk you through Sarah.';
  }
  if (code === 'ORIGIN_FORBIDDEN') {
    return 'This voice demo can only be started from solomedia.group. Book a quick call below instead.';
  }
  return 'Sarah could not start a browser call just now. Book a quick call below and we will follow up.';
}

async function ensureMicrophone() {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error('NO_MIC');
  }
  const devices = await navigator.mediaDevices.enumerateDevices().catch(() => []);
  const hasMic = devices.some((device) => device.kind === 'audioinput');
  if (devices.length > 0 && !hasMic) {
    throw new Error('NO_MIC');
  }
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  stream.getTracks().forEach((track) => track.stop());
}

export default function TalkToSarahWidget() {
  const pathname = usePathname();
  const clientRef = useRef<RetellWebClient | null>(null);
  const timerRef = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<WidgetState>('idle');
  const [muted, setMuted] = useState(false);
  const [talking, setTalking] = useState(false);
  const [level, setLevel] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState('');

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const stopCall = useCallback(() => {
    clearTimer();
    try {
      clientRef.current?.stopCall();
    } catch {
      // Ignore SDK stop errors during navigation or unmount.
    }
    clientRef.current = null;
    setTalking(false);
    setLevel(0);
    setMuted(false);
  }, []);

  const resetToIdle = useCallback(() => {
    stopCall();
    setState('idle');
    setSeconds(0);
    setError('');
  }, [stopCall]);

  useEffect(() => {
    const openWidget = () => setOpen(true);
    window.addEventListener(TALK_TO_SARAH_EVENT, openWidget);
    return () => window.removeEventListener(TALK_TO_SARAH_EVENT, openWidget);
  }, []);

  useEffect(() => {
    resetToIdle();
    setOpen(false);
  }, [pathname, resetToIdle]);

  useEffect(() => () => stopCall(), [stopCall]);

  const startCall = async () => {
    setError('');
    setState('connecting');
    setSeconds(0);
    setMuted(false);

    try {
      await ensureMicrophone();
    } catch (err) {
      const denied = err instanceof DOMException && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError');
      setState('error');
      setError(
        denied
          ? 'Microphone access was denied. Allow the microphone to talk with Sarah in your browser, or book a quick call instead.'
          : 'No microphone is available in this browser. Book a quick call and we will walk you through Sarah.',
      );
      return;
    }

    try {
      const response = await fetch('/api/retell/web-call', {
        method: 'POST',
        headers: { Accept: 'application/json' },
      });
      const payload = (await response.json().catch(() => ({}))) as WebCallResponse;
      if (!response.ok || !payload.access_token) {
        setState('error');
        setError(fallbackMessage(payload.code));
        return;
      }

      const client = new RetellWebClient();
      clientRef.current = client;

      client.on('call_started', () => {
        setState('active');
        clearTimer();
        timerRef.current = window.setInterval(() => setSeconds((value) => value + 1), 1000);
      });
      client.on('call_ended', () => {
        stopCall();
        setState('ended');
      });
      client.on('agent_start_talking', () => setTalking(true));
      client.on('agent_stop_talking', () => setTalking(false));
      client.on('audio', (samples: Float32Array) => {
        let sum = 0;
        for (let i = 0; i < samples.length; i += 1) sum += samples[i] * samples[i];
        const rms = Math.sqrt(sum / Math.max(samples.length, 1));
        setLevel(Math.min(1, rms * 4));
        setTalking(rms > 0.04);
      });
      client.on('error', () => {
        stopCall();
        setState('error');
        setError('The browser call ended unexpectedly. Book a quick call and we will follow up.');
      });

      await client.startCall({
        accessToken: payload.access_token,
        callId: payload.call_id,
        transport: payload.transport || 'gateway',
        iceServers: payload.ice_servers,
      });
      await client.startAudioPlayback().catch(() => undefined);
    } catch {
      stopCall();
      setState('error');
      setError('Sarah could not start a browser call just now. Book a quick call and we will follow up.');
    }
  };

  const toggleMute = () => {
    const client = clientRef.current;
    if (!client || state !== 'active') return;
    if (muted) client.unmute();
    else client.mute();
    setMuted((value) => !value);
  };

  const endCall = () => {
    stopCall();
    setState('ended');
  };

  const bars = [0.35, 0.55, 0.8, 0.5, 0.7, 0.4, 0.62];

  return (
    <>
      {!open ? (
        <button
          type="button"
          className={styles.launcher}
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="talk-to-sarah-panel"
        >
          <span className={styles.launcherIcon} aria-hidden="true">
            <Mic size={16} />
          </span>
          Talk to Sarah
        </button>
      ) : null}

      {open ? (
        <section id="talk-to-sarah-panel" className={styles.panel} aria-live="polite">
          <div className={styles.head}>
            <div>
              <span className={styles.kicker}>BROWSER VOICE DEMO</span>
              <h2>Talk to Sarah</h2>
            </div>
            <button
              type="button"
              className={styles.close}
              aria-label="Close Talk to Sarah"
              onClick={() => {
                resetToIdle();
                setOpen(false);
              }}
            >
              <X size={16} />
            </button>
          </div>

          <p className={styles.status}>
            <span
              className={`${styles.pulse} ${state === 'active' ? styles.pulseLive : ''} ${talking ? styles.pulseTalk : ''}`}
            />
            {state === 'idle' && 'Start a live browser conversation with Sarah. No phone number is needed.'}
            {state === 'connecting' && 'Connecting to Sarah…'}
            {state === 'active' && (
              <>
                {talking ? 'Sarah is speaking' : muted ? 'Microphone muted' : 'Listening'}
                {' · '}
                <span className={styles.timer}>{formatDuration(seconds)}</span>
              </>
            )}
            {state === 'ended' && 'Call ended. You can start another conversation or book a quick call.'}
            {state === 'error' && error}
          </p>

          {state === 'active' ? (
            <div className={`${styles.meter} ${styles.meterLive}`} aria-hidden="true">
              {bars.map((weight, index) => (
                <span key={index} style={{ height: `${Math.max(6, Math.round((0.25 + level * weight) * 28))}px` }} />
              ))}
            </div>
          ) : null}

          <div className={styles.actions}>
            {state === 'idle' || state === 'ended' || state === 'error' ? (
              <button type="button" className={styles.primary} onClick={startCall}>
                {state === 'idle' ? 'Start call' : 'Try again'}
              </button>
            ) : null}
            {state === 'connecting' ? (
              <button type="button" className={styles.primary} disabled>
                Connecting…
              </button>
            ) : null}
            {state === 'active' ? (
              <>
                <button type="button" className={styles.secondary} onClick={toggleMute}>
                  {muted ? <MicOff size={15} /> : <Mic size={15} />} {muted ? 'Unmute' : 'Mute'}
                </button>
                <button type="button" className={styles.danger} onClick={endCall}>
                  <PhoneOff size={15} /> End call
                </button>
              </>
            ) : null}
          </div>

          <p className={styles.note}>
            Prefer a scheduled conversation?{' '}
            <a href={BOOKING_URL} target="_blank" rel="noreferrer">
              Book a quick call
            </a>
            .
          </p>
        </section>
      ) : null}
    </>
  );
}
