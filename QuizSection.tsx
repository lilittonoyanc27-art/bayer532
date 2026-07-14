import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Volume2, Check, X, ArrowRight, Award } from "lucide-react";
import { Verb, spanishVerbs } from "./verbsData";
import { speakSpanish } from "./utils";

interface QuizSectionProps {
  mode: "es-to-hy" | "hy-to-es";
  onAddScore: (points: number) => void;
  onAddMistake: (verb: string) => void;
}

export default function QuizSection({ mode, onAddScore, onAddMistake }: QuizSectionProps) {
  const [currentVerb, setCurrentVerb] = useState<Verb | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [sessionScore, setSessionScore] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);

  // Generate a new question
  const generateQuestion = () => {
    if (spanishVerbs.length < 4) return;

    // Pick a random verb
    const randomIdx = Math.floor(Math.random() * spanishVerbs.length);
    const correctVerb = spanishVerbs[randomIdx];
    setCurrentVerb(correctVerb);

    const correctAnswer = mode === "es-to-hy" ? correctVerb.translation : correctVerb.verb;

    // Generate 3 wrong options
    const wrongOptions: string[] = [];
    while (wrongOptions.length < 3) {
      const wrongIdx = Math.floor(Math.random() * spanishVerbs.length);
      if (wrongIdx !== randomIdx) {
        const option = mode === "es-to-hy" 
          ? spanishVerbs[wrongIdx].translation 
          : spanishVerbs[wrongIdx].verb;
        
        if (!wrongOptions.includes(option) && option !== correctAnswer) {
          wrongOptions.push(option);
        }
      }
    }

    // Combine & shuffle options
    const allOptions = [correctAnswer, ...wrongOptions];
    for (let i = allOptions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allOptions[i], allOptions[j]] = [allOptions[j], allOptions[i]];
    }

    setOptions(allOptions);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  useEffect(() => {
    generateQuestion();
  }, [mode]);

  if (!currentVerb) return null;

  const correctAnswer = mode === "es-to-hy" ? currentVerb.translation : currentVerb.verb;

  const handleSelectOption = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
    setSessionTotal((prev) => prev + 1);

    const correct = option === correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      setSessionScore((prev) => prev + 1);
      onAddScore(10);
    } else {
      onAddMistake(currentVerb.verb);
    }

    // Auto voice if correct or chosen
    if (mode === "es-to-hy") {
      speakSpanish(currentVerb.verb);
    } else {
      speakSpanish(option);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-white dark:bg-[#112240] border-4 border-transparent hover:border-accent-blue/15 rounded-[32px] p-6 shadow-[0_20px_40px_rgba(0,78,137,0.1)] transition-all duration-300">
      {/* Quiz Progress & Stats */}
      <div className="flex justify-between items-center mb-6">
        <span className="text-xs font-black uppercase tracking-wider text-accent-blue dark:text-blue-300 bg-bg-primary dark:bg-zinc-800 px-3 py-1 rounded-full">
          {mode === "es-to-hy" ? "Իսպաներեն ➔ Հայերեն" : "Հայերեն ➔ Իսպաներեն"}
        </span>
        <div className="flex items-center gap-2 text-accent-orange font-black text-sm">
          <Award className="w-4 h-4 text-accent-orange" />
          Ճիշտ՝ {sessionScore}/{sessionTotal}
        </div>
      </div>

      {/* Target Word Display */}
      <div className="text-center py-6 mb-6 bg-bg-primary dark:bg-[#0b1b2d] border border-gray-100 dark:border-zinc-800/40 rounded-2xl relative overflow-hidden">
        <span className="text-xs text-accent-blue dark:text-blue-300 block uppercase font-bold tracking-wider mb-1">
          {mode === "es-to-hy" ? "Ընտրիր ճիշտ թարգմանությունը" : "Ինչպե՞ս կլինի իսպաներեն"}
        </span>
        <h2 className={`text-4xl font-extrabold tracking-tight ${mode === "es-to-hy" ? "text-accent-blue dark:text-blue-300" : "text-accent-orange dark:text-orange-400"}`}>
          {mode === "es-to-hy" ? currentVerb.verb : currentVerb.translation}
        </h2>
        {mode === "es-to-hy" && (
          <button
            onClick={() => speakSpanish(currentVerb.verb)}
            className="absolute right-4 bottom-4 p-2 rounded-full bg-white dark:bg-[#112240] text-accent-blue hover:text-[#003d6d] shadow-md transition-all border border-gray-150 dark:border-zinc-700"
            title="Լսել արտասանությունը"
            id="speak-quiz-target"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6" id="quiz-options-container">
        {options.map((option, index) => {
          const isSelected = selectedOption === option;
          const isOptionCorrect = option === correctAnswer;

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
              className={`w-full py-4 px-5 rounded-2xl font-black text-base text-left border flex justify-between items-center transition-all ${btnClass}`}
              id={`quiz-option-${index}`}
            >
              <span>{option}</span>
              {isAnswered && isOptionCorrect && <Check className="w-5 h-5 text-white shrink-0 ml-2" />}
              {isAnswered && isSelected && !isOptionCorrect && <X className="w-5 h-5 text-white shrink-0 ml-2" />}
            </motion.button>
          );
        })}
      </div>

      {/* Feedback & Explanations */}
      {isAnswered && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-2xl border text-sm"
          style={{
            backgroundColor: isCorrect ? "rgba(6, 214, 160, 0.08)" : "rgba(255, 107, 53, 0.08)",
            borderColor: isCorrect ? "rgba(6, 214, 160, 0.3)" : "rgba(255, 107, 53, 0.3)",
          }}
          id="quiz-feedback-box"
        >
          <div className="flex gap-2.5 items-start">
            <div className={`p-1 rounded-full ${isCorrect ? "bg-accent-green text-white" : "bg-accent-orange text-white"}`}>
              {isCorrect ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
            </div>
            <div>
              <p className={`font-black text-base ${isCorrect ? "text-accent-green" : "text-accent-orange"}`}>
                {isCorrect ? "Ճիշտ է։" : `Սխալ է։ Ճիշտ պատասխանն է՝ ${correctAnswer}։`}
              </p>
              <div className="mt-2 text-text-dark dark:text-slate-300 font-bold">
                <p className="text-zinc-900 dark:text-zinc-100">
                  {currentVerb.sentence}
                </p>
                <p className="italic font-medium text-[#555] dark:text-slate-400 mt-0.5">
                  {currentVerb.sentenceTr}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Next Button */}
      {isAnswered && (
        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={generateQuestion}
          className="w-full py-4 bg-accent-blue hover:bg-[#003d6d] text-white font-black rounded-2xl flex justify-center items-center gap-2 shadow-lg transition-all cursor-pointer"
          id="next-quiz-btn"
        >
          Հաջորդը
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      )}
    </div>
  );
}
