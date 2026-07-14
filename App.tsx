import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  Award,
  Zap,
  Trophy,
  MessageSquare,
  AlertCircle,
  Sun,
  Moon,
  RefreshCw,
  Star,
  Layers,
  HelpCircle,
  FileText,
  LayoutList,
  CheckCircle2,
  Menu,
  X,
  Languages,
  ArrowRight
} from "lucide-react";
import { getFromLocalStorage, saveToLocalStorage } from "./utils";
import CardSection from "./CardSection";
import QuizSection from "./QuizSection";
import MatchPairsSection from "./MatchPairsSection";
import OddWordSection from "./OddWordSection";
import FillBlankSection from "./FillBlankSection";
import ArrangeSentenceSection from "./ArrangeSentenceSection";
import ConjugationSection from "./ConjugationSection";
import SpeedGameSection from "./SpeedGameSection";
import MillionaireSection from "./MillionaireSection";
import DialogueSection from "./DialogueSection";
import MistakesSection from "./MistakesSection";

export default function App() {
  const [activeSection, setActiveSection] = useState<number>(1);
  const [score, setScore] = useState<number>(0);
  const [knownVerbs, setKnownVerbs] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState<string[]>([]);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [showResetModal, setShowResetModal] = useState<boolean>(false);

  // Load state from local storage on mount
  useEffect(() => {
    setScore(getFromLocalStorage<number>("sp_app_score", 0));
    setKnownVerbs(getFromLocalStorage<string[]>("sp_app_known_verbs", []));
    setMistakes(getFromLocalStorage<string[]>("sp_app_mistakes", []));
    
    const savedTheme = getFromLocalStorage<"light" | "dark">("sp_app_theme", "light");
    setTheme(savedTheme);
  }, []);

  // Sync theme with HTML elements
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    saveToLocalStorage("sp_app_theme", theme);
  }, [theme]);

  // Score action
  const handleAddScore = (points: number) => {
    setScore((prev) => {
      const newScore = prev + points;
      saveToLocalStorage("sp_app_score", newScore);
      return newScore;
    });
  };

  // Toggle known state
  const handleToggleKnown = (verb: string) => {
    setKnownVerbs((prev) => {
      let next: string[];
      if (prev.includes(verb)) {
        next = prev.filter((v) => v !== verb);
      } else {
        next = [...prev, verb];
      }
      saveToLocalStorage("sp_app_known_verbs", next);
      return next;
    });
  };

  // Add mistake
  const handleAddMistake = (verb: string) => {
    setMistakes((prev) => {
      if (prev.some((m) => m.toLowerCase() === verb.toLowerCase())) return prev;
      const next = [...prev, verb];
      saveToLocalStorage("sp_app_mistakes", next);
      return next;
    });
  };

  // Remove mistake
  const handleRemoveMistake = (verb: string) => {
    setMistakes((prev) => {
      const next = prev.filter((m) => m.toLowerCase() !== verb.toLowerCase());
      saveToLocalStorage("sp_app_mistakes", next);
      return next;
    });
  };

  // Clear all mistakes
  const handleClearAllMistakes = () => {
    setMistakes([]);
    saveToLocalStorage("sp_app_mistakes", []);
  };

  // Reset entire application progress
  const handleResetProgress = () => {
    setScore(0);
    setKnownVerbs([]);
    setMistakes([]);
    localStorage.removeItem("sp_app_score");
    localStorage.removeItem("sp_app_known_verbs");
    localStorage.removeItem("sp_app_mistakes");
    localStorage.removeItem("speed_game_high_score");
    setShowResetModal(false);
  };

  // Sections definitions
  const sections = [
    { id: 1, name: "Բայի քարտեր", desc: "Verbos en tarjetas", icon: BookOpen },
    { id: 2, name: "Ընտրիր թարգմանությունը", desc: "Español ➔ Armerio", icon: LayoutList },
    { id: 3, name: "Թարգմանիր իսպաներեն", desc: "Armerio ➔ Español", icon: Languages },
    { id: 4, name: "Միացրու զույգերը", desc: "Unir parejas", icon: Layers },
    { id: 5, name: "Գտիր ավելորդ բառը", desc: "Palabra intrusa", icon: HelpCircle },
    { id: 6, name: "Լրացրու բացթողումը", desc: "Completar frase", icon: FileText },
    { id: 7, name: "Կազմիր նախադասություն", desc: "Ordenar palabras", icon: ArrowRight },
    { id: 8, name: "Բայերի խոնարհում", desc: "Conjugación verbal", icon: CheckCircle2 },
    { id: 9, name: "Արագության խաղ", desc: "Juego de velocidad", icon: Zap },
    { id: 10, name: "Միլիոնատեր խաղ", desc: "¿Quién quiere ser millonario?", icon: Trophy },
    { id: 11, name: "Երկխոսություն", desc: "Diálogos con huecos", icon: MessageSquare },
    { id: 12, name: "Կրկնել սխալները", desc: "Repetir errores", icon: AlertCircle, count: mistakes.length },
  ];

  const renderActiveSection = () => {
    switch (activeSection) {
      case 1:
        return (
          <CardSection
            knownVerbs={knownVerbs}
            onToggleKnown={handleToggleKnown}
            onAddMistake={handleAddMistake}
          />
        );
      case 2:
        return (
          <QuizSection
            mode="es-to-hy"
            onAddScore={handleAddScore}
            onAddMistake={handleAddMistake}
          />
        );
      case 3:
        return (
          <QuizSection
            mode="hy-to-es"
            onAddScore={handleAddScore}
            onAddMistake={handleAddMistake}
          />
        );
      case 4:
        return (
          <MatchPairsSection
            onAddScore={handleAddScore}
            onAddMistake={handleAddMistake}
          />
        );
      case 5:
        return (
          <OddWordSection
            onAddScore={handleAddScore}
            onAddMistake={handleAddMistake}
          />
        );
      case 6:
        return (
          <FillBlankSection
            onAddScore={handleAddScore}
            onAddMistake={handleAddMistake}
          />
        );
      case 7:
        return (
          <ArrangeSentenceSection
            onAddScore={handleAddScore}
            onAddMistake={handleAddMistake}
          />
        );
      case 8:
        return (
          <ConjugationSection
            onAddScore={handleAddScore}
            onAddMistake={handleAddMistake}
          />
        );
      case 9:
        return (
          <SpeedGameSection
            onAddScore={handleAddScore}
            onAddMistake={handleAddMistake}
          />
        );
      case 10:
        return (
          <MillionaireSection
            onAddScore={handleAddScore}
            onAddMistake={handleAddMistake}
          />
        );
      case 11:
        return (
          <DialogueSection
            onAddScore={handleAddScore}
            onAddMistake={handleAddMistake}
          />
        );
      case 12:
        return (
          <MistakesSection
            mistakes={mistakes}
            onRemoveMistake={handleRemoveMistake}
            onClearAllMistakes={handleClearAllMistakes}
            onAddScore={handleAddScore}
          />
        );
      default:
        return <div>Ընտրեք բաժինը</div>;
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary dark:bg-[#0b1b2d] text-text-dark dark:text-[#ecf2f8] flex flex-col font-sans transition-colors duration-200">
      
      {/* Top Banner / Nav header */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#112240]/90 backdrop-blur-md border-b border-gray-200/50 dark:border-[#233554] px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 text-zinc-600 hover:text-accent-orange dark:text-zinc-300 dark:hover:text-accent-orange rounded-xl hover:bg-gray-100 dark:hover:bg-zinc-800 transition-all md:hidden"
            id="toggle-menu-btn"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-accent-orange flex items-center justify-center text-white font-black text-xl shadow-md">
              E
            </div>
            <div>
              <h1 className="text-md sm:text-lg font-black tracking-tight leading-none text-accent-blue dark:text-white">
                Սովորիր իսպաներեն բայերը
              </h1>
              <p className="text-[10px] sm:text-xs font-semibold text-accent-orange tracking-wide font-mono mt-0.5">
                Aprende verbos en español
              </p>
            </div>
          </div>
        </div>

        {/* User Stats Bar */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-4 py-1.5 bg-white dark:bg-[#112240] border border-gray-200/40 dark:border-[#233554] rounded-full text-xs sm:text-sm font-black text-text-dark dark:text-white shadow-sm">
            <Star className="w-4 h-4 fill-accent-orange text-accent-orange" />
            <span>{score} միավոր</span>
          </div>

          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="p-2 rounded-xl bg-white dark:bg-[#112240] border border-gray-200/40 dark:border-[#233554] text-text-dark dark:text-zinc-300 hover:text-accent-orange dark:hover:text-accent-orange transition-all cursor-pointer shadow-sm"
            id="theme-switch-btn"
            title="Փոխել թեման"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setShowResetModal(true)}
            className="hidden sm:flex items-center gap-1 px-3 py-2 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-900/30 text-rose-600 dark:text-rose-400 font-bold text-xs rounded-xl transition-all cursor-pointer"
            id="reset-all-btn"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Սկսել նորից
          </button>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="flex-1 flex relative">
        
        {/* Navigation Sidebar Drawer */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-72 bg-accent-blue dark:bg-[#0f1d3a] border-r border-[#003d6d] dark:border-[#1c2d52] p-6 flex flex-col justify-between transform transition-transform duration-300 md:translate-x-0 md:static ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          id="app-sidebar"
        >
          <div className="space-y-6">
            <div className="flex justify-between items-center md:hidden">
              <span className="text-xs font-black uppercase text-white/60 tracking-wider">Մենյու</span>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 text-white/80 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Title */}
            <div>
              <h3 className="text-xs font-black uppercase text-white/60 dark:text-gray-400 tracking-wider mb-4">
                Ուսումնական բաժիններ
              </h3>
              
              <div className="space-y-1.5 max-h-[70vh] overflow-y-auto pr-1">
                {sections.map((section) => {
                  const Icon = section.icon;
                  const isActive = activeSection === section.id;
                  
                  return (
                    <button
                      key={section.id}
                      onClick={() => {
                        setActiveSection(section.id);
                        setSidebarOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-3 rounded-2xl transition-all text-left group ${
                        isActive
                          ? "bg-white/20 text-white font-extrabold shadow-md shadow-black/5 scale-[1.01]"
                          : "hover:bg-white/10 text-white/95"
                      }`}
                      id={`sidebar-sec-${section.id}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl transition-colors ${
                          isActive
                            ? "bg-white/15 text-white"
                            : "bg-white/10 text-white/90 group-hover:text-white"
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-black tracking-tight leading-tight">{section.name}</p>
                          <p className={`text-[10px] font-medium leading-none mt-0.5 ${
                            isActive ? "text-white/80" : "text-white/60"
                          }`}>
                            {section.desc}
                          </p>
                        </div>
                      </div>

                      {section.count !== undefined && section.count > 0 && (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                          isActive
                            ? "bg-accent-orange text-white"
                            : "bg-accent-orange text-white"
                        }`}>
                          {section.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 block sm:hidden">
            <button
              onClick={() => {
                setShowResetModal(true);
                setSidebarOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 p-3 bg-rose-500/20 hover:bg-rose-500/30 text-white font-black text-sm rounded-2xl transition-all cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Սկսել նորից
            </button>
          </div>
        </aside>

        {/* Sidebar Overlay on mobile */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-zinc-950/40 backdrop-blur-xs md:hidden"
          />
        )}

        {/* Main Content Pane */}
        <main className="flex-1 p-4 sm:p-8 flex flex-col items-center justify-center overflow-x-hidden min-h-[calc(100vh-80px)]">
          <div className="w-full max-w-4xl">
            {renderActiveSection()}
          </div>
        </main>
      </div>

      {/* Confirmation Modal for Reset progress */}
      <AnimatePresence>
        {showResetModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowResetModal(false)}
              className="fixed inset-0 bg-zinc-950/60 backdrop-blur-xs"
            />
            
            {/* Dialog Content */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl p-6 shadow-2xl relative z-10 w-full max-w-md text-center"
              id="reset-confirm-modal"
            >
              <div className="w-12 h-12 bg-rose-100 dark:bg-rose-950/30 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-zinc-900 dark:text-white mb-2">
                Սկսե՞լ ամբողջը նորից
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6 leading-relaxed">
                Այս գործողությունը կզրոյացնի ձեր ընթացիկ բոլոր միավորները, սովորած բայերը և պահպանված սխալները։ Դուք չեք կարողանա հետ վերադարձնել այս տվյալները։
              </p>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowResetModal(false)}
                  className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 font-bold text-sm rounded-xl transition-all cursor-pointer"
                >
                  Չեղարկել
                </button>
                <button
                  onClick={handleResetProgress}
                  className="flex-1 py-3 bg-rose-500 hover:bg-rose-600 text-white font-black text-sm rounded-xl shadow-md transition-all cursor-pointer"
                  id="confirm-reset-btn"
                >
                  Այո, ջնջել
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
