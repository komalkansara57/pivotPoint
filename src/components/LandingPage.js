import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, TrendingUp, Users, Target } from 'lucide-react';

const LandingPage = ({ onStart }) => {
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
    <div className="min-h-screen flex flex-col justify-center items-center px-4 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/10 to-transparent pointer-events-none" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto text-center z-10"
      >
        {/* Logo/Brand */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-electric-blue rounded-full flex items-center justify-center">
              <Target className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Pivot<span className="text-electric-blue">Point</span>
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Your AI-powered career transition companion. Analyze your skills, identify gaps, and get a personalized 12-week roadmap to your dream job.
          </p>
        </motion.div>

        {/* Key Features */}
        <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="card text-center">
            <Briefcase className="w-8 h-8 text-electric-blue mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Smart Analysis</h3>
            <p className="text-slate-400 text-sm">AI-powered resume analysis against target job requirements</p>
          </div>
          <div className="card text-center">
            <TrendingUp className="w-8 h-8 text-electric-blue mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Skill Gap Detection</h3>
            <p className="text-slate-400 text-sm">Identify missing high-demand skills for 2026</p>
          </div>
          <div className="card text-center">
            <Users className="w-8 h-8 text-electric-blue mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Personalized Roadmap</h3>
            <p className="text-slate-400 text-sm">12-week upskilling plan tailored to your goals</p>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div variants={itemVariants}>
          <motion.button
            onClick={onStart}
            className="btn-primary text-lg px-8 py-4 inline-flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Pivot
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

        {/* Trust indicators */}
        <motion.div variants={itemVariants} className="mt-16 text-slate-400 text-sm">
          <p>Join thousands of professionals making successful career transitions</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LandingPage;
