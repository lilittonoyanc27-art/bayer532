import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Check, X, ArrowRight, Volume2, HelpCircle } from "lucide-react";
import { FillBlankQuestion, fillBlankQuestions } from "./verbsData";
import { speakSpanish } from "./utils";

interface FillBlankSectionProps {
  onAddScore: (points: number) => void;
  onAddMistake: (verb: string) => void;
}

export default function FillBlankSection({ onAddScore, onAddMistake }: FillBlankSectionProps) {
  const [currentQuestion, setCurrentQuestion] = useState<FillBlankQuestion | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);

  const loadQuestion = () => {
    const q = fillBlankQuestions[questionIndex % fillBlankQuestions.length];
    setCurrentQuestion(q);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  useEffect(() => {
    loadQuestion();
  }, [questionIndex]);

  if (!currentQuestion) return null;

  const handleSelectOption = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);

    const correct = option === currentQuestion.correct;
    setIsCorrect(correct);

    if (correct) {
      onAddScore(10);
    } else {
      // Find what verb this correct option corresponds to (e.g. "leo" corresponds to "leer")
      // We can just add "leer" if we want, or the correct form itself. Let's add the correct form.
      onAddMistake(currentQuestion.correct);
    }

    // Speak sentence with filled blank
    const fullSentence = currentQuestion.sentence.replace("______", currentQuestion.correct);
    speakSpanish(fullSentence);
  };

  const handleNext = () => {
    setQuestionIndex((prev) => (prev + 1) % fillBlankQuestions.length);
  };

  const sentenceParts = currentQuestion.sentence.split("______");

  return (
    <div className="w-full max-w-xl mx-auto bg-white dark:bg-[#112240] border-4 border-transparent hover:border-accent-blue/15 rounded-[32px] p-6 shadow-[0_20px_40px_rgba(0,78,137,0.1)] transition-all duration-300">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <span className="text-xs font-black uppercase tracking-wider text-accent-blue bg-bg-primary dark:bg-zinc-800 px-3 py-1 rounded-full">
          Լրացրու բացթողումը
        </span>
        <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
          Հարց՝ { (questionIndex % fillBlankQuestions.length) + 1 } / { fillBlankQuestions.length }
        </span>
      </div>

      {/* Sentence Display with Blank */}
      <div className="py-8 px-4 bg-bg-primary dark:bg-[#0b1b2d] border border-gray-100 dark:border-zinc-800/45 rounded-2xl text-center mb-6 relative">
        <p className="text-2xl sm:text-3xl font-black text-text-dark dark:text-white tracking-tight flex justify-center items-center flex-wrap gap-2">
          <span>{sentenceParts[0]}</span>
          <span className={`px-4 py-1.5 rounded-xl border-2 border-dashed ${isAnswered ? "border-solid bg-white dark:bg-zinc-900 border-accent-orange text-accent-orange" : "border-gray-300 dark:border-zinc-700 text-transparent select-none bg-gray-100/30 dark:bg-zinc-800/30"}`}>
            {isAnswered ? currentQuestion.correct : "______"}
          </span>
          <span>{sentenceParts[1]}</span>
        </p>

        {isAnswered && (
          <button
            onClick={() => {
              const full = currentQuestion.sentence.replace("______", currentQuestion.correct);
              speakSpanish(full);
            }}
            className="absolute right-4 bottom-4 p-2 rounded-full bg-white dark:bg-[#112240] text-accent-blue hover:text-[#003d6d] shadow-md transition-all border border-gray-150 dark:border-zinc-700"
            title="Լսել"
            id="speak-fill-blank-sentence"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6" id="fill-blank-options">
        {currentQuestion.options.map((option) => {
          const isSelected = selectedOption === option;
          const isOptionCorrect = option === currentQuestion.correct;

          let btnClass = "bg-[#E1E8ED] hover:bg-[#D1D9E0] text-text-dark border-transparent dark:bg-zinc-850 dark:hover:bg-zinc-800 dark:text-zinc-200";

          if (isAnswered) {
            if (isOptionCorrect) {
              btnClass = "bg-accent-green text-white border-accent-green shadow-lg shadow-accent-green/10";
            } else if (isSelected) {
              btnClass = "bg-accent-orange text-white border-accent-orange shadow-lg shadow-accent-orange/10";
            } else {
              btnClass = "opacity-40 bg-[#E1E8ED] dark:bg-zinc-850 text-text-dark dark:text-zinc-200";
            }
          }

          return (
            <motion.button
              key={option}
              whileHover={!isAnswered ? { scale: 1.02 } : {}}
              whileTap={!isAnswered ? { scale: 0.98 } : {}}
              onClick={() => handleSelectOption(option)}
              disabled={isAnswered}
              className={`w-full py-4 px-5 rounded-2xl font-black text-lg text-center border transition-all cursor-pointer ${btnClass}`}
              id={`fill-blank-option-${option}`}
            >
              {option}
            </motion.button>
          );
        })}
      </div>

      {/* Explanation & Translation Box */}
      {isAnswered && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-2xl border text-sm"
          style={{
            backgroundColor: isCorrect ? "rgba(6, 214, 160, 0.08)" : "rgba(255, 107, 53, 0.08)",
            borderColor: isCorrect ? "rgba(6, 214, 160, 0.3)" : "rgba(255, 107, 53, 0.3)",
          }}
          id="fill-blank-feedback"
        >
          <div className="flex gap-2.5 items-start">
            <div className={`p-1 rounded-full ${isCorrect ? "bg-accent-green text-white" : "bg-accent-orange text-white"}`}>
              {isCorrect ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
            </div>
            <div>
              <p className={`font-black text-base ${isCorrect ? "text-accent-green" : "text-accent-orange"}`}>
                {isCorrect ? "Ճիշտ է։" : `Սխալ է։ Ճիշտ պատասխանն է՝ ${currentQuestion.correct}։`}
              </p>

              <div className="mt-2 p-3 bg-white/40 dark:bg-zinc-800/40 rounded-xl border border-dashed border-gray-200 dark:border-zinc-700">
                <span className="text-xs font-bold text-accent-blue dark:text-blue-300 uppercase block mb-1">Հայերեն թարգմանություն՝</span>
                <p className="text-text-dark dark:text-zinc-100 font-bold text-base">{currentQuestion.translation}</p>
              </div>

              <p className="mt-3 text-text-dark dark:text-slate-300 font-bold">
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
          id="next-fill-blank-btn"
        >
          Հաջորդը
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      )}
    </div>
  );
}
