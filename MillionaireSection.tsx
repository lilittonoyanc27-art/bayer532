import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, HelpCircle, Users, RefreshCw, AlertCircle, Play, RotateCcw, Check, X, ShieldAlert } from "lucide-react";
import { MillionaireQuestion, millionaireQuestions, Verb, spanishVerbs } from "./verbsData";
import { speakSpanish } from "./utils";

interface MillionaireSectionProps {
  onAddScore: (points: number) => void;
  onAddMistake: (verb: string) => void;
}

export default function MillionaireSection({ onAddScore, onAddMistake }: MillionaireSectionProps) {
  const [gameState, setGameState] = useState<"idle" | "playing" | "gameover" | "win">("idle");
  const [currentLevel, setCurrentLevel] = useState(1); // 1 to 15
  const [activeQuestion, setActiveQuestion] = useState<MillionaireQuestion | null>(null);

  // Lifelines
  const [lifelines, setLifelines] = useState({
    fiftyFifty: true,
    friendCall: true,
    replaceQuestion: true,
  });

  // Active question state
  const [hiddenOptions, setHiddenOptions] = useState<number[]>([]); // indices of options hidden by 50/50
  const [friendSuggestion, setFriendSuggestion] = useState<string | null>(null);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);

  // Load question for current level
  const loadQuestionForLevel = (level: number) => {
    const q = millionaireQuestions.find((mq) => mq.level === level);
    if (q) {
      setActiveQuestion(q);
      setHiddenOptions([]);
      setFriendSuggestion(null);
      setSelectedOptionIndex(null);
      setIsLocked(false);
      setHasChecked(false);
    } else {
      setGameState("win");
    }
  };

  useEffect(() => {
    if (gameState === "playing") {
      loadQuestionForLevel(currentLevel);
    }
  }, [currentLevel, gameState]);

  const startGame = () => {
    setGameState("playing");
    setCurrentLevel(1);
    setLifelines({
      fiftyFifty: true,
      friendCall: true,
      replaceQuestion: true,
    });
  };

  const handleSelectOption = (index: number) => {
    if (isLocked || hiddenOptions.includes(index)) return;
    setSelectedOptionIndex(index);
  };

  const handleLockAnswer = () => {
    if (selectedOptionIndex === null || isLocked) return;
    setIsLocked(true);

    setTimeout(() => {
      setHasChecked(true);
      const isCorrect = selectedOptionIndex === activeQuestion?.correctIndex;

      if (isCorrect) {
        onAddScore(currentLevel * 50); // reward scales with level
        if (currentLevel === 15) {
          setTimeout(() => setGameState("win"), 1200);
        }
      } else {
        onAddMistake(activeQuestion?.options[activeQuestion.correctIndex] || "");
        setTimeout(() => setGameState("gameover"), 1200);
      }
    }, 1000);
  };

  const handleNextLevel = () => {
    setCurrentLevel((prev) => prev + 1);
  };

  // Lifeline Actions
  const applyFiftyFifty = () => {
    if (!lifelines.fiftyFifty || isLocked || !activeQuestion) return;
    setLifelines((prev) => ({ ...prev, fiftyFifty: false }));

    const correctIdx = activeQuestion.correctIndex;
    const wrongIndices = [0, 1, 2, 3].filter((i) => i !== correctIdx);

    // Pick 2 wrong indices to hide
    const toHide = wrongIndices.sort(() => 0.5 - Math.random()).slice(0, 2);
    setHiddenOptions(toHide);
  };

  const applyFriendCall = () => {
    if (!lifelines.friendCall || isLocked || !activeQuestion) return;
    setLifelines((prev) => ({ ...prev, friendCall: false }));

    const correctOption = activeQuestion.options[activeQuestion.correctIndex];
    const friendNames = ["Լուսիան", "Կառլոսը", "Աննան"];
    const friendName = friendNames[Math.floor(Math.random() * friendNames.length)];

    // 85% chance friend gives the correct answer
    const givesCorrect = Math.random() < 0.85;
    let recommendedOption = correctOption;

    if (!givesCorrect) {
      const wrongOptions = activeQuestion.options.filter((_, idx) => idx !== activeQuestion.correctIndex);
      recommendedOption = wrongOptions[Math.floor(Math.random() * wrongOptions.length)];
    }

    setFriendSuggestion(
      `📞 ${friendName} ասում է. «Ես գրեթե վստահ եմ, որ ճիշտ պատասխանն է՝ «${recommendedOption}»-ը։»`
    );
  };

  const applyReplaceQuestion = () => {
    if (!lifelines.replaceQuestion || isLocked || !activeQuestion) return;
    setLifelines((prev) => ({ ...prev, replaceQuestion: false }));

    // Dynamically build a custom replace question of equal difficulty
    const targetVerb = spanishVerbs[Math.floor(Math.random() * spanishVerbs.length)];
    const optionsList = [targetVerb.translation];
    while (optionsList.length < 4) {
      const v = spanishVerbs[Math.floor(Math.random() * spanishVerbs.length)].translation;
      if (!optionsList.includes(v)) optionsList.push(v);
    }
    const shuffledOptions = optionsList.sort(() => 0.5 - Math.random());
    const correctIdx = shuffledOptions.indexOf(targetVerb.translation);

    setActiveQuestion({
      level: currentLevel,
      value: activeQuestion.value,
      question: `Ի՞նչ է նշանակում «${targetVerb.verb}» բայը (Փոխարինված հարց)։`,
      options: shuffledOptions,
      correctIndex: correctIdx,
      explanation: `«${targetVerb.verb}» նշանակում է «${targetVerb.translation}»։`
    });

    setHiddenOptions([]);
    setFriendSuggestion(null);
    setSelectedOptionIndex(null);
    setIsLocked(false);
    setHasChecked(false);
  };

  const currentReward = activeQuestion ? activeQuestion.value : "0 ֏";

  // Safe zones: Level 5 (20,000), Level 10 (500,000)
  const getSafeZoneReward = () => {
    if (currentLevel > 10) return "500,000 ֏";
    if (currentLevel > 5) return "20,000 ֏";
    return "0 ֏";
  };

  return (
    <div className="w-full max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Side Ladder - visible on desktop */}
      <div className="lg:col-span-1 bg-white dark:bg-[#112240] p-5 rounded-[32px] border-4 border-transparent hover:border-accent-blue/15 shadow-[0_20px_40px_rgba(0,78,137,0.1)] transition-all duration-300 flex flex-col justify-between order-2 lg:order-1">
        <div>
          <h3 className="text-sm font-black uppercase text-accent-blue dark:text-blue-300 tracking-wider mb-4 text-center">
            Մրցանակային սանդղակ
          </h3>
          <div className="space-y-1 text-xs font-bold font-mono">
            {[...millionaireQuestions].reverse().map((mq) => {
              const isActive = mq.level === currentLevel;
              const isSafeZone = mq.level === 5 || mq.level === 10 || mq.level === 15;
              const isPassed = mq.level < currentLevel;

              return (
                <div
                  key={mq.level}
                  className={`flex justify-between px-3 py-1.5 rounded-lg ${
                    isActive
                      ? "bg-accent-blue text-white font-black scale-105 shadow-sm"
                      : isPassed
                      ? "text-zinc-400 line-through"
                      : isSafeZone
                      ? "text-accent-orange font-black border-b border-gray-100 dark:border-zinc-800/50"
                      : "text-text-dark dark:text-zinc-400"
                  }`}
                >
                  <span>{mq.level} • {mq.value}</span>
                  {isSafeZone && <span className="text-[9px] uppercase font-black text-accent-orange">[Անձեռնմխելի]</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Game Screen */}
      <div className="lg:col-span-3 bg-white dark:bg-[#112240] text-text-dark dark:text-white rounded-[32px] p-6 border-4 border-transparent hover:border-accent-blue/15 shadow-[0_20px_40px_rgba(0,78,137,0.1)] transition-all duration-300 flex flex-col justify-between relative overflow-hidden order-1 lg:order-2">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-blue via-accent-green to-accent-orange" />

        {/* IDLE */}
        {gameState === "idle" && (
          <div className="text-center py-12 px-4 flex-1 flex flex-col justify-center items-center">
            <div className="w-24 h-24 bg-bg-primary dark:bg-zinc-850 rounded-full flex items-center justify-center mb-6 shadow-md border border-gray-150 dark:border-zinc-850">
              <Award className="w-12 h-12 text-accent-blue" />
            </div>

            <h2 className="text-3xl font-black mb-3 text-accent-blue dark:text-blue-300 tracking-tight">
              Ո՞վ է ուզում դառնալ միլիոնատեր
            </h2>
            <p className="text-text-dark/80 dark:text-zinc-300 font-bold max-w-md mx-auto mb-8 leading-relaxed text-sm">
              Պատասխանեք իսպաներեն բայերի մասին 15 հարցերին և վաստակեք վիրտուալ <span className="text-accent-orange font-black">15,000,000 ֏</span>։ Ձեր տրամադրության տակ են 3 կարևոր օգնություններ։
            </p>

            <button
              onClick={startGame}
              className="px-10 py-4 bg-accent-blue hover:bg-[#003d6d] text-white font-black rounded-2xl shadow-lg flex items-center gap-3 mx-auto transition-all hover:scale-105 active:scale-95 text-lg cursor-pointer"
              id="start-millionaire-btn"
            >
              <Play className="w-5 h-5 fill-white" />
              Սկսել խաղը
            </button>
          </div>
        )}

        {/* PLAYING */}
        {gameState === "playing" && activeQuestion && (
          <div className="flex-1 flex flex-col justify-between">
            {/* Lifelines & Rewards Row */}
            <div className="flex justify-between items-center gap-4 mb-6 flex-wrap">
              {/* Lifeline Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={applyFiftyFifty}
                  disabled={!lifelines.fiftyFifty || isLocked}
                  className={`p-2.5 rounded-xl border-none font-black text-xs transition-all flex items-center gap-1.5 ${
                    lifelines.fiftyFifty
                      ? "bg-[#E1E8ED] hover:bg-[#D1D9E0] text-accent-blue dark:bg-zinc-800 dark:text-zinc-200 cursor-pointer"
                      : "opacity-30 bg-zinc-800 text-zinc-600 cursor-not-allowed"
                  }`}
                  title="50/50"
                  id="millionaire-5050"
                >
                  <HelpCircle className="w-4 h-4" />
                  50/50
                </button>

                <button
                  onClick={applyFriendCall}
                  disabled={!lifelines.friendCall || isLocked}
                  className={`p-2.5 rounded-xl border-none font-black text-xs transition-all flex items-center gap-1.5 ${
                    lifelines.friendCall
                      ? "bg-[#E1E8ED] hover:bg-[#D1D9E0] text-accent-blue dark:bg-zinc-800 dark:text-zinc-200 cursor-pointer"
                      : "opacity-30 bg-zinc-800 text-zinc-600 cursor-not-allowed"
                  }`}
                  title="Զանգ ընկերոջը"
                  id="millionaire-friend"
                >
                  <Users className="w-4 h-4" />
                  Զանգ ընկերոջը
                </button>

                <button
                  onClick={applyReplaceQuestion}
                  disabled={!lifelines.replaceQuestion || isLocked}
                  className={`p-2.5 rounded-xl border-none font-black text-xs transition-all flex items-center gap-1.5 ${
                    lifelines.replaceQuestion
                      ? "bg-[#E1E8ED] hover:bg-[#D1D9E0] text-accent-blue dark:bg-zinc-800 dark:text-zinc-200 cursor-pointer"
                      : "opacity-30 bg-zinc-800 text-zinc-600 cursor-not-allowed"
                  }`}
                  title="Փոխարինել հարցը"
                  id="millionaire-replace"
                >
                  <RefreshCw className="w-4 h-4" />
                  Փոխել հարցը
                </button>
              </div>

              {/* Current Reward Tag */}
              <div className="bg-bg-primary dark:bg-zinc-800 border-none px-4 py-2 rounded-xl text-right">
                <span className="text-[10px] text-zinc-500 uppercase block font-bold">Ընթացիկ հարցը՝ {currentLevel}</span>
                <span className="text-lg font-black text-accent-blue dark:text-blue-300">{activeQuestion.value}</span>
              </div>
            </div>

            {/* Friend call suggestion display */}
            {friendSuggestion && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mb-5 bg-accent-blue/10 border border-accent-blue/20 rounded-2xl p-4 text-xs font-bold text-accent-blue dark:text-blue-300"
                id="friend-call-box"
              >
                {friendSuggestion}
              </motion.div>
            )}

            {/* Question Card */}
            <div className="bg-bg-primary dark:bg-[#0b1b2d] p-6 rounded-2xl border border-gray-150 dark:border-zinc-800/40 text-center mb-6 min-h-28 flex flex-col justify-center shadow-xs">
              <h2 className="text-xl md:text-2xl font-black leading-relaxed text-text-dark dark:text-zinc-100">
                {activeQuestion.question}
              </h2>
            </div>

            {/* Options grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6" id="millionaire-options-grid">
              {activeQuestion.options.map((option, index) => {
                const isHidden = hiddenOptions.includes(index);
                const isSelected = selectedOptionIndex === index;

                let optClass = "bg-[#E1E8ED] hover:bg-[#D1D9E0] text-text-dark border-transparent dark:bg-zinc-850 dark:hover:bg-zinc-800 dark:text-zinc-200";

                if (isSelected) {
                  optClass = "bg-accent-blue text-white border-accent-blue font-black shadow-lg shadow-accent-blue/10";
                }

                if (hasChecked) {
                  const isCorrect = index === activeQuestion.correctIndex;
                  if (isCorrect) {
                    optClass = "bg-accent-green text-white border-accent-green font-black shadow-lg shadow-accent-green/10";
                  } else if (isSelected) {
                    optClass = "bg-accent-orange text-white border-accent-orange font-black shadow-lg shadow-accent-orange/10";
                  } else {
                    optClass = "opacity-20 bg-zinc-850 border-zinc-800 text-zinc-500";
                  }
                }

                if (isHidden) {
                  return (
                    <div
                      key={index}
                      className="h-16 border border-dashed border-gray-300 dark:border-zinc-800 rounded-2xl opacity-10 select-none"
                    />
                  );
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleSelectOption(index)}
                    disabled={isLocked}
                    className={`w-full h-16 rounded-2xl border font-black text-md text-left px-5 flex items-center justify-between transition-all cursor-pointer ${optClass}`}
                    id={`millionaire-option-${index}`}
                  >
                    <span>
                      <span className="text-accent-orange font-bold mr-2">{String.fromCharCode(65 + index)}.</span>
                      {option}
                    </span>
                    {hasChecked && index === activeQuestion.correctIndex && <Check className="w-5 h-5" />}
                    {hasChecked && isSelected && index !== activeQuestion.correctIndex && <X className="w-5 h-5" />}
                  </button>
                );
              })}
            </div>

            {/* Footer lock and feedback action row */}
            <div className="flex gap-4">
              {!isLocked && selectedOptionIndex !== null && (
                <button
                  onClick={handleLockAnswer}
                  className="w-full py-4 bg-accent-blue hover:bg-[#003d6d] text-white font-black rounded-2xl shadow-lg transition-all text-center cursor-pointer"
                  id="lock-millionaire-btn"
                >
                  Ընդունել պատասխանը
                </button>
              )}

              {hasChecked && (
                <div className="w-full space-y-4">
                  {/* Feedback Explanation */}
                  <div className={`p-4 rounded-xl text-sm border ${
                    selectedOptionIndex === activeQuestion.correctIndex
                      ? "bg-accent-green/10 border-accent-green/20 text-accent-green"
                      : "bg-accent-orange/10 border-accent-orange/20 text-accent-orange"
                  }`}>
                    <p className="font-black">
                      {selectedOptionIndex === activeQuestion.correctIndex
                        ? "✓ Ճիշտ պատասխան։"
                        : "✗ Սխալ պատասխան։"}
                    </p>
                    <p className="mt-1 opacity-90 font-bold">{activeQuestion.explanation}</p>
                  </div>

                  {selectedOptionIndex === activeQuestion.correctIndex && (
                    <button
                      onClick={handleNextLevel}
                      className="w-full py-4 bg-accent-blue hover:bg-[#003d6d] text-white font-black rounded-2xl flex justify-center items-center gap-2 transition-all cursor-pointer"
                      id="next-level-btn"
                    >
                      Հաջորդ հարցը
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* GAMEOVER */}
        {gameState === "gameover" && (
          <div className="text-center py-10 px-4 flex-1 flex flex-col justify-center items-center">
            <div className="w-16 h-16 bg-accent-orange/10 rounded-full flex items-center justify-center mb-4 text-accent-orange">
              <ShieldAlert className="w-8 h-8" />
            </div>

            <h2 className="text-3xl font-black mb-2 text-text-dark dark:text-zinc-100">Պարտություն</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6 font-bold">
              Ցավոք, պատասխանը սխալ էր։
            </p>

            <div className="bg-bg-primary dark:bg-zinc-950 p-5 rounded-2xl border border-gray-150 dark:border-zinc-800 text-center mb-6 max-w-xs w-full">
              <span className="text-xs text-zinc-500 block uppercase font-bold mb-1">Երաշխավորված գումարը՝</span>
              <span className="text-2xl font-black text-accent-orange">{getSafeZoneReward()}</span>
            </div>

            <button
              onClick={startGame}
              className="px-8 py-3.5 bg-accent-blue hover:bg-[#003d6d] text-white font-black rounded-xl shadow-lg flex justify-center items-center gap-2 cursor-pointer"
              id="restart-millionaire-btn"
            >
              <RotateCcw className="w-4 h-4" />
              Խաղալ նորից
            </button>
          </div>
        )}

        {/* WIN */}
        {gameState === "win" && (
          <div className="text-center py-12 px-4 flex-1 flex flex-col justify-center items-center">
            <div className="w-24 h-24 bg-accent-green/10 rounded-full flex items-center justify-center mb-6 text-accent-green animate-bounce">
              <Award className="w-12 h-12" />
            </div>

            <h2 className="text-4xl font-black mb-2 text-accent-blue">Շնորհավորում ենք։</h2>
            <p className="text-md text-text-dark/80 dark:text-zinc-300 max-w-sm mx-auto mb-6 font-black leading-relaxed">
              Դուք պատասխանեցիք բոլոր 15 հարցերին և դարձաք Միլիոնատեր՝ սովորելով իսպաներեն բայերը։
            </p>

            <div className="bg-bg-primary dark:bg-zinc-950 p-6 rounded-2xl border border-gray-150 dark:border-zinc-800 text-center mb-8 max-w-sm w-full">
              <span className="text-xs text-zinc-500 block uppercase font-bold mb-1">Հաղթած գումարը՝</span>
              <span className="text-3xl font-black text-accent-green">15,000,000 ֏</span>
            </div>

            <button
              onClick={startGame}
              className="px-8 py-3.5 bg-accent-blue hover:bg-[#003d6d] text-white font-black rounded-xl shadow-lg flex justify-center items-center gap-2 cursor-pointer"
              id="restart-millionaire-btn"
            >
              <RotateCcw className="w-4 h-4" />
              Խաղալ նորից
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
