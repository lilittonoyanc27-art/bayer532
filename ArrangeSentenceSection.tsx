import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, X, ArrowRight, Volume2, RotateCcw } from "lucide-react";
import { ArrangeQuestion, arrangeQuestions } from "./verbsData";
import { speakSpanish } from "./utils";

interface ArrangeSentenceSectionProps {
  onAddScore: (points: number) => void;
  onAddMistake: (verb: string) => void;
}

export default function ArrangeSentenceSection({ onAddScore, onAddMistake }: ArrangeSentenceSectionProps) {
  const [currentQuestion, setCurrentQuestion] = useState<ArrangeQuestion | null>(null);
  const [mixedWords, setMixedWords] = useState<string[]>([]);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);

  const loadQuestion = () => {
    const q = arrangeQuestions[questionIndex % arrangeQuestions.length];
    setCurrentQuestion(q);
    // Shuffle the mixed words
    setMixedWords([...q.mixed].sort(() => 0.5 - Math.random()));
    setSelectedWords([]);
    setIsAnswered(false);
  };

  useEffect(() => {
    loadQuestion();
  }, [questionIndex]);

  if (!currentQuestion) return null;

  const handleWordClick = (word: string) => {
    if (isAnswered) return;
    if (selectedWords.includes(word)) {
      // Remove it
      setSelectedWords((prev) => prev.filter((w) => w !== word));
    } else {
      // Add it
      setSelectedWords((prev) => [...prev, word]);
    }
  };

  const handleReset = () => {
    if (isAnswered) return;
    setSelectedWords([]);
  };

  const handleCheck = () => {
    if (isAnswered || selectedWords.length === 0) return;
    setIsAnswered(true);

    const userSentence = selectedWords.join(" ").trim().toLowerCase();
    const correctSentence = currentQuestion.correct.trim().toLowerCase();

    const correct = userSentence === correctSentence;
    setIsCorrect(correct);

    if (correct) {
      onAddScore(15);
    } else {
      onAddMistake(currentQuestion.correct);
    }

    speakSpanish(currentQuestion.correct);
  };

  const handleNext = () => {
    setQuestionIndex((prev) => (prev + 1) % arrangeQuestions.length);
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-white dark:bg-[#112240] border-4 border-transparent hover:border-accent-blue/15 rounded-[32px] p-6 shadow-[0_20px_40px_rgba(0,78,137,0.1)] transition-all duration-300">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <span className="text-xs font-black uppercase tracking-wider text-accent-blue bg-bg-primary dark:bg-zinc-800 px-3 py-1 rounded-full">
          Կազմիր նախադասություն
        </span>
        <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
          Հարց՝ { (questionIndex % arrangeQuestions.length) + 1 } / { arrangeQuestions.length }
        </span>
      </div>

      <div className="text-center mb-6">
        <h2 className="text-xl font-black text-text-dark dark:text-white leading-snug">
          Դասավորիր բառերը ճիշտ հաջորդականությամբ։
        </h2>
      </div>

      {/* Selected Words Area (The assembled sentence) */}
      <div className="min-h-24 p-5 mb-5 bg-bg-primary dark:bg-[#0b1b2d] rounded-2xl border border-gray-150 dark:border-zinc-800/40 flex flex-wrap gap-2 items-center justify-center relative">
        {selectedWords.length === 0 ? (
          <span className="text-zinc-400 dark:text-zinc-500 text-sm italic">Կտտացրեք ներքևի բառերին՝ նախադասությունը կազմելու համար</span>
        ) : (
          <AnimatePresence>
            {selectedWords.map((word) => (
              <motion.button
                key={word}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={() => handleWordClick(word)}
                disabled={isAnswered}
                className="px-4 py-2 bg-white dark:bg-zinc-800 text-text-dark dark:text-zinc-100 border border-accent-blue/30 dark:border-zinc-700 font-extrabold rounded-xl shadow-sm hover:border-accent-orange dark:hover:border-accent-orange/50 transition-all cursor-pointer"
                id={`arrange-selected-${word}`}
              >
                {word}
              </motion.button>
            ))}
          </AnimatePresence>
        )}

        {!isAnswered && selectedWords.length > 0 && (
          <button
            onClick={handleReset}
            className="absolute right-3 top-3 p-1 text-zinc-400 hover:text-accent-orange transition-all cursor-pointer"
            title="Մաքրել բոլորը"
            id="reset-arrange-btn"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Available Words Drawer */}
      <div className="flex flex-wrap gap-2.5 justify-center mb-6 min-h-12">
        {mixedWords.map((word) => {
          const isSelected = selectedWords.includes(word);
          return (
            <button
              key={word}
              onClick={() => handleWordClick(word)}
              disabled={isAnswered || isSelected}
              className={`px-5 py-2.5 rounded-xl font-bold border transition-all cursor-pointer ${
                isSelected
                  ? "opacity-30 bg-gray-100 dark:bg-zinc-800 text-transparent border-dashed"
                  : "bg-accent-blue/10 hover:bg-accent-blue/20 text-accent-blue dark:text-blue-300 border-accent-blue/20 dark:border-blue-900/45 hover:scale-105 active:scale-95"
              }`}
              id={`arrange-word-${word}`}
            >
              {word}
            </button>
          );
        })}
      </div>

      {/* Check / Next Action Row */}
      {!isAnswered ? (
        <button
          onClick={handleCheck}
          disabled={selectedWords.length === 0}
          className={`w-full py-4 rounded-2xl font-black flex justify-center items-center gap-2 shadow-md transition-all cursor-pointer ${
            selectedWords.length === 0
              ? "bg-gray-100 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-600 cursor-not-allowed"
              : "bg-accent-blue text-white hover:bg-[#003d6d]"
          }`}
          id="check-arrange-btn"
        >
          Ստուգել
        </button>
      ) : (
        <div className="space-y-5">
          {/* Feedback Box */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-2xl border text-sm"
            style={{
              backgroundColor: isCorrect ? "rgba(6, 214, 160, 0.08)" : "rgba(255, 107, 53, 0.08)",
              borderColor: isCorrect ? "rgba(6, 214, 160, 0.3)" : "rgba(255, 107, 53, 0.3)",
            }}
            id="arrange-feedback"
          >
            <div className="flex gap-2.5 items-start">
              <div className={`p-1 rounded-full ${isCorrect ? "bg-accent-green text-white" : "bg-accent-orange text-white"}`}>
                {isCorrect ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
              </div>
              <div className="flex-1">
                <p className={`font-black text-base ${isCorrect ? "text-accent-green" : "text-accent-orange"}`}>
                  {isCorrect ? "Ճիշտ է։" : "Սխալ է։"}
                </p>

                <div className="mt-3 p-3 bg-white/40 dark:bg-zinc-800/40 rounded-xl border border-dashed border-gray-200 dark:border-zinc-700">
                  <span className="text-xs font-bold text-accent-blue dark:text-blue-300 uppercase block mb-1">Ճիշտ նախադասությունը՝</span>
                  <p className="text-text-dark dark:text-zinc-100 font-extrabold text-base flex items-center gap-1.5 justify-between">
                    <span>{currentQuestion.correct}</span>
                    <button
                      onClick={() => speakSpanish(currentQuestion.correct)}
                      className="p-1 rounded-lg bg-white dark:bg-zinc-800 text-accent-blue dark:text-blue-300 shadow-sm border"
                      title="Լսել"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </p>
                </div>

                <div className="mt-3 p-3 bg-white/40 dark:bg-zinc-800/40 rounded-xl border border-dashed border-gray-200 dark:border-zinc-700">
                  <span className="text-xs font-bold text-accent-orange dark:text-orange-400 uppercase block mb-1">Հայերեն թարգմանություն՝</span>
                  <p className="text-text-dark dark:text-zinc-100 font-bold text-base">{currentQuestion.translation}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={handleNext}
            className="w-full py-4 bg-accent-blue hover:bg-[#003d6d] text-white font-bold rounded-2xl flex justify-center items-center gap-2 shadow-lg transition-all cursor-pointer"
            id="next-arrange-btn"
          >
            Հաջորդը
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      )}
    </div>
  );
}
