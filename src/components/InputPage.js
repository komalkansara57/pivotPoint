import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, Search, FileText, Briefcase, ArrowRight, Loader2 } from 'lucide-react';
import { analyzeResume } from '../services/openaiService';

const InputPage = ({ onAnalysisComplete, resumeText, setResumeText, targetJob, setTargetJob }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploadError('');
    
    if (file.type !== 'application/pdf' && file.type !== 'text/plain') {
      setUploadError('Please upload a PDF or TXT file');
      return;
    }

    try {
      const text = await file.text();
      setResumeText(text);
    } catch (error) {
      setUploadError('Error reading file. Please try again.');
      console.error('File reading error:', error);
    }
  };

  const handleAnalyze = async () => {
    if (!resumeText.trim() || !targetJob.trim()) {
      setUploadError('Please provide both resume and target job');
      return;
    }

    setIsAnalyzing(true);
    setUploadError('');

    try {
      const analysisResult = await analyzeResume(resumeText, targetJob);
      onAnalysisComplete(analysisResult);
    } catch (error) {
      setUploadError('Analysis failed. Please try again.');
      console.error('Analysis error:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const popularJobs = [
    'Software Engineer',
    'Data Scientist', 
    'Product Manager',
    'UX Designer',
    'DevOps Engineer',
    'Full Stack Developer'
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl w-full"
      >
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let's Analyze Your <span className="text-electric-blue">Career Pivot</span>
          </h1>
          <p className="text-xl text-slate-300">
            Upload your resume and tell us your target job
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Resume Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <div className="flex items-center mb-6">
              <FileText className="w-6 h-6 text-electric-blue mr-3" />
              <h2 className="text-2xl font-semibold text-white">Your Resume</h2>
            </div>

            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center cursor-pointer hover:border-electric-blue transition-colors"
            >
              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-white mb-2">
                {resumeText ? 'Resume uploaded successfully' : 'Click to upload resume'}
              </p>
              <p className="text-slate-400 text-sm">
                PDF or TXT files only
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            {resumeText && (
              <div className="mt-4 p-4 bg-slate-700 rounded-lg">
                <p className="text-slate-300 text-sm truncate">
                  {resumeText.substring(0, 100)}...
                </p>
              </div>
            )}
          </motion.div>

          {/* Target Job Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="card"
          >
            <div className="flex items-center mb-6">
              <Briefcase className="w-6 h-6 text-electric-blue mr-3" />
              <h2 className="text-2xl font-semibold text-white">Target Job</h2>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Enter your target job title..."
                  value={targetJob}
                  onChange={(e) => setTargetJob(e.target.value)}
                  className="input-field pl-10 w-full"
                />
              </div>

              <div>
                <p className="text-slate-400 text-sm mb-3">Popular choices:</p>
                <div className="flex flex-wrap gap-2">
                  {popularJobs.map((job) => (
                    <button
                      key={job}
                      onClick={() => setTargetJob(job)}
                      className="px-3 py-1 bg-slate-700 hover:bg-electric-blue text-white text-sm rounded-full transition-colors"
                    >
                      {job}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Error Message */}
        {uploadError && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-400 text-center"
          >
            {uploadError}
          </motion.div>
        )}

        {/* Analyze Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-8"
        >
          <motion.button
            onClick={handleAnalyze}
            disabled={isAnalyzing || !resumeText.trim() || !targetJob.trim()}
            className="btn-primary text-lg px-8 py-4 inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: isAnalyzing ? 1 : 1.05 }}
            whileTap={{ scale: isAnalyzing ? 1 : 0.95 }}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                Analyze My Skills
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default InputPage;
