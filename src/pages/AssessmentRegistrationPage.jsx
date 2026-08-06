import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const imgFrame48 = "http://localhost:3845/assets/cbac0c2376fdf74c9a45fcd5843c830123e8e1df.png";
const imgMingcuteDownFill = "http://localhost:3845/assets/12fe3a542e07140f4bc7d6e877519182b05e0f34.svg";

const AssessmentRegistrationPage = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, save form data here
    navigate('/assessment/question');
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-top-left flex flex-col items-center justify-center relative w-full pt-32 pb-24"
      style={{ backgroundImage: `url("${imgFrame48}")` }}
    >
      {/* Floating Header */}
      <div className="absolute top-[28px] left-1/2 -translate-x-1/2 backdrop-blur-[5px] bg-[rgba(255,255,255,0.1)] flex justify-between items-center px-[24px] py-[16px] rounded-[50px] w-full max-w-[1248px] z-10 shadow-sm border border-white/20">
        <div className="flex flex-col items-center">
          <h2 className="bg-clip-text bg-gradient-to-r font-handwriting from-brand-primary leading-none text-[24px] text-transparent to-brand-primary/50">
            SarahSafaa
          </h2>
          <p className="font-sans leading-[normal] text-brand-primary text-[9.5px] text-center font-medium">
            C-suite English Mentor
          </p>
        </div>
        <div className="flex items-center gap-[32px] text-[18px] text-brand-primary font-medium">
          <Link to="/" className="font-sans hover:text-brand-pink transition-colors">Home</Link>
          <Link to="/assessment/register" className="font-sans font-bold underline decoration-solid underline-offset-4 text-brand-primary">Executive Audit</Link>
          <Link to="/learning-hub" className="font-sans hover:text-brand-pink transition-colors">Learning Hub</Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-[rgba(250,248,246,0.95)] backdrop-blur-md rounded-[32px] shadow-2xl p-12 w-full max-w-[1248px] relative z-10 mx-6 flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-sans font-medium text-brand-primary text-[40px] text-center mb-12"
        >
          Personal Information
        </motion.h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-[32px] items-center w-full max-w-[1200px]">
          {/* Row 1 */}
          <div className="flex flex-col md:flex-row gap-[24px] w-full">
            <input type="text" placeholder="Full name*" required className="bg-white border border-brand-primary h-[56px] rounded-[100px] shadow-[0px_0px_2px_0px_#6e1f32] w-full px-[32px] font-sans text-[16px] text-brand-primary placeholder:text-[rgba(0,58,143,0.4)] focus:outline-none focus:ring-2 focus:ring-brand-pink transition-all" />
            <input type="email" placeholder="Email*" required className="bg-white border border-brand-primary h-[56px] rounded-[100px] shadow-[0px_0px_2px_0px_#6e1f32] w-full px-[32px] font-sans text-[16px] text-brand-primary placeholder:text-[rgba(0,58,143,0.4)] focus:outline-none focus:ring-2 focus:ring-brand-pink transition-all" />
          </div>

          {/* Row 2 */}
          <div className="flex flex-col md:flex-row gap-[24px] w-full">
            <input type="tel" placeholder="WhatsApp number*" required className="bg-white border border-brand-primary h-[56px] rounded-[100px] shadow-[0px_0px_2px_0px_#6e1f32] w-full px-[32px] font-sans text-[16px] text-brand-primary placeholder:text-[rgba(0,58,143,0.4)] focus:outline-none focus:ring-2 focus:ring-brand-pink transition-all" />
            <input type="number" placeholder="Age*" required className="bg-white border border-brand-primary h-[56px] rounded-[100px] shadow-[0px_0px_2px_0px_#6e1f32] w-full px-[32px] font-sans text-[16px] text-brand-primary placeholder:text-[rgba(0,58,143,0.4)] focus:outline-none focus:ring-2 focus:ring-brand-pink transition-all" />
          </div>

          {/* Row 3 */}
          <div className="flex flex-col md:flex-row gap-[24px] w-full">
            <div className="relative w-full">
              <select required className="bg-white border border-brand-primary h-[56px] rounded-[100px] shadow-[0px_0px_2px_0px_#6e1f32] w-full px-[32px] font-sans text-[16px] text-brand-primary appearance-none focus:outline-none focus:ring-2 focus:ring-brand-pink transition-all bg-transparent relative z-10 cursor-pointer">
                <option value="" disabled selected className="text-[rgba(0,58,143,0.4)]">Country*</option>
                <option value="us">United States</option>
                <option value="uk">United Kingdom</option>
                <option value="uae">UAE</option>
                <option value="other">Other</option>
              </select>
              <img src={imgMingcuteDownFill} alt="" className="absolute right-[24px] top-1/2 -translate-y-1/2 w-[24px] pointer-events-none z-0 opacity-60" />
            </div>
            <input type="text" placeholder="Job title / Role*" required className="bg-white border border-brand-primary h-[56px] rounded-[100px] shadow-[0px_0px_2px_0px_#6e1f32] w-full px-[32px] font-sans text-[16px] text-brand-primary placeholder:text-[rgba(0,58,143,0.4)] focus:outline-none focus:ring-2 focus:ring-brand-pink transition-all" />
          </div>

          {/* Row 4 */}
          <div className="flex flex-col md:flex-row gap-[24px] w-full">
            <input type="text" placeholder="Company" className="bg-white border border-brand-primary h-[56px] rounded-[100px] shadow-[0px_0px_2px_0px_#6e1f32] w-full px-[32px] font-sans text-[16px] text-brand-primary placeholder:text-[rgba(0,58,143,0.4)] focus:outline-none focus:ring-2 focus:ring-brand-pink transition-all" />
            <input type="url" placeholder="LinkedIn Profile link" className="bg-white border border-brand-primary h-[56px] rounded-[100px] shadow-[0px_0px_2px_0px_#6e1f32] w-full px-[32px] font-sans text-[16px] text-brand-primary placeholder:text-[rgba(0,58,143,0.4)] focus:outline-none focus:ring-2 focus:ring-brand-pink transition-all" />
          </div>

          {/* Submit Button */}
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="bg-brand-primary text-brand-light font-sans font-medium text-[18px] h-[56px] px-[48px] rounded-[100px] mt-4 shadow-lg hover:bg-opacity-90 transition-all"
          >
            Start your assessment
          </motion.button>
        </form>
      </div>
    </div>
  );
};

export default AssessmentRegistrationPage;
