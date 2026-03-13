"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  type ReactNode,
} from "react";

type SoundName =
  | "click"
  | "success"
  | "error"
  | "level-up"
  | "badge-earn"
  | "streak"
  | "hint"
  | "submit"
  | "xp-gain"
  | "select"
  | "drop";

interface SoundContextType {
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  playSound: (name: SoundName) => void;
}

const SoundContext = createContext<SoundContextType>({
  soundEnabled: true,
  setSoundEnabled: () => {},
  playSound: () => {},
});

// Frequency-based synthesized sounds (no audio files needed)
const SOUND_CONFIGS: Record<SoundName, { frequencies: number[]; durations: number[]; type: OscillatorType }> = {
  click: { frequencies: [800], durations: [50], type: "sine" },
  success: { frequencies: [523, 659, 784], durations: [100, 100, 200], type: "sine" },
  error: { frequencies: [300, 200], durations: [100, 200], type: "square" },
  "level-up": { frequencies: [523, 659, 784, 1047], durations: [100, 100, 100, 300], type: "sine" },
  "badge-earn": { frequencies: [659, 784, 1047, 1319], durations: [80, 80, 80, 250], type: "sine" },
  streak: { frequencies: [440, 554, 659], durations: [80, 80, 150], type: "triangle" },
  hint: { frequencies: [440, 494], durations: [100, 150], type: "sine" },
  submit: { frequencies: [523, 784], durations: [80, 120], type: "sine" },
  "xp-gain": { frequencies: [880, 1109], durations: [60, 100], type: "sine" },
  select: { frequencies: [660, 880], durations: [40, 60], type: "sine" },
  drop: { frequencies: [440, 330, 550], durations: [40, 40, 80], type: "triangle" },
};

export function SoundProvider({ children }: { children: ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const getAudioContext = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContext();
    }
    return audioCtxRef.current;
  }, []);

  const playSound = useCallback(
    (name: SoundName) => {
      if (!soundEnabled) return;

      try {
        const ctx = getAudioContext();
        const config = SOUND_CONFIGS[name];
        let startTime = ctx.currentTime;

        config.frequencies.forEach((freq, i) => {
          const oscillator = ctx.createOscillator();
          const gainNode = ctx.createGain();

          oscillator.type = config.type;
          oscillator.frequency.setValueAtTime(freq, startTime);

          gainNode.gain.setValueAtTime(0.15, startTime);
          gainNode.gain.exponentialRampToValueAtTime(
            0.001,
            startTime + config.durations[i] / 1000
          );

          oscillator.connect(gainNode);
          gainNode.connect(ctx.destination);

          oscillator.start(startTime);
          oscillator.stop(startTime + config.durations[i] / 1000);

          startTime += config.durations[i] / 1000;
        });
      } catch {
        // Audio context not available
      }
    },
    [soundEnabled, getAudioContext]
  );

  return (
    <SoundContext.Provider value={{ soundEnabled, setSoundEnabled, playSound }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  return useContext(SoundContext);
}
