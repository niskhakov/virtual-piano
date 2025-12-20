import React, { useEffect, useRef, useState } from "react";
import { twJoin } from "tailwind-merge";
import * as Tone from "tone";

import styles from "./keyboard.module.css";

type KeyProps = {
  note: string;
  black?: boolean;
  getSynth: () => Tone.Sampler;
};
const Key = ({ note, black, getSynth }: KeyProps) => {
  const [active, setActive] = useState(false);
  const handleClick = async () => {
    const synth = getSynth();
    // Wait for samples to load if not ready
    await Tone.loaded();
    synth.triggerAttackRelease(note, "8n");
    setActive(true);
    setTimeout(() => setActive(false), 300);
  };

  return (
    <li
      onClick={handleClick}
      className={twJoin(
        styles.key,
        black ? styles.black : styles.white,
        active && styles.active,
      )}
    ></li>
  );
};

const Octave = ({
  num,
  getSynth,
}: {
  num: number;
  getSynth: () => Tone.Sampler;
}) => {
  return (
    <ul className={styles.pianoKeys}>
      <Key getSynth={getSynth} note={`C${num}`} />
      <Key getSynth={getSynth} note={`C#${num}`} black />
      <Key getSynth={getSynth} note={`D${num}`} />
      <Key getSynth={getSynth} note={`D#${num}`} black />
      <Key getSynth={getSynth} note={`E${num}`} />
      <Key getSynth={getSynth} note={`F${num}`} />
      <Key getSynth={getSynth} note={`F#${num}`} black />
      <Key getSynth={getSynth} note={`G${num}`} />
      <Key getSynth={getSynth} note={`G#${num}`} black />
      <Key getSynth={getSynth} note={`A${num}`} />
      <Key getSynth={getSynth} note={`A#${num}`} black />
      <Key getSynth={getSynth} note={`B${num}`} />
    </ul>
  );
};

const Keyboard = () => {
  const synthRef = useRef<Tone.Sampler | null>(null);

  const getSynth = () => {
    if (!synthRef.current) {
      synthRef.current = new Tone.Sampler({
        urls: {
          C4: "C4.mp3",
          "C#4": "Cs4.mp3",
          D4: "D4.mp3",
          "D#4": "Ds4.mp3",
          E4: "E4.mp3",
          F4: "F4.mp3",
          "F#4": "Fs4.mp3",
          G4: "G4.mp3",
          "G#4": "Gs4.mp3",
          A4: "A4.mp3",
          "A#4": "As4.mp3",
          B4: "B4.mp3",
        },
        baseUrl: "./sounds/",
      }).toDestination();
    }
    return synthRef.current;
  };

  useEffect(() => {
    return () => {
      synthRef.current?.dispose();
    };
  }, []);

  return (
    <div className="flex justify-center gap-0.5">
      <Octave num={4} getSynth={getSynth} />
    </div>
  );
};

export default Keyboard;
