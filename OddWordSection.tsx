import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Sparkles, Check, X, ArrowRight, Volume2 } from "lucide-react";
import { OddWordQuestion, oddWordQuestions } from "./verbsData";
import { speakSpanish } from "./utils";

interface OddWordSectionProps {
  onAddScore: (points: number) => void;
  onAddMistake: (verb: string) => void;
}

export default function OddWordSection({ onAddScore, onAddMistake }: OddWordSectionProps) {
  const [currentQuestion, setCurrentQuestion] = useState<OddWordQuestion | null>(null);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);

  const loadQuestion = () => {
    // Pick the question based on questionIndex, or wrap around
    const q = oddWordQuestions[questionIndex % oddWordQuestions.length];
    setCurrentQuestion(q);
    setSelectedWord(null);
    setIsAnswered(false);
  };

  useEffect(() => {
    loadQuestion();
  }, [questionIndex]);

  if (!currentQuestion) return null;

  const handleSelectWord = (word: string) => {
    if (isAnswered) return;
    setSelectedWord(word);
    setIsAnswered(true);

    const correct = word === currentQuestion.oddWord;
    setIsCorrect(correct);

    if (correct) {
      onAddScore(15); // more points for complex tasks
    } else {
      onAddMistake(currentQuestion.oddWord);
    }

    speakSpanish(word);
  };

  const handleNext = () => {
    setQuestionIndex((prev) => (prev + 1) % oddWordQuestions.length);
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-white dark:bg-[#112240] border-4 border-transparent hover:border-accent-blue/15 rounded-[32px] p-6 shadow-[0_20px_40px_rgba(0,78,137,0.1)] transition-all duration-300">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <span className="text-xs font-black uppercase tracking-wider text-accent-orange bg-accent-orange/10 px-3 py-1 rounded-full">
          Գտիր ավելորդ բառը
        </span>
        <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
          Հարց՝ { (questionIndex % oddWordQuestions.length) + 1 } / { oddWordQuestions.length }
        </span>
      </div>

      <div className="text-center mb-6">
        <h2 className="text-sm font-bold text-accent-blue dark:text-blue-300 uppercase tracking-widest leading-snug">
          Տրված չորս բայերից ո՞րն է ավելորդ (չի համապատասխանում խմբի իմաստին)։
        </h2>
      </div>

      {/* 4 Words Grid */}
      <div className="grid grid-cols-2 gap-3.5 mb-6" id="odd-words-grid">
        {currentQuestion.words.map((word) => {
          const isSelected = selectedWord === word;
          const isOddWord = word === currentQuestion.oddWord;

          let btnStyle = "bg-[#E1E8ED] hover:bg-[#D1D9E0] text-text-dark border-transparent dark:bg-zinc-850 dark:hover:bg-zinc-800 dark:text-zinc-200";

          if (isAnswered) {
            if (isOddWord) {
              btnStyle = "bg-accent-green text-white border-accent-green shadow-md shadow-accent-green/10 scale-[1.02]";
            } else if (isSelected) {
              btnStyle = "bg-accent-orange text-white border-accent-orange shadow-md shadow-accent-orange/10";
            } else {
              btnStyle = "opacity-40 bg-[#E1E8ED] dark:bg-zinc-850 text-text-dark dark:text-zinc-200";
            }
          }

          return (
            <motion.div
              key={word}
              onClick={() => {
                if (!isAnswered) {
                  handleSelectWord(word);
                }
              }}
              whileHover={!isAnswered ? { scale: 1.02 } : {}}
              whileTap={!isAnswered ? { scale: 0.98 } : {}}
              className={`py-5 px-4 text-center rounded-2xl border text-xl font-black transition-all relative flex flex-col items-center justify-center gap-1.5 ${!isAnswered ? 'cursor-pointer' : 'cursor-default'} ${btnStyle}`}
              id={`odd-word-option-${word}`}
              role="button"
              tabIndex={isAnswered ? -1 : 0}
              onKeyDown={(e) => {
                if (!isAnswered && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  handleSelectWord(word);
                }
              }}
            >
              <span>{word}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  speakSpanish(word);
                }}
                className={`p-1 rounded-full cursor-pointer ${isSelected || (isAnswered && isOddWord) ? "text-white/80 hover:text-white" : "text-zinc-400 hover:text-accent-blue"}`}
                title="Լսել"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Explanation Box */}
      {isAnswered && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-2xl border text-sm"
          style={{
            backgroundColor: isCorrect ? "rgba(6, 214, 160, 0.08)" : "rgba(255, 107, 53, 0.08)",
            borderColor: isCorrect ? "rgba(6, 214, 160, 0.3)" : "rgba(255, 107, 53, 0.3)",
          }}
          id="odd-word-feedback"
        >
          <div className="flex gap-2.5 items-start">
            <div className={`p-1 rounded-full ${isCorrect ? "bg-accent-green text-white" : "bg-accent-orange text-white"}`}>
              {isCorrect ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
            </div>
            <div>
              <p className={`font-black text-base ${isCorrect ? "text-accent-green" : "text-accent-orange"}`}>
                {isCorrect ? "Ճիշտ է։" : `Սխալ է։ Ավելորդ բառն էր՝ ${currentQuestion.oddWord}։`}
              </p>
              <p className="mt-2 text-text-dark dark:text-slate-300 font-bold leading-relaxed">
                {currentQuestion.explanation}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Next Button */}
      {isAnswered && (
        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={handleNext}
          className="w-full py-4 bg-accent-blue hover:bg-[#003d6d] text-white font-bold rounded-2xl flex justify-center items-center gap-2 shadow-lg transition-all cursor-pointer"
          id="next-odd-word-btn"
        >
          Հաջորդը
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      )}
    </div>
  );
}
