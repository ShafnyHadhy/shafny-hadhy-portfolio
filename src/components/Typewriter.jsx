import React, { useEffect, useState } from "react";

/**
 * Typewriter effect that cycles through an array of phrases.
 * - Respects prefers‑reduced‑motion: shows the first phrase static.
 * - Uses CSS for the blinking cursor and a simple JS timer for typing/erasing.
 * - Accessible: the whole phrase is rendered as a single <span> so screen readers
 *   read it once, not character‑by‑character.
 */
const Typewriter = ({ phrases, typingSpeed = 150, eraseSpeed = 80, pause = 2500 }) => {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [typing, setTyping] = useState(true);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // When reduced‑motion is requested we skip all animation and show the first phrase.
  if (reduced) {
    return <span className="typewriter-static">{phrases[0]}</span>;
  }

  useEffect(() => {
    let timeoutId;
    const current = phrases[index];
    if (typing) {
      // Add next character.
      if (display.length < current.length) {
        setDisplay(current.slice(0, display.length + 1));
        timeoutId = setTimeout(() => setTyping(true), typingSpeed);
      } else {
        // Pause before erasing.
        timeoutId = setTimeout(() => setTyping(false), pause);
      }
    } else {
      // Erase characters.
      if (display.length > 0) {
        setDisplay(current.slice(0, display.length - 1));
        timeoutId = setTimeout(() => setTyping(false), eraseSpeed);
      } else {
        // Move to next phrase.
        setIndex((i) => (i + 1) % phrases.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeoutId);
  }, [display, typing, index, phrases, typingSpeed, eraseSpeed, pause]);

  return (
    <span className="typewriter-text" aria-label={phrases[index]}>
      {display}
      <span className="typewriter-cursor" aria-hidden="true" />
    </span>
  );
};

export default Typewriter;
