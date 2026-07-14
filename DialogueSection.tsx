import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Check, X, ArrowRight, Volume2, User } from "lucide-react";
import { DialogueQuestion, dialogueQuestions } from "./verbsData";
import { speakSpanish } from "./utils";

interface DialogueSectionProps {
  onAddScore: (points: number) => void;
  onAddMistake: (verb: string) => void;
}

export default function DialogueSection({ onAddScore, onAddMistake }: DialogueSectionProps) {
  const [currentQuestion, setCurrentQuestion] = useState<DialogueQuestion | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);

  const loadQuestion = () => {
    const q = dialogueQuestions[questionIndex % dialogueQuestions.length];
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
      onAddScore(15);
    } else {
      onAddMistake(currentQuestion.correct);
    }

    // Speak entire Carlos response with filled blank
    const fullCarlosText = currentQuestion.textB.replace("______", currentQuestion.correct);
    speakSpanish(fullCarlosText);
  };

  const handleNext = () => {
    setQuestionIndex((prev) => (prev + 1) % dialogueQuestions.length);
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-white dark:bg-[#112240] border-4 border-transparent hover:border-accent-blue/15 rounded-[32px] p-6 shadow-[0_20px_40px_rgba(0,78,137,0.1)] transition-all duration-300">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <span className="text-xs font-black uppercase tracking-wider text-accent-blue bg-bg-primary dark:bg-zinc-800 px-3 py-1 rounded-full">
          Երկխոսություն
        </span>
        <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
          Դրվագ՝ { (questionIndex % dialogueQuestions.length) + 1 } / { dialogueQuestions.length }
        </span>
      </div>

      <div className="text-center mb-6">
        <h2 className="text-sm font-bold text-accent-blue dark:text-blue-300 uppercase tracking-widest">
          Լրացրու երկխոսության բացթողումը
        </h2>
      </div>

      {/* Chat Area */}
      <div className="space-y-4 mb-6">
        {/* Lucía's Line */}
        <div className="flex gap-3 items-start">
          <div className="w-10 h-10 rounded-2xl bg-accent-orange text-white font-black flex items-center justify-center shrink-0 shadow-sm">
            L
          </div>
          <div className="flex-1 bg-bg-primary dark:bg-[#0b1b2d] p-4 rounded-2xl rounded-tl-none border border-gray-150 dark:border-zinc-800/40 relative">
            <span className="text-xs font-black text-accent-orange block mb-1">Լուսիա (Lucía)</span>
            <p className="text-md font-bold text-text-dark dark:text-zinc-100">{currentQuestion.textA}</p>
            {isAnswered && (
              <p className="text-xs text-zinc-500 dark:text-zinc-400 italic mt-1.5 border-t border-dashed border-zinc-200/60 dark:border-zinc-700/60 pt-1.5">
                {currentQuestion.translationA}
              </p>
            )}
            <button
              onClick={() => speakSpanish(currentQuestion.textA)}
              className="absolute right-3 top-3 text-zinc-400 hover:text-accent-orange transition-all p-1 cursor-pointer"
              title="Լսել"
              id="speak-dialogue-a"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Carlos's Line */}
        <div className="flex gap-3 items-start flex-row-reverse">
          <div className="w-10 h-10 rounded-2xl bg-accent-blue text-white font-black flex items-center justify-center shrink-0 shadow-sm">
            C
          </div>
          <div className="flex-1 bg-white dark:bg-[#1d3056]/50 p-4 rounded-2xl rounded-tr-none border border-[#E1E8ED]/30 dark:border-zinc-700/30 relative shadow-xs">
            <span className="text-xs font-black text-accent-blue dark:text-blue-300 block mb-1">Կառլոս (Carlos)</span>
            <p className="text-md font-bold text-text-dark dark:text-zinc-100 flex items-center gap-1.5 flex-wrap">
              <span>Yo</span>
              <span className={`px-2.5 py-0.5 rounded-lg border-2 border-dashed font-black text-accent-orange ${isAnswered ? "border-solid border-accent-orange/30 bg-accent-orange/10" : "border-zinc-300 dark:border-zinc-700 text-transparent bg-zinc-100/30 dark:bg-zinc-800/30"}`}>
                {isAnswered ? currentQuestion.correct : "______"}
              </span>
              <span>{currentQuestion.textB.replace("Yo", "").replace("______", "").trim()}</span>
            </p>
            {isAnswered && (
              <p className="text-xs text-zinc-500 dark:text-zinc-400 italic mt-1.5 border-t border-dashed border-zinc-200/60 dark:border-zinc-700/60 pt-1.5">
                {currentQuestion.translationBFull}
              </p>
            )}
            {isAnswered && (
              <button
                onClick={() => speakSpanish(currentQuestion.textB.replace("______", currentQuestion.correct))}
                className="absolute right-3 top-3 text-zinc-400 hover:text-accent-orange transition-all p-1 cursor-pointer"
                title="Լսել"
                id="speak-dialogue-b"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6" id="dialogue-options">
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
              id={`dialogue-option-${option}`}
            >
              {option}
            </motion.button>
          );
        })}
      </div>

      {/* Feedback Alert */}
      {isAnswered && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-2xl border text-sm"
          style={{
            backgroundColor: isCorrect ? "rgba(6, 214, 160, 0.08)" : "rgba(255, 107, 53, 0.08)",
            borderColor: isCorrect ? "rgba(6, 214, 160, 0.3)" : "rgba(255, 107, 53, 0.3)",
          }}
          id="dialogue-feedback"
        >
          <div className="flex gap-2.5 items-start">
            <div className={`p-1 rounded-full ${isCorrect ? "bg-accent-green text-white" : "bg-accent-orange text-white"}`}>
              {isCorrect ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
            </div>
            <div>
              <p className={`font-black text-base ${isCorrect ? "text-accent-green" : "text-accent-orange"}`}>
                {isCorrect ? "Ճիշտ է։" : `Սխալ է։ Ճիշտ պատասխանն է՝ ${currentQuestion.correct}։`}
              </p>
              <p className="mt-1 text-text-dark dark:text-slate-300 font-bold">
                Երկխոսությունն ամբողջությամբ թարգմանված է վերևում։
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
          id="next-dialogue-btn"
        >
          Հաջորդը
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      )}
    </div>
  );
}
