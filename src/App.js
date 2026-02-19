import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import LandingPage from './components/LandingPage';
import InputPage from './components/InputPage';
import AnalysisPage from './components/AnalysisPage';
import RoadmapPage from './components/RoadmapPage';
import './index.css';

function AppContent() {
  const [currentStep, setCurrentStep] = useState('landing');
  const [analysisData, setAnalysisData] = useState(null);
  const [resumeText, setResumeText] = useState('');
  const [targetJob, setTargetJob] = useState('');
  const navigate = useNavigate();

  const handleAnalysisComplete = (data) => {
    setAnalysisData(data);
    setCurrentStep('analysis');
    navigate('/analysis');
  };

  const handleStartOver = () => {
    setCurrentStep('landing');
    setAnalysisData(null);
    setResumeText('');
    setTargetJob('');
    navigate('/');
  };

  const handleStart = () => {
    setCurrentStep('input');
    navigate('/input');
  };

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    in: { opacity: 1, x: 0 },
    out: { opacity: 0, x: -20 }
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.5
  };

  return (
    <div className="min-h-screen bg-deep-slate">
      <AnimatePresence mode="wait">
        <Routes>
          <Route 
            path="/" 
            element={
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
              >
                <LandingPage onStart={handleStart} />
              </motion.div>
            } 
          />
          <Route 
            path="/input" 
            element={
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
              >
                <InputPage 
                  onAnalysisComplete={handleAnalysisComplete}
                  resumeText={resumeText}
                  setResumeText={setResumeText}
                  targetJob={targetJob}
                  setTargetJob={setTargetJob}
                />
              </motion.div>
            } 
          />
          <Route 
            path="/analysis" 
            element={
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
              >
                <AnalysisPage 
                  analysisData={analysisData}
                  onContinue={() => navigate('/roadmap')}
                  onStartOver={handleStartOver}
                />
              </motion.div>
            } 
          />
          <Route 
            path="/roadmap" 
            element={
              <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
              >
                <RoadmapPage 
                  analysisData={analysisData}
                  onStartOver={handleStartOver}
                />
              </motion.div>
            } 
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
