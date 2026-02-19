import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Calendar, BookOpen, ExternalLink, CheckCircle, Circle, Play } from 'lucide-react';

const RoadmapPage = ({ analysisData, onStartOver }) => {
  const [completedWeeks, setCompletedWeeks] = useState(new Set());
  const [expandedWeek, setExpandedWeek] = useState(null);

  if (!analysisData) return null;

  const { weeklyRoadmap } = analysisData;

  const toggleWeekCompletion = (weekNumber) => {
    const newCompleted = new Set(completedWeeks);
    if (newCompleted.has(weekNumber)) {
      newCompleted.delete(weekNumber);
    } else {
      newCompleted.add(weekNumber);
    }
    setCompletedWeeks(newCompleted);
  };

  const toggleWeekExpansion = (weekNumber) => {
    setExpandedWeek(expandedWeek === weekNumber ? null : weekNumber);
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

  const progressPercentage = Math.round((completedWeeks.size / 12) * 100);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen px-4 py-12"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Your 12-Week <span className="text-electric-blue">Learning Roadmap</span>
          </h1>
          <p className="text-xl text-slate-300 mb-6">
            A structured path to bridge your skill gaps and reach your career goals
          </p>
          
          {/* Progress Bar */}
          <div className="max-w-md mx-auto">
            <div className="flex justify-between text-sm text-slate-400 mb-2">
              <span>Progress</span>
              <span>{progressPercentage}% Complete</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3">
              <motion.div
                className="bg-electric-blue h-3 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-12 top-0 bottom-0 w-0.5 bg-slate-700" />

          {/* Week Cards */}
          <div className="space-y-6">
            {Object.entries(weeklyRoadmap).map(([weekKey, weekData], index) => {
              const weekNumber = index + 1;
              const isCompleted = completedWeeks.has(weekNumber);
              const isExpanded = expandedWeek === weekNumber;

              return (
                <motion.div
                  key={weekKey}
                  variants={itemVariants}
                  className="relative flex items-start"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 md:left-10 w-5 h-5 bg-slate-800 border-4 border-slate-700 rounded-full z-10">
                    {isCompleted && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <CheckCircle className="w-3 h-3 text-green-400" />
                      </motion.div>
                    )}
                  </div>

                  {/* Week Card */}
                  <motion.div
                    className="ml-16 md:ml-20 flex-1"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div
                      className={`card cursor-pointer transition-all duration-300 ${
                        isExpanded ? 'ring-2 ring-electric-blue' : ''
                      }`}
                      onClick={() => toggleWeekExpansion(weekNumber)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              isCompleted 
                                ? 'bg-green-500/20 text-green-400' 
                                : 'bg-electric-blue/20 text-electric-blue'
                            }`}>
                              {isCompleted ? (
                                <CheckCircle className="w-5 h-5" />
                              ) : (
                                <Calendar className="w-5 h-5" />
                              )}
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-white">
                                Week {weekNumber}
                              </h3>
                              <p className="text-electric-blue font-medium">
                                {weekData.topic}
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          <span className="text-slate-400 text-sm">
                            Focus: {weekData.focus}
                          </span>
                          <motion.div
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Play className="w-4 h-4 text-slate-400" />
                          </motion.div>
                        </div>
                      </div>

                      {/* Expanded Content */}
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          transition={{ duration: 0.3 }}
                          className="mt-4 pt-4 border-t border-slate-700"
                        >
                          <div className="space-y-3">
                            <div>
                              <h4 className="text-white font-medium mb-2 flex items-center">
                                <BookOpen className="w-4 h-4 text-electric-blue mr-2" />
                                Learning Resources
                              </h4>
                              <ul className="space-y-2">
                                {weekData.resources.map((resource, resourceIndex) => (
                                  <li
                                    key={resourceIndex}
                                    className="flex items-center justify-between p-2 bg-slate-700 rounded"
                                  >
                                    <span className="text-slate-300 text-sm">{resource}</span>
                                    <ExternalLink className="w-3 h-3 text-slate-400" />
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex items-center justify-between pt-2">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleWeekCompletion(weekNumber);
                                }}
                                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                                  isCompleted
                                    ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                }`}
                              >
                                {isCompleted ? (
                                  <>
                                    <CheckCircle className="w-4 h-4" />
                                    <span>Completed</span>
                                  </>
                                ) : (
                                  <>
                                    <Circle className="w-4 h-4" />
                                    <span>Mark as Complete</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <motion.div variants={itemVariants} className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            onClick={onStartOver}
            className="btn-secondary text-lg px-8 py-4 inline-flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RotateCcw className="w-5 h-5" />
            Start New Analysis
          </motion.button>
        </motion.div>

        {/* Success Message */}
        {completedWeeks.size === 12 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-6 bg-green-500/20 border border-green-500 rounded-lg text-center"
          >
            <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Congratulations! 🎉
            </h3>
            <p className="text-green-400">
              You've completed your 12-week learning journey. You're now ready for your career transition!
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default RoadmapPage;
