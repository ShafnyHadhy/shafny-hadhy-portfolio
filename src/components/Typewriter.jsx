import React, { useEffect, useState, useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function Typewriter({ phrases, typingSpeed = 150, eraseSpeed = 80, pause = 2500 }) {
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true);
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [typing, setTyping] = useState(true);
  const phrase = phrases[index] ?? "";

  useEffect(() => {
    if (reduced || !phrases.length) return;
    const full = typing && length >= phrase.length;
    const timer = setTimeout(() => {
      if (full) setTyping(false);
      else if (!typing && length === 0) {
        setIndex((i) => (i + 1) % phrases.length);
        setTyping(true);
      } else setLength(length + (typing ? 1 : -1));
    }, full ? pause : typing ? typingSpeed : eraseSpeed);
    return () => clearTimeout(timer);
  }, [reduced, length, typing, phrase, phrases.length, typingSpeed, eraseSpeed, pause]);

  if (reduced) return <span className="typewriter-static">{phrases[0]}</span>;
  return (
    <span className="typewriter-text" aria-label={phrase}>
      {phrase.slice(0, length)}
      <span className="typewriter-cursor" aria-hidden="true" />
    </span>
  );
}

export default Typewriter;
