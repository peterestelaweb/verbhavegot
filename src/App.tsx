import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, Star, ArrowRight, Play, CheckCircle2, XCircle, Trophy, Sparkles, RefreshCcw, FlaskConical } from 'lucide-react';
import confetti from 'canvas-confetti';

type QuestionType = 'multiple-choice' | 'order-words';

interface Question {
  id: number;
  type: QuestionType;
  text: string;
  audioText: string;
  emoji: string;
  options?: string[];
  correctAnswer: string | string[];
}

interface Level {
  id: number;
  title: string;
  description: string;
  questions: Question[];
}

const LEVELS: Level[] = [
  {
    id: 1,
    title: "Level 1: Affirmative",
    description: "Listen and choose the correct sentence. (No contractions!)",
    questions: [
      {
        id: 11,
        type: 'multiple-choice',
        text: "Look at the alien!",
        audioText: "It has got two eyes.",
        emoji: "👽",
        options: ["It has got two eyes.", "It has got three eyes.", "It has got four eyes."],
        correctAnswer: "It has got two eyes."
      },
      {
        id: 12,
        type: 'multiple-choice',
        text: "Look at the vampire!",
        audioText: "He has got big teeth.",
        emoji: "🧛",
        options: ["He has got big teeth.", "He has got small teeth.", "He has got no teeth."],
        correctAnswer: "He has got big teeth."
      },
      {
        id: 13,
        type: 'multiple-choice',
        text: "Look at the robot!",
        audioText: "It has got a square head.",
        emoji: "🤖",
        options: ["It has got a square head.", "It has got a round head.", "It has got hair."],
        correctAnswer: "It has got a square head."
      }
    ]
  },
  {
    id: 2,
    title: "Level 2: Negative",
    description: "What is missing? Choose the correct negative sentence. (No contractions!)",
    questions: [
      {
        id: 21,
        type: 'multiple-choice',
        text: "Look at the ghost!",
        audioText: "It has not got legs.",
        emoji: "👻",
        options: ["It has not got arms.", "It has not got eyes.", "It has not got legs."],
        correctAnswer: "It has not got legs."
      },
      {
        id: 22,
        type: 'multiple-choice',
        text: "Look at the zombie!",
        audioText: "He has not got a hat.",
        emoji: "🧟",
        options: ["He has not got a hat.", "He has not got green skin.", "He has not got ears."],
        correctAnswer: "He has not got a hat."
      },
      {
        id: 23,
        type: 'multiple-choice',
        text: "Look at the bat!",
        audioText: "It has not got a tail.",
        emoji: "🦇",
        options: ["It has not got wings.", "It has not got a tail.", "It has not got ears."],
        correctAnswer: "It has not got a tail."
      }
    ]
  },
  {
    id: 3,
    title: "Level 3: Interrogative",
    description: "Order the words to make a question. (No contractions!)",
    questions: [
      {
        id: 31,
        type: 'order-words',
        text: "Make a question about the monster:",
        audioText: "Has the monster got horns?",
        emoji: "👹",
        options: ["Has", "the", "monster", "got", "horns", "?"],
        correctAnswer: ["Has", "the", "monster", "got", "horns", "?"]
      },
      {
        id: 32,
        type: 'order-words',
        text: "Make a question about the aliens:",
        audioText: "Have they got big eyes?",
        emoji: "👽👽",
        options: ["Have", "they", "got", "big", "eyes", "?"],
        correctAnswer: ["Have", "they", "got", "big", "eyes", "?"]
      },
      {
        id: 33,
        type: 'order-words',
        text: "Make a question about the witch:",
        audioText: "Has she got a hat?",
        emoji: "🧙‍♀️",
        options: ["Has", "she", "got", "a", "hat", "?"],
        correctAnswer: ["Has", "she", "got", "a", "hat", "?"]
      }
    ]
  },
  {
    id: 4,
    title: "Level 4: Short Answers",
    description: "Answer the questions! (Contractions allowed now!)",
    questions: [
      {
        id: 41,
        type: 'multiple-choice',
        text: "Has it got wings?",
        audioText: "Has it got wings? Yes, it has.",
        emoji: "🐉",
        options: ["Yes, it has.", "No, it hasn't.", "Yes, it have."],
        correctAnswer: "Yes, it has."
      },
      {
        id: 42,
        type: 'multiple-choice',
        text: "Has it got two horns?",
        audioText: "Has it got two horns? No, it hasn't.",
        emoji: "🦄",
        options: ["Yes, it has.", "No, it hasn't.", "No, it have not."],
        correctAnswer: "No, it hasn't."
      },
      {
        id: 43,
        type: 'multiple-choice',
        text: "Have they got hats?",
        audioText: "Have they got hats? Yes, they have.",
        emoji: "🧙‍♀️🧙‍♀️",
        options: ["Yes, they have.", "No, they haven't.", "Yes, they has."],
        correctAnswer: "Yes, they have."
      }
    ]
  },
  {
    id: 5,
    title: "Level 5: Final Quiz",
    description: "Choose the correct words to complete the sentences.",
    questions: [
      {
        id: 51,
        type: 'multiple-choice',
        text: "I _____ a friendly monster.",
        audioText: "I've got a friendly monster.",
        emoji: "👦👾",
        options: ["has got", "'ve got", "haven't"],
        correctAnswer: "'ve got"
      },
      {
        id: 52,
        type: 'multiple-choice',
        text: "She _____ a blue heart.",
        audioText: "She's got a blue heart.",
        emoji: "👧💙",
        options: ["'ve got", "'s got", "hasn't"],
        correctAnswer: "'s got"
      },
      {
        id: 53,
        type: 'multiple-choice',
        text: "We _____ any scary monsters.",
        audioText: "We haven't got any scary monsters.",
        emoji: "👨‍👩‍👧‍👦🚫👹",
        options: ["haven't got", "hasn't got", "'ve got"],
        correctAnswer: "haven't got"
      }
    ]
  },
  {
    id: 6,
    title: "Level 6: Boss Challenge",
    description: "Listen and choose the correct monster!",
    questions: [
      {
        id: 61,
        type: 'multiple-choice',
        text: "Which monster is it?",
        audioText: "I've got one eye and I am purple.",
        emoji: "❓",
        options: ["👁️", "👾", "🦇"],
        correctAnswer: "👾"
      },
      {
        id: 62,
        type: 'multiple-choice',
        text: "Which monster is it?",
        audioText: "He's got green skin and he hasn't got a nose.",
        emoji: "❓",
        options: ["🤡", "👽", "🤖"],
        correctAnswer: "👽"
      },
      {
        id: 63,
        type: 'multiple-choice',
        text: "Which monster is it?",
        audioText: "They've got wings and they've got fire.",
        emoji: "❓",
        options: ["🦖", "🦄", "🐉"],
        correctAnswer: "🐉"
      }
    ]
  }
];

