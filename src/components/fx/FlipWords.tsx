import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function FlipWords({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((n) => (n + 1) % words.length), 2200);
    return () => window.clearInterval(id);
  }, [words.length]);

  return (
    <span className="relative inline-block min-h-[1.2em]">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ y: 8, opacity: 1 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -12, opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="inline-block text-white"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
