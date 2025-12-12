import React, { useState } from 'react';
import { UserProfile } from '../types';
import { generateInterviewQuestion, evaluateInterviewAnswer, InterviewQuestion, InterviewFeedback } from '../services/geminiService';
import { BrainCircuit, Mic, Send, RefreshCw, Trophy, Star, ChevronRight, Play } from 'lucide-react';

interface InterviewPrepProps {
  user: UserProfile;
}

const InterviewPrep: React.FC<InterviewPrepProps> = ({ user }) => {
  const [gameState, setGameState] = useState<'setup' | 'question' | 'feedback'>('setup');
  const [targetRole, setTargetRole] = useState('');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [loading, setLoading] = useState(false);
  
  const [currentQuestion, setCurrentQuestion] = useState<InterviewQuestion | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<InterviewFeedback | null>(null);

  const startSession = async () => {
    if (!targetRole) return;
    setLoading(true);
    try {
      const q = await generateInterviewQuestion(targetRole, difficulty);
      setCurrentQuestion(q);
      setGameState('question');
      setUserAnswer('');
      setFeedback(null);
    } catch (e) {
      alert("Failed to start session. Check API key.");
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!currentQuestion || !userAnswer) return;
    setLoading(true);
    try {
      const fb = await evaluateInterviewAnswer(currentQuestion.question, userAnswer);
      setFeedback(fb);
      setGameState('feedback');
    } catch (e) {
      alert("Error evaluating answer.");
    } finally {
      setLoading(false);
    }
  };

  const nextQuestion = () => {
    startSession();
  };

  return (
    <div className="min-h-screen bg-beige-50 dark:bg-navy-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200 flex justify-center">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-navy-900 dark:text-white flex items-center justify-center">
            <BrainCircuit className="w-8 h-8 mr-3 text-accent-gold" />
            Interview Coach AI
          </h1>
          <p className="mt-2 text-navy-600 dark:text-navy-300">Practice your answers in a fun, pressure-free environment.</p>
        </div>

        {/* SETUP SCREEN */}
        {gameState === 'setup' && (
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-xl p-8 border border-beige-200 dark:border-navy-800 max-w-lg mx-auto transform transition-all hover:scale-105 duration-300">
            <h2 className="text-xl font-bold text-navy-800 dark:text-white mb-6">Ready to practice?</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-navy-700 dark:text-navy-200 mb-1">Target Job Role</label>
                <input
                  type="text"
                  placeholder="e.g. Graphic Designer, Typist, Lecturer"
                  className="w-full border border-beige-300 dark:border-navy-700 rounded-lg p-3 bg-beige-50 dark:bg-navy-950 dark:text-white focus:ring-2 focus:ring-navy-500 outline-none transition-colors"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-navy-700 dark:text-navy-200 mb-1">Difficulty</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Easy', 'Medium', 'Hard'].map((d) => (
                    <button
                      key={d}
                      onClick={() => setDifficulty(d as any)}
                      className={`py-2 rounded-lg text-sm font-medium border ${
                        difficulty === d
                          ? 'bg-navy-900 dark:bg-navy-700 text-white border-transparent'
                          : 'bg-white dark:bg-navy-900 text-navy-700 dark:text-navy-300 border-beige-300 dark:border-navy-700 hover:bg-beige-100 dark:hover:bg-navy-800'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={startSession}
                disabled={!targetRole || loading}
                className="w-full mt-4 bg-accent-gold hover:bg-yellow-700 text-white font-bold py-3 rounded-lg flex items-center justify-center transition-colors disabled:opacity-50"
              >
                {loading ? <RefreshCw className="animate-spin w-5 h-5" /> : <Play className="w-5 h-5 mr-2" />}
                Start Challenge
              </button>
            </div>
          </div>
        )}

        {/* QUESTION & ANSWER SCREEN */}
        {(gameState === 'question' || gameState === 'feedback') && currentQuestion && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left: The AI Interviewer */}
            <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-lg border border-beige-200 dark:border-navy-800 p-6 flex flex-col justify-between h-[500px]">
              <div>
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-navy-100 dark:bg-navy-800 flex items-center justify-center mr-3">
                    <BrainCircuit className="w-6 h-6 text-navy-700 dark:text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy-900 dark:text-white">Interviewer AI</h3>
                    <p className="text-xs text-navy-500 dark:text-navy-400">Asking about {targetRole}</p>
                  </div>
                </div>
                
                <div className="bg-navy-50 dark:bg-navy-800 rounded-br-2xl rounded-tr-2xl rounded-bl-2xl p-5 mb-4 animate-fade-in relative">
                   <div className="absolute -left-2 top-0 w-4 h-4 bg-navy-50 dark:bg-navy-800 transform rotate-45" />
                   <p className="text-lg font-medium text-navy-800 dark:text-white leading-relaxed">
                     "{currentQuestion.question}"
                   </p>
                </div>
                
                <div className="flex items-start space-x-2 text-sm text-navy-600 dark:text-navy-300 bg-beige-50 dark:bg-navy-950 p-3 rounded-lg">
                  <span className="font-bold text-accent-gold">Hint:</span>
                  <span>{currentQuestion.context}</span>
                </div>
              </div>

              {gameState === 'feedback' && feedback && (
                <div className="mt-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-green-800 dark:text-green-300 flex items-center">
                      <Trophy className="w-4 h-4 mr-2" />
                      Score: {feedback.score}/100
                    </h4>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`w-4 h-4 ${s <= Math.round(feedback.score / 20) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-green-900 dark:text-green-100 mb-2">{feedback.feedback}</p>
                  
                  <div className="mt-3 pt-3 border-t border-green-200 dark:border-green-800">
                     <p className="text-xs font-bold text-green-700 dark:text-green-400 uppercase">Better Answer Example:</p>
                     <p className="text-xs text-green-800 dark:text-green-200 italic mt-1">"{feedback.improvedAnswer}"</p>
                  </div>
                </div>
              )}
            </div>

            {/* Right: User Input */}
            <div className="flex flex-col h-[500px]">
              <div className="flex-grow bg-white dark:bg-navy-900 rounded-2xl shadow-lg border border-beige-200 dark:border-navy-800 p-6 flex flex-col">
                <h3 className="font-bold text-navy-900 dark:text-white mb-4">Your Answer</h3>
                
                <textarea
                  className="flex-grow w-full p-4 rounded-xl bg-beige-50 dark:bg-navy-950 dark:text-white border-2 border-transparent focus:border-navy-500 outline-none resize-none transition-all placeholder-navy-300"
                  placeholder="Type your answer here... (Take your time!)"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  disabled={gameState === 'feedback'}
                />
                
                <div className="mt-4 flex justify-between items-center">
                  <button className="p-3 rounded-full bg-beige-100 dark:bg-navy-800 text-navy-600 dark:text-navy-300 hover:bg-beige-200 dark:hover:bg-navy-700 transition-colors">
                    <Mic className="w-5 h-5" />
                  </button>
                  
                  {gameState === 'question' ? (
                    <button 
                      onClick={submitAnswer}
                      disabled={!userAnswer || loading}
                      className="flex items-center px-6 py-3 bg-navy-900 dark:bg-navy-700 text-white rounded-xl font-bold hover:bg-navy-800 dark:hover:bg-navy-600 transition-all disabled:opacity-50"
                    >
                      {loading ? 'Evaluating...' : 'Submit Answer'}
                      <Send className="w-4 h-4 ml-2" />
                    </button>
                  ) : (
                    <button 
                      onClick={nextQuestion}
                      className="flex items-center px-6 py-3 bg-accent-gold text-white rounded-xl font-bold hover:bg-yellow-700 transition-all shadow-lg animate-pulse"
                    >
                      Next Challenge
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </button>
                  )}
                </div>
              </div>
              
              {gameState === 'feedback' && (
                 <div className="mt-4 text-center">
                   <button onClick={() => setGameState('setup')} className="text-sm text-navy-500 hover:text-navy-700 dark:text-navy-400 dark:hover:text-white underline">
                     End Session
                   </button>
                 </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InterviewPrep;