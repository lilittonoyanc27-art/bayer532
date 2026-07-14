import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Volume2, ChevronLeft, ChevronRight, Shuffle, CheckCircle, Star } from "lucide-react";
import { Verb, spanishVerbs } from "./verbsData";
import { speakSpanish } from "./utils";

interface CardSectionProps {
  knownVerbs: string[];
  onToggleKnown: (verb: string) => void;
  onAddMistake: (verb: string) => void;
}

export default function CardSection({ knownVerbs, onToggleKnown, onAddMistake }: CardSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isRandom, setIsRandom] = useState(false);
  const [orderList, setOrderList] = useState<number[]>([]);

  // Initialize order list
  useEffect(() => {
    const indices = spanishVerbs.map((_, i) => i);
    if (isRandom) {
      // Shuffle
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
    }
    setOrderList(indices);
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [isRandom]);

  const activeIndex = orderList[currentIndex] !== undefined ? orderList[currentIndex] : currentIndex;
  const currentVerb: Verb = spanishVerbs[activeIndex] || spanishVerbs[0];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % spanishVerbs.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + spanishVerbs.length) % spanishVerbs.length);
    }, 150);
  };

  const isKnown = knownVerbs.includes(currentVerb.verb);

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-6 px-2">
        <div>
          <span className="text-sm font-bold text-accent-blue dark:text-blue-300 block">Իմ առաջընթացը</span>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-28 bg-[#E1E8ED] dark:bg-zinc-800 rounded-full h-3 overflow-hidden">
              <div
                className="bg-accent-green h-full rounded-full transition-all duration-300"
                style={{ width: `${(knownVerbs.length / spanishVerbs.length) * 100}%` }}
              ></div>
            </div>
            <span className="text-sm font-black text-accent-green">
              {knownVerbs.length}/{spanishVerbs.length}
            </span>
          </div>
        </div>

        <button
          onClick={() => setIsRandom(!isRandom)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black tracking-wide transition-all ${
            isRandom
              ? "bg-accent-orange text-white shadow-md shadow-accent-orange/20"
              : "bg-[#E1E8ED] hover:bg-[#D1D9E0] text-text-dark dark:bg-zinc-850 dark:hover:bg-zinc-800 dark:text-zinc-300"
          }`}
          id="shuffle-btn"
        >
          <Shuffle className="w-3.5 h-3.5" />
          Խառը կարգ
        </button>
      </div>

      {/* Card Wrapper with 3D Flip perspective */}
      <div className="w-full h-80 relative [perspective:1000px] mb-8 group cursor-pointer">
        <motion.div
          className={`w-full h-full relative [transform-style:preserve-3d] transition-transform duration-500`}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          onClick={() => setIsFlipped(!isFlipped)}
          id="verb-card"
        >
          {/* FRONT (Spanish Verb) */}
          <div className="absolute inset-0 w-full h-full bg-white dark:bg-[#112240] border-4 border-transparent hover:border-accent-blue/15 rounded-[32px] p-8 flex flex-col justify-between shadow-[0_20px_40px_rgba(0,78,137,0.1)] [backface-visibility:hidden] transition-all duration-300">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-blue dark:text-blue-300 bg-bg-primary dark:bg-zinc-800 px-3 py-1 rounded-full">
                Բայի քարտ • {currentIndex + 1} / {spanishVerbs.length}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleKnown(currentVerb.verb);
                }}
                className={`p-1.5 rounded-full transition-all ${
                  isKnown
                    ? "text-accent-green bg-accent-green/10"
                    : "text-gray-300 hover:text-accent-green"
                }`}
                title={isKnown ? "Գիտեմ այս բայը" : "Նշել որպես սովորած"}
                id="known-toggle-btn"
              >
                <CheckCircle className={`w-6 h-6 ${isKnown ? "fill-accent-green/20" : ""}`} />
              </button>
            </div>

            <div className="text-center my-auto">
              <h2 className="text-5xl md:text-6xl font-extrabold text-accent-blue dark:text-blue-300 tracking-tight mb-2">
                {currentVerb.verb}
              </h2>
              <p className="text-xs text-zinc-400 dark:text-zinc-500 font-mono mt-1">
                Կտտացրեք թարգմանությունը տեսնելու համար
              </p>
            </div>

            <div className="flex justify-center">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  speakSpanish(currentVerb.verb);
                }}
                className="flex items-center gap-2 text-sm font-bold text-accent-blue dark:text-blue-300 bg-bg-primary hover:bg-[#E1E8ED] dark:bg-zinc-800 dark:hover:bg-zinc-755 px-4 py-2 rounded-xl transition-all"
                id="speak-verb-btn"
              >
                <Volume2 className="w-4 h-4" />
                Արտասանություն
              </button>
            </div>
          </div>

          {/* BACK (Armenian Translation & Sentence) */}
          <div className="absolute inset-0 w-full h-full bg-white dark:bg-[#112240] border-4 border-transparent hover:border-accent-blue/15 rounded-[32px] p-8 flex flex-col justify-between shadow-[0_20px_40px_rgba(0,78,137,0.1)] [backface-visibility:hidden] [transform:rotateY(180deg)] transition-all duration-300">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-green bg-accent-green/10 px-3 py-1 rounded-full">
                Թարգմանություն
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleKnown(currentVerb.verb);
                }}
                className={`p-1.5 rounded-full transition-all ${
                  isKnown
                    ? "text-accent-green bg-accent-green/10"
                    : "text-gray-300 hover:text-accent-green"
                }`}
                id="known-toggle-back-btn"
              >
                <CheckCircle className={`w-6 h-6 ${isKnown ? "fill-accent-green/20" : ""}`} />
              </button>
            </div>

            <div className="text-center my-4">
              <span className="text-xs text-accent-blue dark:text-blue-300 font-bold uppercase block mb-1">
                {currentVerb.verb}
              </span>
              <h3 className="text-4xl font-black text-accent-orange dark:text-orange-400 mb-6">
                {currentVerb.translation}
              </h3>

              <div className="bg-bg-primary dark:bg-zinc-800/80 p-4 rounded-2xl border border-[#E1E8ED]/30 dark:border-zinc-700/30 text-left relative overflow-hidden shadow-sm">
                <p className="text-md font-bold text-text-dark dark:text-slate-200">
                  {currentVerb.sentence}
                </p>
                <p className="text-sm text-[#555] dark:text-slate-400 mt-1 italic">
                  {currentVerb.sentenceTr}
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    speakSpanish(currentVerb.sentence);
                  }}
                  className="absolute right-3 bottom-3 p-1.5 rounded-lg bg-white hover:bg-gray-100 dark:bg-zinc-900 text-accent-blue dark:text-blue-300 transition-all shadow-xs"
                  title="Լսել նախադասությունը"
                  id="speak-sentence-btn"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="text-center text-xs text-zinc-400 dark:text-zinc-500">
              Կտտացրեք՝ բային վերադառնալու համար
            </div>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center gap-6">
        <button
          onClick={handlePrev}
          className="p-3 bg-white dark:bg-[#112240] hover:bg-gray-50 dark:hover:bg-[#1d3056] border border-gray-200/50 dark:border-[#233554] rounded-2xl shadow-sm text-text-dark dark:text-zinc-300 transition-all hover:scale-105 active:scale-95"
          title="Նախորդ"
          id="prev-card-btn"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleKnown(currentVerb.verb);
          }}
          className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-sm shadow-sm transition-all hover:scale-105 active:scale-95 ${
            isKnown
              ? "bg-accent-green text-white hover:bg-[#05b88a] shadow-accent-green/10"
              : "bg-[#E1E8ED] hover:bg-[#D1D9E0] text-text-dark dark:bg-zinc-850 dark:hover:bg-zinc-800 dark:text-zinc-300"
          }`}
          id="know-verb-indicator-btn"
        >
          <CheckCircle className="w-4 h-4" />
          {isKnown ? "Սովորել եմ" : "Ես գիտեմ այս բայը"}
        </button>

        <button
          onClick={handleNext}
          className="p-3 bg-white dark:bg-[#112240] hover:bg-gray-50 dark:hover:bg-[#1d3056] border border-gray-200/50 dark:border-[#233554] rounded-2xl shadow-sm text-text-dark dark:text-zinc-300 transition-all hover:scale-105 active:scale-95"
          title="Հաջորդ"
          id="next-card-btn"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
