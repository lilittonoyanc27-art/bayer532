import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Timer, Heart, Zap, Play, RotateCcw, AlertTriangle, Star, Award } from "lucide-react";
import { Verb, spanishVerbs } from "./verbsData";
import { speakSpanish, saveToLocalStorage, getFromLocalStorage } from "./utils";

interface SpeedGameSectionProps {
  onAddScore: (points: number) => void;
  onAddMistake: (verb: string) => void;
}

export default function SpeedGameSection({ onAddScore, onAddMistake }: SpeedGameSectionProps) {
  const [gameState, setGameState] = useState<"idle" | "playing" | "gameover">("idle");
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const [currentVerb, setCurrentVerb] = useState<Verb | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const [missedVerbs, setMissedVerbs] = useState<Verb[]>([]);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load high score
  useEffect(() => {
    const savedHighScore = getFromLocalStorage<number>("speed_game_high_score", 0);
    setHighScore(savedHighScore);
  }, []);

  // Timer logic
  useEffect(() => {
    if (gameState === "playing" && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            endGame();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [gameState, timeLeft]);

  const startGame = () => {
    setGameState("playing");
    setTimeLeft(60);
    setScore(0);
    setLives(3);
    setCorrectCount(0);
    setWrongCount(0);
    setMissedVerbs([]);
    generateNextQuestion();
  };

  const endGame = () => {
    setGameState("gameover");
    if (timerRef.current) clearTimeout(timerRef.current);

    // Save high score
    const currentHighScore = getFromLocalStorage<number>("speed_game_high_score", 0);
    if (score > currentHighScore) {
      saveToLocalStorage("speed_game_high_score", score);
      setHighScore(score);
    }
  };

  const generateNextQuestion = () => {
    if (spanishVerbs.length < 4) return;
    const randIdx = Math.floor(Math.random() * spanishVerbs.length);
    const target = spanishVerbs[randIdx];
    setCurrentVerb(target);

    // Generate options (Spanish -> Armenian translation)
    const wrong: string[] = [];
    while (wrong.length < 3) {
      const idx = Math.floor(Math.random() * spanishVerbs.length);
      if (idx !== randIdx) {
        const word = spanishVerbs[idx].translation;
        if (!wrong.includes(word) && word !== target.translation) {
          wrong.push(word);
        }
      }
    }

    const all = [target.translation, ...wrong].sort(() => 0.5 - Math.random());
    setOptions(all);
  };

  const handleSelectOption = (option: string) => {
    if (gameState !== "playing" || !currentVerb) return;

    const isCorrect = option === currentVerb.translation;

    if (isCorrect) {
      setScore((prev) => prev + 10);
      setCorrectCount((prev) => prev + 1);
      onAddScore(10);
    } else {
      setWrongCount((prev) => prev + 1);
      onAddMistake(currentVerb.verb);
      if (!missedVerbs.some(v => v.verb === currentVerb.verb)) {
        setMissedVerbs((prev) => [...prev, currentVerb]);
      }

      setLives((prev) => {
        const nextLives = prev - 1;
        if (nextLives <= 0) {
          endGame();
        }
        return nextLives;
      });
    }

    generateNextQuestion();
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-white dark:bg-[#112240] border-4 border-transparent hover:border-accent-blue/15 rounded-[32px] p-6 shadow-[0_20px_40px_rgba(0,78,137,0.1)] transition-all duration-300 relative overflow-hidden">
      {/* Decorative Flag Corner */}
      <div className="absolute top-0 right-0 w-24 h-1.5 bg-gradient-to-r from-accent-blue via-accent-green to-accent-orange" />

      {/* IDLE state */}
      {gameState === "idle" && (
        <div className="text-center py-12 px-4">
          <div className="w-20 h-20 bg-bg-primary dark:bg-zinc-850 border border-gray-150 dark:border-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xs">
            <Zap className="w-10 h-10 text-accent-orange fill-accent-orange" />
          </div>

          <h2 className="text-3xl font-black text-accent-blue dark:text-blue-300 mb-3">
            Արագության խաղ
          </h2>
          <p className="text-text-dark/80 dark:text-zinc-350 font-bold max-w-sm mx-auto mb-8 leading-relaxed">
            Ունեք ընդամենը <span className="text-accent-orange font-black">60 վայրկյան</span> և <span className="text-accent-orange font-black">3 կյանք</span>։ Տվեք հնարավորինս շատ ճիշտ պատասխաններ։ Յուրաքանչյուր ճիշտ պատասխանը բերում է 10 միավոր։
          </p>

          <div className="bg-bg-primary dark:bg-zinc-950 p-4 rounded-2xl border-none mb-8 flex justify-between items-center max-w-xs mx-auto">
            <span className="text-sm font-black text-zinc-500 dark:text-zinc-400">Ռեկորդ՝</span>
            <span className="text-lg font-black text-accent-blue dark:text-blue-300 flex items-center gap-1">
              <Star className="w-5 h-5 fill-accent-orange text-accent-orange" />
              {highScore} միավոր
            </span>
          </div>

          <button
            onClick={startGame}
            className="px-10 py-4 bg-accent-blue hover:bg-[#003d6d] text-white font-black rounded-2xl shadow-lg flex items-center gap-3.5 mx-auto transition-all hover:scale-105 active:scale-95 text-lg cursor-pointer"
            id="start-speed-game-btn"
          >
            <Play className="w-5 h-5 fill-white" />
            Սկսել խաղը
          </button>
        </div>
      )}

      {/* PLAYING state */}
      {gameState === "playing" && currentVerb && (
        <div>
          {/* Game Bar */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-accent-orange/15 border-none rounded-xl">
              <Timer className="w-4 h-4 text-accent-orange animate-pulse" />
              <span className="font-black text-accent-orange text-sm">
                {timeLeft} վրկ
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm font-black text-text-dark dark:text-zinc-200">Միավոր՝ {score}</span>
            </div>

            {/* Hearts container */}
            <div className="flex gap-1" id="speed-game-lives">
              {Array.from({ length: 3 }).map((_, i) => (
                <Heart
                  key={i}
                  className={`w-5 h-5 ${
                    i < lives ? "text-accent-orange fill-accent-orange" : "text-gray-200 dark:text-zinc-800"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Question Verb */}
          <div className="text-center py-10 mb-6 bg-bg-primary dark:bg-[#0b1b2d] rounded-2xl relative border border-gray-150 dark:border-zinc-800/40 shadow-xs">
            <span className="text-xs text-zinc-400 dark:text-zinc-500 block uppercase font-bold tracking-widest mb-1">
              Ինչպե՞ս է թարգմանվում
            </span>
            <h2 className="text-5xl font-black text-accent-blue dark:text-blue-300 tracking-tight">
              {currentVerb.verb}
            </h2>
          </div>

          {/* Answer Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="speed-game-options">
            {options.map((option) => (
              <motion.button
                key={option}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelectOption(option)}
                className="w-full py-4 px-5 bg-[#E1E8ED] hover:bg-accent-blue hover:text-white dark:bg-zinc-850 dark:hover:bg-accent-blue dark:hover:text-white text-text-dark dark:text-zinc-100 font-black text-lg text-center rounded-2xl border-none shadow-xs transition-all cursor-pointer"
                id={`speed-option-${option}`}
              >
                {option}
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* GAMEOVER state */}
      {gameState === "gameover" && (
        <div className="text-center py-6 px-2">
          <div className="w-16 h-16 bg-accent-orange/10 rounded-full flex items-center justify-center mx-auto mb-4 text-accent-orange">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <h2 className="text-3xl font-black text-text-dark dark:text-white mb-2">
            Խաղն ավարտվեց
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6 font-bold">
            Ժամանակը սպառվեց կամ կորցրեցիք բոլոր կյանքերը։
          </p>

          {/* Results dashboard */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-bg-primary dark:bg-zinc-950 p-4 rounded-2xl border-none">
              <span className="text-xs text-zinc-400 dark:text-zinc-500 block uppercase font-bold">Ճիշտ</span>
              <span className="text-xl font-black text-accent-green">{correctCount}</span>
            </div>
            <div className="bg-bg-primary dark:bg-zinc-950 p-4 rounded-2xl border-none">
              <span className="text-xs text-zinc-400 dark:text-zinc-500 block uppercase font-bold">Սխալ</span>
              <span className="text-xl font-black text-accent-orange">{wrongCount}</span>
            </div>
            <div className="bg-bg-primary dark:bg-zinc-950 p-4 rounded-2xl border-none">
              <span className="text-xs text-zinc-400 dark:text-zinc-500 block uppercase font-bold">Միավորներ</span>
              <span className="text-xl font-black text-accent-blue dark:text-blue-300">{score}</span>
            </div>
          </div>

          {score >= highScore && score > 0 && (
            <div className="bg-accent-green/10 border border-accent-green/30 text-accent-green p-3 rounded-xl text-xs font-black uppercase tracking-wider mb-6 flex items-center justify-center gap-1.5">
              <Award className="w-4 h-4" />
              Նոր ռեկորդ է գրանցվել։
            </div>
          )}

          {/* Missed Verbs List to repeat */}
          {missedVerbs.length > 0 && (
            <div className="mb-8 text-left max-h-40 overflow-y-auto border border-gray-150 dark:border-zinc-850 rounded-2xl p-4 bg-bg-primary dark:bg-zinc-850">
              <h3 className="text-xs font-black uppercase text-zinc-400 dark:text-zinc-500 tracking-wider mb-2">
                Կրկնելու ենթակա բայեր՝
              </h3>
              <div className="flex flex-wrap gap-2">
                {missedVerbs.map((v) => (
                  <button
                    key={v.verb}
                    onClick={() => speakSpanish(v.verb)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white dark:bg-[#112240] border border-gray-200 dark:border-zinc-700 text-xs font-bold text-text-dark dark:text-zinc-300 hover:text-accent-blue transition-all cursor-pointer"
                  >
                    <span>{v.verb} - {v.translation}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-4 max-w-xs mx-auto">
            <button
              onClick={startGame}
              className="flex-1 py-4 bg-accent-blue hover:bg-[#003d6d] text-white font-black rounded-2xl shadow-lg transition-all flex justify-center items-center gap-2 cursor-pointer"
              id="restart-speed-game-btn"
            >
              <RotateCcw className="w-4 h-4" />
              Նորից փորձել
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
