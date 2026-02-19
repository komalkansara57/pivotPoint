import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, RotateCcw, TrendingUp, Award, AlertTriangle, CheckCircle } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

const AnalysisPage = ({ analysisData, onContinue, onStartOver }) => {
  if (!analysisData) return null;

  const { matchPercentage, transferableSkills, missingSkills } = analysisData;

  // Prepare data for radar chart
  const radarData = [
    {
      skill: 'Technical',
      current: matchPercentage,
      target: 100,
    },
    {
      skill: 'Experience',
      current: Math.max(30, matchPercentage - 20),
      target: 100,
    },
    {
      skill: 'Education',
      current: Math.max(40, matchPercentage - 10),
      target: 100,
    },
    {
      skill: 'Soft Skills',
      current: Math.min(90, matchPercentage + 20),
      target: 100,
    },
    {
      skill: 'Industry Fit',
      current: Math.max(35, matchPercentage - 15),
      target: 100,
    },
  ];

  const getMatchColor = (percentage) => {
    if (percentage >= 80) return 'text-green-400';
    if (percentage >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getMatchBgColor = (percentage) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen px-4 py-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Your Career <span className="text-electric-blue">Analysis</span>
          </h1>
          <p className="text-xl text-slate-300">
            Here's how your current skills align with your target role
          </p>
        </motion.div>

        {/* Match Score */}
        <motion.div variants={itemVariants} className="card mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h2 className="text-2xl font-semibold text-white mb-2">Overall Match Score</h2>
              <p className="text-slate-400">Based on skills, experience, and qualifications</p>
            </div>
            
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-8 border-slate-700 flex items-center justify-center">
                <div className="text-center">
                  <span className={`text-3xl font-bold ${getMatchColor(matchPercentage)}`}>
                    {matchPercentage}%
                  </span>
                  <p className="text-xs text-slate-400 mt-1">Match</p>
                </div>
              </div>
              <svg className="absolute inset-0 w-32 h-32 transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-slate-700"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 56}`}
                  strokeDashoffset={`${2 * Math.PI * 56 * (1 - matchPercentage / 100)}`}
                  className={`${getMatchColor(matchPercentage)} transition-all duration-1000`}
                />
              </svg>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Skills Radar Chart */}
          <motion.div variants={itemVariants} className="card">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
              <TrendingUp className="w-5 h-5 text-electric-blue mr-2" />
              Skill Breakdown
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#475569" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: '#cbd5e1' }} />
                <PolarRadiusAxis 
                  angle={90} 
                  domain={[0, 100]} 
                  tick={{ fill: '#94a3b8' }}
                />
                <Radar
                  name="Current"
                  dataKey="current"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.6}
                />
                <Radar
                  name="Target"
                  dataKey="target"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Transferable Skills */}
          <motion.div variants={itemVariants} className="card">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
              <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
              Your Transferable Skills
            </h3>
            <div className="space-y-3">
              {transferableSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-slate-700 rounded-lg"
                >
                  <div className="flex items-center">
                    <Award className="w-4 h-4 text-green-400 mr-3" />
                    <span className="text-white font-medium">{skill.skill}</span>
                  </div>
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                    {skill.level}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Missing Skills */}
        <motion.div variants={itemVariants} className="card mb-8">
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
            <AlertTriangle className="w-5 h-5 text-yellow-400 mr-2" />
            Skills to Develop
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {missingSkills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 bg-slate-700 rounded-lg border-l-4 border-yellow-400"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-white font-medium">{skill.skill}</h4>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    skill.priority === 'High' 
                      ? 'bg-red-500/20 text-red-400' 
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {skill.priority} Priority
                  </span>
                </div>
                <p className="text-slate-400 text-sm">{skill.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            onClick={onContinue}
            className="btn-primary text-lg px-8 py-4 inline-flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View My Learning Roadmap
            <ArrowRight className="w-5 h-5" />
          </motion.button>
          
          <motion.button
            onClick={onStartOver}
            className="btn-secondary text-lg px-8 py-4 inline-flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RotateCcw className="w-5 h-5" />
            Start Over
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AnalysisPage;
