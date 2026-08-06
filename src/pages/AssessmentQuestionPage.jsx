import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { assessmentQuestions } from '../data/assessmentQuestions';

const imgFrame49 = "http://localhost:3845/assets/cbac0c2376fdf74c9a45fcd5843c830123e8e1df.png";
const imgFluentTextGrammarCheckmark24Regular = "http://localhost:3845/assets/31b738e82d2e003ca0ac7c172901b287122e25fd.svg";

const AssessmentQuestionPage = () => {
  const navigate = useNavigate();
  
  const [hasStarted, setHasStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = assessmentQuestions[currentIndex];

  const handleNext = () => {
    // Check answer
    if (selectedOption === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
    
    // Move next
    if (currentIndex < assessmentQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setSelectedOption(null); // Simple implementation, normally would remember answer
    }
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-top-left flex flex-col items-center relative w-full pt-32 pb-24"
      style={{ backgroundImage: `url("${imgFrame49}")` }}
    >
      {/* Floating Header */}
      <div className="absolute top-[28px] left-1/2 -translate-x-1/2 backdrop-blur-[5px] bg-[rgba(255,255,255,0.1)] flex justify-between items-center px-[24px] py-[16px] rounded-[50px] w-full max-w-[1248px] z-10 shadow-sm border border-white/20">
        <div className="flex flex-col items-center">
          <h2 className="bg-clip-text bg-gradient-to-r font-amsterdam from-brand-primary leading-none text-[20px] text-transparent to-brand-primary/50">
            SARAH SAFAA
          </h2>
          <p className="font-sans leading-[normal] text-brand-primary text-[9.5px] text-center font-medium">
            C-suite English Mentor
          </p>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="bg-[rgba(250,248,246,0.95)] backdrop-blur-md rounded-[32px] shadow-2xl w-full max-w-[1440px] min-h-[777px] relative z-10 mx-6 flex flex-col items-center justify-center p-8">
        
        <AnimatePresence mode="wait">
          {!hasStarted ? (
            <motion.div 
              key="start"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="backdrop-blur-[5px] bg-[rgba(255,255,255,0.8)] h-[535px] w-full max-w-[1248px] overflow-clip relative rounded-[16px] shadow-[0px_0px_4px_0px_#003a8f] flex items-center justify-center"
            >
              <div className="absolute left-[-47px] size-[500px] top-[-32px] opacity-10 pointer-events-none">
                <img src={imgFluentTextGrammarCheckmark24Regular} alt="" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col items-center gap-[25px] text-[#003a8f] font-sans font-medium text-center relative z-10">
                <div className="flex flex-col items-center">
                  <p className="text-[64px] leading-[1.2]">First</p>
                  <p className="text-[64px] leading-[1.2]">C-Suite Grammar Questions</p>
                </div>
                <p className="text-[32px] opacity-80 mt-4">10 questions</p>
                
                <motion.button 
                  onClick={() => setHasStarted(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-12 bg-brand-primary text-brand-light font-sans font-medium text-[24px] px-[48px] py-[16px] rounded-[100px] shadow-lg hover:bg-opacity-90 transition-all cursor-pointer z-50"
                >
                  Start Section
                </motion.button>
              </div>
            </motion.div>
          ) : isFinished ? (
            <motion.div 
              key="finish"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-8 text-center"
            >
              <div className="size-32 bg-brand-primary rounded-full flex items-center justify-center text-white text-4xl mb-6 shadow-xl">
                {score}/10
              </div>
              <h2 className="text-5xl font-sans font-medium text-brand-primary">Assessment Complete!</h2>
              <p className="text-xl text-brand-primary/80 max-w-2xl font-medium">
                Thank you for completing the C-Suite Grammar Assessment. Your results indicate your current mastery of high-level business English grammar.
              </p>
              <motion.button 
                onClick={() => navigate('/learning-hub')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 bg-brand-primary text-brand-light font-sans font-medium text-[24px] px-[48px] py-[16px] rounded-[100px] shadow-lg hover:bg-opacity-90 transition-all"
              >
                Continue to Learning Hub
              </motion.button>
            </motion.div>
          ) : (
            <motion.div 
              key="question"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex flex-col w-full max-w-[1248px] relative h-full pt-16"
            >
              {/* Progress text */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 text-brand-primary text-[40px] font-sans font-medium">
                {currentIndex + 1}/10
              </div>

              {/* Question Card */}
              <div className="backdrop-blur-[5px] bg-[rgba(250,248,246,0.95)] min-h-[535px] w-full overflow-clip relative rounded-[16px] shadow-[0px_0px_4px_0px_#003a8f] mt-16 p-8 md:p-12 flex flex-col">
                <div className="absolute left-[-47px] size-[500px] top-[-32px] opacity-[0.03] pointer-events-none">
                  <img src={imgFluentTextGrammarCheckmark24Regular} alt="" className="w-full h-full object-contain" />
                </div>
                
                <div className="relative z-10 flex flex-col flex-grow">
                  <h3 className="font-sans font-medium text-brand-primary text-[24px] mb-8 leading-[1.6]">
                    <span className="mr-4">{currentIndex + 1}.</span> 
                    {currentQuestion.text}
                  </h3>
                  
                  <div className="flex flex-col gap-4 mt-auto">
                    {currentQuestion.options.map((option, idx) => {
                      const isSelected = selectedOption === idx;
                      const letters = ['A', 'B', 'C', 'D'];
                      return (
                        <button
                          key={idx}
                          onClick={() => setSelectedOption(idx)}
                          className={`
                            h-[87px] px-[24px] rounded-[16px] flex items-center text-left font-sans text-[20px] transition-all shadow-[0px_0px_4px_0px_#003a8f]
                            ${isSelected 
                              ? 'bg-brand-primary text-white scale-[1.02] shadow-[0px_4px_12px_rgba(0,58,143,0.3)]' 
                              : 'bg-white text-brand-primary hover:bg-gray-50'
                            }
                          `}
                        >
                          <span className="font-medium">{letters[idx]}. {option}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between items-center mt-12 mb-8">
                {currentIndex > 0 ? (
                  <button 
                    onClick={handlePrevious}
                    className="border-2 border-brand-primary text-brand-primary h-[56px] px-[24px] rounded-[100px] font-sans font-medium text-[18px] w-[342px] hover:bg-brand-primary/5 transition-colors"
                  >
                    Previous question
                  </button>
                ) : <div className="w-[342px]" />}
                
                <button 
                  onClick={handleNext}
                  disabled={selectedOption === null}
                  className={`
                    h-[56px] px-[24px] rounded-[100px] font-sans font-medium text-[18px] w-[342px] transition-colors
                    ${selectedOption !== null 
                      ? 'bg-brand-primary text-brand-light hover:bg-opacity-90' 
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }
                  `}
                >
                  {currentIndex === assessmentQuestions.length - 1 ? 'Finish Assessment' : 'Next question'}
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AssessmentQuestionPage;