type GameState = 'start' | 'playing' | 'level-complete' | 'game-over';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  const speak = (text: string) => {
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-GB';
        utterance.rate = 0.9;
        utterance.pitch = 1.1;
        window.speechSynthesis.speak(utterance);
      }
    } catch (error) {
      console.error("Speech synthesis error (likely iframe restriction):", error);
    }
  };

  const startGame = () => {
    setGameState('playing');
    setCurrentLevelIndex(0);
    setCurrentQuestionIndex(0);
    setScore(0);
    setFeedback(null);
    speak(LEVELS[0].title + ". " + LEVELS[0].description);
  };

  const handleCorrect = () => {
    setFeedback('correct');
    setScore(s => s + 10);
    speak("Excellent!");
    
    setTimeout(() => {
      setFeedback(null);
      advanceQuestion();
    }, 2000);
  };

  const handleIncorrect = () => {
    setFeedback('incorrect');
    speak("Oops! Try again.");
    
    setTimeout(() => {
      setFeedback(null);
    }, 2000);
  };

  const advanceQuestion = () => {
    const currentLevel = LEVELS[currentLevelIndex];
    if (currentQuestionIndex < currentLevel.questions.length - 1) {
      setCurrentQuestionIndex(i => i + 1);
    } else {
      setGameState('level-complete');
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      speak("Level complete! Great job!");
    }
  };

  const nextLevel = () => {
    if (currentLevelIndex < LEVELS.length - 1) {
      setCurrentLevelIndex(i => i + 1);
      setCurrentQuestionIndex(0);
      setGameState('playing');
      speak(LEVELS[currentLevelIndex + 1].title + ". " + LEVELS[currentLevelIndex + 1].description);
    } else {
      setGameState('game-over');
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.5 }
      });
      speak("Congratulations! You have completed the Monster Lab Adventure!");
    }
  };

  const currentLevel = LEVELS[currentLevelIndex];
  const currentQuestion = currentLevel?.questions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 font-sans text-white overflow-hidden flex flex-col">
      {/* Header */}
      <header className="p-4 flex justify-between items-center bg-black/20 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <FlaskConical className="w-8 h-8 text-green-400" />
          <h1 className="text-2xl font-bold tracking-tight hidden sm:block">The Monster Lab</h1>
        </div>
        <div className="flex items-center gap-4 bg-white/20 px-4 py-2 rounded-full font-bold text-xl">
          <Star className="w-6 h-6 text-yellow-300 fill-yellow-300" />
          <span>{score}</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {gameState === 'start' && (
            <motion.div
              key="start"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              className="bg-white/10 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl text-center max-w-2xl w-full border border-white/20"
            >
              <motion.div 
                animate={{ y: [0, -20, 0] }} 
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-8xl mb-6"
              >
                👾
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-yellow-300">
                Have Got Adventure
              </h2>
              <p className="text-xl md:text-2xl mb-8 text-purple-100">
                Join the Monster Lab and learn English!
              </p>
              <button
                onClick={startGame}
                className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-green-500 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600 hover:bg-green-600 hover:scale-105"
              >
                <Play className="w-6 h-6 mr-2 fill-current" />
                START GAME
              </button>
            </motion.div>
          )}

          {gameState === 'playing' && currentQuestion && (
            <motion.div
              key={`q-${currentQuestion.id}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-white/10 backdrop-blur-md p-6 md:p-10 rounded-3xl shadow-2xl w-full max-w-3xl border border-white/20 flex flex-col items-center"
            >
              <div className="w-full flex justify-between items-center mb-6">
                <span className="text-lg font-semibold text-purple-200">{currentLevel.title}</span>
                <span className="text-lg font-semibold bg-black/30 px-3 py-1 rounded-full">
                  {currentQuestionIndex + 1} / {currentLevel.questions.length}
                </span>
              </div>
              
              <p className="text-xl md:text-2xl font-medium mb-8 text-center text-purple-100">
                {currentLevel.description}
              </p>

              <div className="text-8xl mb-8 drop-shadow-2xl">
                {currentQuestion.emoji}
              </div>

              <div className="flex items-center gap-4 mb-8">
                <button 
                  onClick={() => speak(currentQuestion.audioText)}
                  className="p-4 bg-blue-500 hover:bg-blue-600 rounded-full transition-colors shadow-lg hover:scale-110"
                >
                  <Volume2 className="w-8 h-8 text-white" />
                </button>
                <h3 className="text-2xl md:text-3xl font-bold text-center">
                  {currentQuestion.text}
                </h3>
              </div>

              {currentQuestion.type === 'multiple-choice' && (
                <div className="grid grid-cols-1 md:grid-cols-1 gap-4 w-full">
                  {currentQuestion.options?.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        if (option === currentQuestion.correctAnswer) {
                          handleCorrect();
                        } else {
                          handleIncorrect();
                        }
                      }}
                      disabled={feedback !== null}
                      className={`p-4 md:p-6 text-xl md:text-2xl font-semibold rounded-2xl transition-all duration-200 shadow-md
                        ${feedback === 'correct' && option === currentQuestion.correctAnswer 
                          ? 'bg-green-500 scale-105' 
                          : feedback === 'incorrect' && option !== currentQuestion.correctAnswer
                            ? 'bg-white/20 opacity-50'
                            : 'bg-white/20 hover:bg-white/30 hover:scale-105'
                        }
                      `}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}

              {currentQuestion.type === 'order-words' && (
                <OrderWords 
                  options={currentQuestion.options || []} 
                  correctAnswer={currentQuestion.correctAnswer as string[]}
                  onCorrect={handleCorrect}
                  onIncorrect={handleIncorrect}
                  disabled={feedback !== null}
                />
              )}

              {/* Feedback Overlay */}
              <AnimatePresence>
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5, y: 50 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: -50 }}
                    className={`absolute inset-0 flex items-center justify-center rounded-3xl backdrop-blur-sm z-10
                      ${feedback === 'correct' ? 'bg-green-500/20' : 'bg-red-500/20'}
                    `}
                  >
                    {feedback === 'correct' ? (
                      <CheckCircle2 className="w-32 h-32 text-green-400 drop-shadow-lg" />
                    ) : (
                      <XCircle className="w-32 h-32 text-red-400 drop-shadow-lg" />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {gameState === 'level-complete' && (
            <motion.div
              key="level-complete"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              className="bg-white/10 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl text-center max-w-2xl w-full border border-white/20"
            >
              <Sparkles className="w-24 h-24 text-yellow-300 mx-auto mb-6" />
              <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">
                Level Complete!
              </h2>
              <p className="text-2xl mb-8 text-purple-100">
                You earned {score} points so far!
              </p>
              <button
                onClick={nextLevel}
                className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-blue-500 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 hover:bg-blue-600 hover:scale-105"
              >
                NEXT LEVEL
                <ArrowRight className="w-6 h-6 ml-2" />
              </button>
            </motion.div>
          )}

          {gameState === 'game-over' && (
            <motion.div
              key="game-over"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/10 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl text-center max-w-2xl w-full border border-white/20"
            >
              <Trophy className="w-32 h-32 text-yellow-400 mx-auto mb-6 drop-shadow-2xl" />
              <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">
                YOU WIN!
              </h2>
              <p className="text-3xl mb-8 text-white font-bold">
                Final Score: {score}
              </p>
              <button
                onClick={startGame}
                className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-purple-500 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-600 hover:bg-purple-600 hover:scale-105"
              >
                <RefreshCcw className="w-6 h-6 mr-2" />
                PLAY AGAIN
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

// Helper Component for Word Ordering
function OrderWords({ 
  options, 
  correctAnswer, 
  onCorrect, 
  onIncorrect,
  disabled 
}: { 
  options: string[], 
  correctAnswer: string[], 
  onCorrect: () => void, 
  onIncorrect: () => void,
  disabled: boolean
}) {
  // We need unique IDs for words because there might be duplicates
  const [availableWords, setAvailableWords] = useState<{id: string, text: string}[]>([]);
  const [selectedWords, setSelectedWords] = useState<{id: string, text: string}[]>([]);

  useEffect(() => {
    // Initialize with shuffled words
    const wordsWithIds = options.map((text, i) => ({ id: `word-${i}`, text }));
    setAvailableWords(wordsWithIds.sort(() => Math.random() - 0.5));
    setSelectedWords([]);
  }, [options]);

  const handleSelect = (word: {id: string, text: string}) => {
    if (disabled) return;
    setSelectedWords([...selectedWords, word]);
    setAvailableWords(availableWords.filter(w => w.id !== word.id));
  };

  const handleDeselect = (word: {id: string, text: string}) => {
    if (disabled) return;
    setAvailableWords([...availableWords, word]);
    setSelectedWords(selectedWords.filter(w => w.id !== word.id));
  };

  const checkAnswer = () => {
    if (disabled) return;
    const currentSentence = selectedWords.map(w => w.text).join(' ');
    const correctSentence = correctAnswer.join(' ');
    
    if (currentSentence === correctSentence) {
      onCorrect();
    } else {
      onIncorrect();
      // We don't auto-reset everything anymore, so the user can see their mistake
      // and click words to remove/fix them.
    }
  };

  const resetWords = () => {
    if (disabled) return;
    const wordsWithIds = options.map((text, i) => ({ id: `word-${i}`, text }));
    setAvailableWords(wordsWithIds.sort(() => Math.random() - 0.5));
    setSelectedWords([]);
  };

  return (
    <div className="w-full flex flex-col items-center gap-6">
      {/* Selected Words Area */}
      <div className="min-h-[100px] w-full bg-black/20 rounded-2xl p-4 flex flex-wrap gap-2 items-center justify-center border-2 border-dashed border-white/30 relative">
        <AnimatePresence>
          {selectedWords.map(word => (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              key={word.id}
              onClick={() => handleDeselect(word)}
              className="px-4 py-2 bg-blue-500 text-xl font-bold rounded-xl shadow-md hover:bg-blue-600 transition-colors border-b-4 border-blue-700 active:border-b-0 active:translate-y-1"
            >
              {word.text}
            </motion.button>
          ))}
        </AnimatePresence>
        {selectedWords.length === 0 && (
          <span className="text-white/50 text-xl text-center">Tap the words below to build the sentence!</span>
        )}
        
        {selectedWords.length > 0 && !disabled && (
          <button 
            onClick={resetWords}
            className="absolute -top-3 -right-3 p-2 bg-red-500 rounded-full shadow-lg hover:bg-red-600 transition-colors"
            title="Clear all"
          >
            <RefreshCcw className="w-5 h-5 text-white" />
          </button>
        )}
      </div>

      {/* Available Words Area */}
      <div className="flex flex-wrap gap-3 justify-center min-h-[60px]">
        <AnimatePresence>
          {availableWords.map(word => (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              key={word.id}
              onClick={() => handleSelect(word)}
              className="px-4 py-2 bg-white text-purple-600 text-xl font-bold rounded-xl shadow-md hover:bg-gray-100 transition-colors border-b-4 border-gray-300 active:border-b-0 active:translate-y-1"
            >
              {word.text}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        {selectedWords.length === options.length && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={checkAnswer}
            disabled={disabled}
            className="px-8 py-3 bg-green-500 text-white text-xl font-bold rounded-full shadow-lg hover:bg-green-600 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            Check Answer
          </motion.button>
        )}
      </div>
    </div>
  );
}

