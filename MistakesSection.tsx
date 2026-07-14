import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Volume2, Trash2, CheckCircle, Smile, RefreshCw, AlertTriangle, Play } from "lucide-react";
import { Verb, spanishVerbs } from "./verbsData";
import { speakSpanish } from "./utils";

interface MistakesSectionProps {
  mistakes: string[];
  onRemoveMistake: (verb: string) => void;
  onClearAllMistakes: () => void;
  onAddScore: (points: number) => void;
}

export default function MistakesSection({
  mistakes,
  onRemoveMistake,
  onClearAllMistakes,
  onAddScore,
}: MistakesSectionProps) {
  const [practiceMode, setPracticeMode] = useState(false);
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // Map mistake strings to real Verb objects
  const mistakeVerbs: Verb[] = spanishVerbs.filter((v) =>
    mistakes.some((m) => m.toLowerCase() === v.verb.toLowerCase() || m.toLowerCase() === v.translation.toLowerCase())
  );

  // If we are practicing, find the active verb
  const currentPracticeVerb = mistakeVerbs[practiceIndex];

  // Options for practice
  const getPracticeOptions = (verb: Verb): string[] => {
    const opts = [verb.translation];
    while (opts.length < 4) {
      const v = spanishVerbs[Math.floor(Math.random() * spanishVerbs.length)].translation;
      if (!opts.includes(v)) opts.push(v);
    }
    return opts.sort(() => 0.5 - Math.random());
  };

  const [activeOptions, setActiveOptions] = useState<string[]>([]);

  const startPractice = () => {
    if (mistakeVerbs.length === 0) return;
    setPracticeMode(true);
    setPracticeIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setActiveOptions(getPracticeOptions(mistakeVerbs[0]));
  };

  const handleSelectOption = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);

    const correct = option === currentPracticeVerb.translation;
    setIsCorrect(correct);

    if (correct) {
      onAddScore(15);
    }
    speakSpanish(currentPracticeVerb.verb);
  };

  const handleNextPractice = () => {
    const nextIdx = practiceIndex + 1;
    if (nextIdx < mistakeVerbs.length) {
      setPracticeIndex(nextIdx);
      setSelectedOption(null);
      setIsAnswered(false);
      setActiveOptions(getPracticeOptions(mistakeVerbs[nextIdx]));
    } else {
      setPracticeMode(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white dark:bg-[#112240] border-4 border-transparent hover:border-accent-blue/15 rounded-[32px] p-6 shadow-[0_20px_40px_rgba(0,78,137,0.1)] transition-all duration-300">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-accent-orange bg-accent-orange/10 px-3 py-1 rounded-full">
            Կրկնել սխալները
          </span>
          <h2 className="text-xl font-black text-text-dark dark:text-white mt-2">
            Իմ թույլ տված սխալները ({mistakeVerbs.length})
          </h2>
        </div>
        {mistakeVerbs.length > 0 && !practiceMode && (
          <button
            onClick={onClearAllMistakes}
            className="text-xs font-black text-accent-orange hover:bg-accent-orange/20 bg-accent-orange/10 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
            id="clear-all-mistakes-btn"
          >
            Մաքրել բոլորը
          </button>
        )}
      </div>

      {/* EMPTY STATE */}
      {mistakeVerbs.length === 0 && (
        <div className="text-center py-12 px-4">
          <div className="w-16 h-16 bg-accent-green/10 text-accent-green rounded-full flex items-center justify-center mx-auto mb-4">
            <Smile className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-black text-text-dark dark:text-white mb-2">
            Հիանալի՛ է
          </h3>
          <p className="text-sm font-bold text-zinc-500 dark:text-zinc-400 max-w-xs mx-auto">
            Դուք դեռ չունեք սխալներ կամ արդեն մաքրել եք բոլորը։ Շարունակե՛ք նույն ոգով։
          </p>
        </div>
      )}

      {/* NORMAL LIST MODE */}
      {mistakeVerbs.length > 0 && !practiceMode && (
        <div className="space-y-4">
          {/* Practice Banner */}
          <div className="p-4 bg-bg-primary dark:bg-[#0b1b2d] rounded-2xl border border-gray-150 dark:border-zinc-800/40 flex justify-between items-center flex-wrap gap-4">
            <div>
              <p className="text-sm font-black text-accent-blue dark:text-blue-300">
                Մարզի՛ր սխալներդ
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-bold mt-0.5">
                Անցիր թեստ միայն քո սխալված բառերով։
              </p>
            </div>
            <button
              onClick={startPractice}
              className="px-4 py-2 bg-accent-blue hover:bg-[#003d6d] text-white font-black rounded-xl text-xs transition-all flex items-center gap-1.5 cursor-pointer"
              id="start-mistake-practice-btn"
            >
              <Play className="w-3 h-3 fill-white" />
              Սկսել մարզումը
            </button>
          </div>

          {/* Mistakes Grid */}
          <div className="grid grid-cols-1 gap-3 max-h-96 overflow-y-auto pr-1" id="mistakes-list">
            <AnimatePresence>
              {mistakeVerbs.map((v) => (
                <motion.div
                  key={v.verb}
                  initial={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-4 rounded-2xl bg-[#E1E8ED]/30 dark:bg-[#1d3056]/30 border border-gray-100/50 dark:border-zinc-800/20 flex justify-between items-start gap-4 shadow-sm"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-black text-accent-orange">{v.verb}</span>
                      <span className="text-sm text-text-dark/75 dark:text-zinc-400 font-bold">— {v.translation}</span>
                    </div>
                    <div className="mt-2 text-xs text-text-dark dark:text-zinc-300 bg-white/60 dark:bg-zinc-800/40 p-2.5 rounded-xl border border-gray-150 dark:border-zinc-800/45">
                      <p className="font-black text-text-dark dark:text-zinc-100">{v.sentence}</p>
                      <p className="italic mt-0.5 text-zinc-500 dark:text-zinc-400 font-medium">{v.sentenceTr}</p>
                    </div>
                  </div>

                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => speakSpanish(v.verb)}
                      className="p-2 text-zinc-400 hover:text-accent-blue bg-white dark:bg-zinc-800 rounded-xl border border-gray-150 dark:border-zinc-700 shadow-sm transition-all cursor-pointer"
                      title="Լսել արտասանությունը"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onRemoveMistake(v.verb)}
                      className="p-2 text-zinc-400 hover:text-accent-orange bg-white dark:bg-zinc-800 rounded-xl border border-gray-150 dark:border-zinc-700 shadow-sm transition-all cursor-pointer"
                      title="Հեռացնել ցուցակից"
                      id={`remove-mistake-${v.verb}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* PRACTICE MODE */}
      {mistakeVerbs.length > 0 && practiceMode && currentPracticeVerb && (
        <div className="py-2">
          {/* Progress Bar */}
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-black text-accent-orange uppercase tracking-wider bg-accent-orange/10 px-3 py-1 rounded-full">
              Սխալների մարզում
            </span>
            <span className="text-xs font-bold text-zinc-500">
              {practiceIndex + 1} / {mistakeVerbs.length}
            </span>
          </div>

          {/* Question card */}
          <div className="text-center py-8 mb-6 bg-bg-primary dark:bg-[#0b1b2d] border border-gray-150 dark:border-zinc-800/45 rounded-2xl relative">
            <span className="text-xs text-zinc-400 block uppercase font-bold tracking-widest mb-1">
              Ի՞նչ է նշանակում
            </span>
            <h2 className="text-4xl font-black text-accent-orange">
              {currentPracticeVerb.verb}
            </h2>
            <button
              onClick={() => speakSpanish(currentPracticeVerb.verb)}
              className="absolute right-4 bottom-4 p-2 rounded-full bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 text-accent-blue hover:text-[#003d6d] shadow-sm cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6" id="mistake-practice-options">
            {activeOptions.map((option) => {
              const isSelected = selectedOption === option;
              const isOptionCorrect = option === currentPracticeVerb.translation;

              let btnClass = "bg-[#E1E8ED] hover:bg-[#D1D9E0] text-text-dark border-transparent dark:bg-zinc-850 dark:hover:bg-zinc-800 dark:text-zinc-200";

              if (isAnswered) {
                if (isOptionCorrect) {
                  btnClass = "bg-accent-green text-white border-accent-green shadow-md shadow-accent-green/10";
                } else if (isSelected) {
                  btnClass = "bg-accent-orange text-white border-accent-orange shadow-md shadow-accent-orange/10";
                } else {
                  btnClass = "opacity-40 bg-[#E1E8ED] dark:bg-zinc-850 text-text-dark dark:text-zinc-200";
                }
              }

              return (
                <button
                  key={option}
                  onClick={() => handleSelectOption(option)}
                  disabled={isAnswered}
                  className={`w-full py-4 rounded-2xl font-black text-md text-center border transition-all cursor-pointer ${btnClass}`}
                  id={`mistake-practice-option-${option}`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {/* Correct feedback & master button */}
          {isAnswered && (
            <div className="space-y-4">
              <div className={`p-4 rounded-xl border text-sm ${
                isCorrect ? "bg-accent-green/10 border-accent-green/20 text-accent-green" : "bg-accent-orange/10 border-accent-orange/20 text-accent-orange"
              }`}>
                <p className="font-black text-base">{isCorrect ? "Ճիշտ է։" : `Սխալ է։ Ճիշտ պատասխանն է՝ ${currentPracticeVerb.translation}`}</p>
                <div className="mt-2 text-text-dark dark:text-zinc-300 font-bold">
                  <p className="font-black text-text-dark dark:text-zinc-100">{currentPracticeVerb.sentence}</p>
                  <p className="italic mt-0.5 text-zinc-500 dark:text-zinc-400 font-medium">{currentPracticeVerb.sentenceTr}</p>
                </div>
              </div>

              <div className="flex gap-3">
                {isCorrect && (
                  <button
                    onClick={() => {
                      onRemoveMistake(currentPracticeVerb.verb);
                      handleNextPractice();
                    }}
                    className="flex-1 py-3.5 bg-accent-green hover:bg-[#05b88a] text-white font-black rounded-2xl flex justify-center items-center gap-1.5 transition-all cursor-pointer"
                    id="master-mistake-btn"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Սովորեցի՛ (Հեռացնել սխալներից)
                  </button>
                )}
                <button
                  onClick={handleNextPractice}
                  className="flex-1 py-3.5 bg-accent-blue hover:bg-[#003d6d] text-white font-black rounded-2xl transition-all cursor-pointer"
                  id="next-mistake-practice-btn"
                >
                  {practiceIndex + 1 === mistakeVerbs.length ? "Ավարտել" : "Հաջորդը"}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
