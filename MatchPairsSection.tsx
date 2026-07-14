import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, RefreshCw, Award } from "lucide-react";
import { Verb, spanishVerbs } from "./verbsData";
import { speakSpanish } from "./utils";

interface MatchPairsSectionProps {
  onAddScore: (points: number) => void;
  onAddMistake: (verb: string) => void;
}

interface MatchItem {
  id: number;
  text: string;
  verbRef: string;
  lang: "es" | "hy";
}

export default function MatchPairsSection({ onAddScore, onAddMistake }: MatchPairsSectionProps) {
  const [currentPairs, setCurrentPairs] = useState<Verb[]>([]);
  const [shuffledEs, setShuffledEs] = useState<MatchItem[]>([]);
  const [shuffledHy, setShuffledHy] = useState<MatchItem[]>([]);
  const [selectedEs, setSelectedEs] = useState<MatchItem | null>(null);
  const [selectedHy, setSelectedHy] = useState<MatchItem | null>(null);
  const [matchedRefs, setMatchedRefs] = useState<string[]>([]);
  const [wrongEsRef, setWrongEsRef] = useState<string | null>(null);
  const [wrongHyRef, setWrongHyRef] = useState<string | null>(null);
  const [pairsCompleted, setPairsCompleted] = useState(0);

  // Load a new set of 5 random pairs
  const loadNewSet = () => {
    const shuffledList = [...spanishVerbs].sort(() => 0.5 - Math.random());
    const selected = shuffledList.slice(0, 5);
    setCurrentPairs(selected);

    const esItems: MatchItem[] = selected.map((v) => ({
      id: v.id,
      text: v.verb,
      verbRef: v.verb,
      lang: "es" as "es" | "hy",
    })).sort(() => 0.5 - Math.random());

    const hyItems: MatchItem[] = selected.map((v) => ({
      id: v.id,
      text: v.translation,
      verbRef: v.verb,
      lang: "hy" as "es" | "hy",
    })).sort(() => 0.5 - Math.random());

    setShuffledEs(esItems);
    setShuffledHy(hyItems);
    setSelectedEs(null);
    setSelectedHy(null);
    setMatchedRefs([]);
    setWrongEsRef(null);
    setWrongHyRef(null);
  };

  useEffect(() => {
    loadNewSet();
  }, []);

  // Handle Match Logic
  useEffect(() => {
    if (selectedEs && selectedHy) {
      if (selectedEs.verbRef === selectedHy.verbRef) {
        // Correct match!
        const matchVerb = selectedEs.verbRef;
        speakSpanish(matchVerb);
        setMatchedRefs((prev) => [...prev, matchVerb]);
        onAddScore(10);
        setSelectedEs(null);
        setSelectedHy(null);

        // Check if all matched
        if (matchedRefs.length + 1 === currentPairs.length) {
          setPairsCompleted((prev) => prev + 1);
          setTimeout(() => {
            loadNewSet();
          }, 800);
        }
      } else {
        // Wrong match!
        setWrongEsRef(selectedEs.verbRef);
        setWrongHyRef(selectedHy.verbRef);
        onAddMistake(selectedEs.verbRef);

        setTimeout(() => {
          setSelectedEs(null);
          setSelectedHy(null);
          setWrongEsRef(null);
          setWrongHyRef(null);
        }, 800);
      }
    }
  }, [selectedEs, selectedHy]);

  const handleSelectEs = (item: MatchItem) => {
    if (matchedRefs.includes(item.verbRef) || wrongEsRef) return;
    setSelectedEs(item);
    speakSpanish(item.text);
  };

  const handleSelectHy = (item: MatchItem) => {
    if (matchedRefs.includes(item.verbRef) || wrongHyRef) return;
    setSelectedHy(item);
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white dark:bg-[#112240] border-4 border-transparent hover:border-accent-blue/15 rounded-[32px] p-6 shadow-[0_20px_40px_rgba(0,78,137,0.1)] transition-all duration-300">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-accent-blue bg-bg-primary dark:bg-zinc-800 px-3 py-1 rounded-full">
            Միացրու զույգերը
          </span>
          <h2 className="text-lg font-black text-text-dark dark:text-white mt-2">
            Գտիր իսպաներեն բայերի ճիշտ թարգմանությունները
          </h2>
        </div>
        <div className="flex items-center gap-2 font-black text-sm text-accent-green">
          <Award className="w-4 h-4 text-accent-green" />
          Ավարտված՝ {pairsCompleted}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 min-h-[300px]">
        {/* Left: Spanish Verbs */}
        <div className="flex flex-col gap-3">
          <span className="text-xs font-black uppercase text-accent-blue dark:text-blue-300 tracking-wider text-center mb-1">
            Իսպաներեն
          </span>
          <AnimatePresence>
            {shuffledEs.map((item) => {
              const isMatched = matchedRefs.includes(item.verbRef);
              const isSelected = selectedEs?.verbRef === item.verbRef;
              const isWrong = wrongEsRef === item.verbRef;

              if (isMatched) {
                return (
                  <motion.div
                    key={item.text}
                    initial={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="h-14 bg-accent-green/15 border border-accent-green/30 text-accent-green flex items-center justify-center font-black text-lg rounded-2xl"
                  >
                    ✓ Կատարված է
                  </motion.div>
                );
              }

              let cardStyle = "bg-[#E1E8ED] hover:bg-[#D1D9E0] text-text-dark border-transparent dark:bg-zinc-850 dark:hover:bg-zinc-800 dark:text-zinc-100";
              if (isSelected) {
                cardStyle = "bg-accent-blue text-white border-accent-blue shadow-md scale-[1.02]";
              }
              if (isWrong) {
                cardStyle = "bg-accent-orange text-white border-accent-orange animate-bounce";
              }

              return (
                <motion.button
                  key={item.text}
                  onClick={() => handleSelectEs(item)}
                  className={`h-14 w-full border font-black text-lg rounded-2xl flex items-center justify-center transition-all shadow-sm cursor-pointer ${cardStyle}`}
                  id={`match-es-${item.text}`}
                >
                  {item.text}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Right: Armenian Translations */}
        <div className="flex flex-col gap-3">
          <span className="text-xs font-black uppercase text-accent-orange dark:text-orange-400 tracking-wider text-center mb-1">
            Հայերեն
          </span>
          <AnimatePresence>
            {shuffledHy.map((item) => {
              const isMatched = matchedRefs.includes(item.verbRef);
              const isSelected = selectedHy?.verbRef === item.verbRef;
              const isWrong = wrongHyRef === item.verbRef;

              if (isMatched) {
                return (
                  <motion.div
                    key={item.text}
                    initial={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="h-14 bg-accent-green/15 border border-accent-green/30 text-accent-green flex items-center justify-center font-black text-lg rounded-2xl"
                  >
                    ✓ Կատարված է
                  </motion.div>
                );
              }

              let cardStyle = "bg-[#E1E8ED] hover:bg-[#D1D9E0] text-text-dark border-transparent dark:bg-zinc-850 dark:hover:bg-zinc-800 dark:text-zinc-100";
              if (isSelected) {
                cardStyle = "bg-accent-orange text-white border-accent-orange shadow-md scale-[1.02]";
              }
              if (isWrong) {
                cardStyle = "bg-accent-orange text-white border-accent-orange animate-bounce";
              }

              return (
                <motion.button
                  key={item.text}
                  onClick={() => handleSelectHy(item)}
                  className={`h-14 w-full border font-black text-base rounded-2xl flex items-center justify-center transition-all shadow-sm px-2 cursor-pointer ${cardStyle}`}
                  id={`match-hy-${item.text}`}
                >
                  {item.text}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Manual Refresh / Shuffle Button */}
      <div className="mt-6 flex justify-center border-t border-gray-200/40 dark:border-zinc-850 pt-5">
        <button
          onClick={loadNewSet}
          className="flex items-center gap-2 text-sm font-bold text-text-dark dark:text-zinc-400 hover:text-accent-blue dark:hover:text-[#5294e2] transition-all bg-bg-primary dark:bg-zinc-850 px-5 py-2.5 rounded-xl border border-gray-150 dark:border-zinc-800 cursor-pointer"
          id="reload-pairs-btn"
        >
          <RefreshCw className="w-4 h-4" />
          Փոխել բառերը
        </button>
      </div>
    </div>
  );
}
