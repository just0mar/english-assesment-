import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const imgVector = "http://localhost:3845/assets/232d57a1730592ded714dcb8b519a345a621ec4a.svg";
const imgBackground = "http://localhost:3845/assets/fc45b9d075056aacb8dd4d4407f8d488e9757f7d.svg";
const imgFront = "http://localhost:3845/assets/49f3b7cd17b9bea54d732f367f21d203460750e0.svg";
const imgDesktop1 = "http://localhost:3845/assets/44111eb8d7cb9706f9b2c68ebd952b50f2a00749.png";
const imgGroup = "http://localhost:3845/assets/5947db4bad10802fb4fa6c0f3a1926f1c7b90508.svg";
const imgGroup1 = "http://localhost:3845/assets/2364b7ca2a1408c118df9d21f705d56f2faf1007.svg";
const imgFa7SolidArrowsSpin = "http://localhost:3845/assets/a86491eb537f6e05bc09073aea91d1507df4a04a.svg";
const imgGroup2 = "http://localhost:3845/assets/c3ed5ff990898131008fcf214373eae1a2e74110.svg";
const imgLucideCoffee = "http://localhost:3845/assets/66687a951c538f085142b49508d4d4b929366213.svg";
const imgUilBagAlt = "http://localhost:3845/assets/f517a97f76f134760e8060c979f430ce273b6635.svg";
const imgGroup3 = "http://localhost:3845/assets/77e8a1a6a35379e495b9f38257b2b75754f45bfc.svg";
const imgMaterialSymbolsLockOutline = "http://localhost:3845/assets/5b7cbe854709c678eb02791844c7ca583e00d068.svg";

const LearningHubPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center relative w-full bg-brand-light pb-24">
      {/* Hero Section */}
      <div className="h-[378px] overflow-clip relative shrink-0 w-full">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover h-full w-full" src={imgDesktop1} />
          <div className="absolute bg-gradient-to-b from-[rgba(110,31,50,0.8)] inset-0 to-[rgba(160,158,156,0.01)]" />
        </div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-sans font-medium leading-[1.6] text-brand-light text-[56px] text-center drop-shadow-lg"
          >
            Learning Hub
          </motion.h1>
        </div>

        {/* Floating Header */}
        <div className="absolute top-[20px] left-1/2 -translate-x-1/2 backdrop-blur-[5px] bg-[rgba(0,0,0,0.35)] flex justify-between items-center px-[24px] py-[16px] rounded-[50px] w-full max-w-[1248px] z-10">
          <div className="flex flex-col items-center">
            <h2 className="bg-clip-text bg-gradient-to-r font-handwriting from-brand-pink leading-none text-[20px] text-transparent to-brand-light">
              SARAH SAFAA
            </h2>
            <p className="font-sans leading-[normal] text-brand-light text-[9.5px] text-center">
              C-suite English Mentor
            </p>
          </div>
          <div className="flex items-center gap-[32px] text-[18px] text-white">
            <Link to="/" className="font-sans hover:text-brand-pink transition-colors">Home</Link>
            <Link to="/assessment/register" className="font-sans hover:text-brand-pink transition-colors">Executive Audit</Link>
            <Link to="/assessment/register" className="font-sans hover:text-brand-pink transition-colors">Assessment</Link>
            <Link to="/learning-hub" className="font-sans font-bold underline decoration-solid underline-offset-4 text-brand-pink">Learning Hub</Link>
            <Link to="/" className="font-sans hover:text-brand-pink transition-colors">Overview</Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1248px] w-full mt-[-60px] z-10 flex flex-col gap-12 px-6">
        
        {/* Interactive Lessons Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[rgba(255,255,255,0.95)] overflow-clip relative rounded-[16px] shadow-[0px_0px_10px_0px_rgba(110,31,50,0.1)] w-full p-10 flex flex-col md:flex-row items-center justify-between"
        >
          <div className="flex flex-col gap-[32px] items-start w-full md:w-1/2">
            <h3 className="font-sans font-medium text-[#6e1f32] text-[32px]">
              Present simple
            </h3>
            <div className="bg-[rgba(235,155,175,0.2)] p-6 rounded-[16px] w-full">
              <p className="font-sans font-bold text-[#6e1f32] text-[24px]">Current</p>
              <p className="font-sans font-medium text-[18px] text-black">Negative Form</p>
            </div>
            <div className="flex items-center justify-between w-full">
              <button 
                onClick={() => navigate('/assessment/register')}
                className="bg-[#6e1f32] text-brand-light font-sans font-medium text-[18px] px-[24px] py-[16px] rounded-[100px] hover:bg-opacity-90 transition-all"
              >
                Continue Interacting
              </button>
              <button className="flex items-center gap-[16px] text-[#6e1f32] hover:text-brand-primary transition-colors">
                <span className="font-sans font-medium text-[18px]">See topic content</span>
                <img src={imgVector} alt="arrow" className="w-[8px]" />
              </button>
            </div>
          </div>
          
          <div className="relative size-[200px] flex items-center justify-center mt-8 md:mt-0">
            <img src={imgBackground} alt="progress bg" className="absolute w-full h-full" />
            <img src={imgFront} alt="progress fg" className="absolute w-full h-full rotate-90" />
            <p className="font-sans font-black text-[#6e1f32] text-[31px] relative z-10">
              78.6%
            </p>
          </div>
        </motion.div>

        {/* B. Challenges */}
        <div className="flex flex-col gap-10 mt-10">
          <div className="flex flex-col gap-2 items-center text-center">
            <h2 className="font-sans font-medium text-[#6e1f32] text-[32px]">B. Challenges</h2>
            <h3 className="font-sans font-medium text-[#6e1f32] text-[40px]">Conversation for connection</h3>
            <h4 className="font-sans font-medium text-[#6e1f32] text-[24px]">A. Executive Scenarios</h4>
          </div>

          {/* Scenario Cards Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {[
              { title: "Starting the conversation", icon: imgGroup1, desc: "Master the art of the executive introduction. Learn to command attention from the first interaction, establish immediate credibility.", btn: "Start Conversation" },
              { title: "Keep it going", icon: imgFa7SolidArrowsSpin, desc: "Navigate complex dialogues with fluid confidence. Develop the linguistic agility to steer negotiations, handle unexpected objections gracefully.", btn: "Keep it going" },
              { title: "Ending it naturally", icon: imgGroup2, desc: "Close your business interactions with absolute authority. Discover how to summarize key takeaways seamlessly, secure clear commitments.", btn: "End your conversation" }
            ].map((scenario, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-[16px] shadow-[0px_0px_5px_0px_rgba(110,31,50,0.2)] p-8 flex flex-col items-center text-center justify-between min-h-[400px]"
              >
                <div className="flex flex-col items-center gap-6">
                  <div className="size-[56px] bg-[rgba(110,31,50,0.05)] rounded-full flex items-center justify-center p-3">
                    <img src={scenario.icon} alt="" className="w-full h-full object-contain" />
                  </div>
                  <h3 className="font-sans font-medium text-[#6e1f32] text-[24px]">{scenario.title}</h3>
                  <p className="font-sans text-[16px] text-gray-700">{scenario.desc}</p>
                </div>
                <button 
                  onClick={() => navigate('/assessment/register')}
                  className="w-full bg-[#6e1f32] text-brand-light font-sans font-medium py-[16px] rounded-[100px] mt-8 hover:bg-opacity-90 transition-all"
                >
                  {scenario.btn}
                </button>
              </motion.div>
            ))}
          </div>

          {/* Scenario Cards Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-8">
            {[
              { title: "Coffee Station", partner: "David (Creative director)", desc: "Casual Professional Event", diff: "Easy", diffColor: "bg-[#9feca4]", icon: imgLucideCoffee },
              { title: "The Executive Lobby", partner: "Micheal (Senior Executive)", desc: "High Stakes client Meeting", diff: "Medium", diffColor: "bg-[#ebe188]", icon: imgUilBagAlt },
              { title: "The Speaker’s Language", partner: "Dr. Avery (Keynote Speaker)", desc: "Vip Afterparty Event", diff: "Hard", diffColor: "bg-[#ec9f9f]", icon: imgGroup3 },
              { title: "Locked", partner: "You must pass 3 challenges to unlock this one.", desc: "", diff: "Locked", diffColor: "bg-gray-200", icon: imgMaterialSymbolsLockOutline, isLocked: true }
            ].map((scenario, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={!scenario.isLocked ? { scale: 1.02 } : {}}
                className={`bg-white rounded-[16px] shadow-[0px_0px_5px_0px_rgba(110,31,50,0.15)] p-8 flex items-center relative overflow-hidden ${scenario.isLocked ? 'opacity-80 grayscale' : ''}`}
              >
                <img src={scenario.icon} alt="" className="absolute -left-12 -top-12 size-[200px] opacity-10 object-contain pointer-events-none" />
                <div className="flex flex-col relative z-10 w-full pl-6">
                  <h3 className={`font-sans font-medium text-[28px] ${scenario.isLocked ? 'text-gray-500' : 'text-[#6e1f32]'}`}>{scenario.title}</h3>
                  <p className="font-sans text-[18px] text-gray-600 mb-2">{scenario.partner}</p>
                  {scenario.desc && <p className="font-sans text-[16px] text-black font-medium">{scenario.desc}</p>}
                </div>
                {!scenario.isLocked && (
                  <div className={`${scenario.diffColor} px-4 py-2 rounded-[16px] absolute top-8 right-8`}>
                    <span className="font-sans font-medium text-black">{scenario.diff}</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
          
          <button className="mx-auto mt-8 font-sans font-medium text-[#6e1f32] text-[20px] hover:underline">
            Show all
          </button>
        </div>

      </div>
    </div>
  );
};

export default LearningHubPage;
