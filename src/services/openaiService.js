const analyzeResume = async (resumeText, targetJob) => {
  // Note: In production, you should move this API call to a backend service
  // to keep your API key secure. This is for demo purposes only.
  
  const apiKey = process.env.REACT_APP_OPENAI_API_KEY;
  if (!apiKey) {
    // Fallback mock data for demo when no API key is provided
    return getMockAnalysis(targetJob);
  }

  const prompt = `You are a career transition expert. Analyze the following resume against the target job and provide a detailed assessment.

Resume:
${resumeText}

Target Job: ${targetJob}

Please provide a JSON response with the following structure:
{
  "matchPercentage": 75,
  "transferableSkills": [
    {"skill": "Project Management", "level": "Advanced"},
    {"skill": "Communication", "level": "Intermediate"}
  ],
  "missingSkills": [
    {"skill": "React.js", "priority": "High", "description": "Essential for modern web development"},
    {"skill": "TypeScript", "priority": "Medium", "description": "Type safety in JavaScript"}
  ],
  "weeklyRoadmap": {
    "week1": {"topic": "JavaScript Fundamentals", "focus": "Core concepts", "resources": ["MDN Docs", "JavaScript.info"]},
    "week2": {"topic": "React Basics", "focus": "Components and props", "resources": ["React Docs", "Scrimba"]},
    "week3": {"topic": "State Management", "focus": "useState, useEffect", "resources": ["React Hooks Guide"]},
    "week4": {"topic": "React Router", "focus": "Navigation", "resources": ["React Router Docs"]},
    "week5": {"topic": "API Integration", "focus": "Fetch and Axios", "resources": ["REST API Tutorial"]},
    "week6": {"topic": "TypeScript Basics", "focus": "Types and interfaces", "resources": ["TypeScript Handbook"]},
    "week7": {"topic": "Advanced React", "focus": "Context API", "resources": ["Advanced React Patterns"]},
    "week8": {"topic": "Testing", "focus": "Jest and React Testing", "resources": ["Testing Library"]},
    "week9": {"topic": "CSS-in-JS", "focus": "Styled Components", "resources": ["Styled Components Docs"]},
    "week10": {"topic": "Deployment", "focus": "Vercel/Netlify", "resources": ["Deployment Guides"]},
    "week11": {"topic": "Performance", "focus": "Optimization", "resources": ["React Performance"]},
    "week12": {"topic": "Portfolio Project", "focus": "Build and deploy", "resources": ["Project Ideas"]}
  }
}

Focus on 2026 in-demand skills and provide practical, actionable learning paths. Ensure the match percentage is realistic and based on actual skill alignment.`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a career transition expert specializing in skill gap analysis and learning roadmap creation. Always respond with valid JSON.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    
    // Parse the JSON response
    const analysisResult = JSON.parse(content);
    
    return {
      matchPercentage: analysisResult.matchPercentage || 70,
      transferableSkills: analysisResult.transferableSkills || [],
      missingSkills: analysisResult.missingSkills || [],
      weeklyRoadmap: analysisResult.weeklyRoadmap || {}
    };
  } catch (error) {
    console.error('OpenAI API error:', error);
    // Fallback to mock data
    return getMockAnalysis(targetJob);
  }
};

// Mock data for demo purposes
const getMockAnalysis = (targetJob) => {
  const mockData = {
    'Software Engineer': {
      matchPercentage: 65,
      transferableSkills: [
        { skill: 'Problem Solving', level: 'Advanced' },
        { skill: 'Communication', level: 'Intermediate' },
        { skill: 'Project Management', level: 'Intermediate' }
      ],
      missingSkills: [
        { skill: 'React.js', priority: 'High', description: 'Essential for modern web development' },
        { skill: 'TypeScript', priority: 'High', description: 'Type safety in JavaScript applications' },
        { skill: 'Cloud Services', priority: 'Medium', description: 'AWS/Azure deployment knowledge' },
        { skill: 'System Design', priority: 'Medium', description: 'Architecture and scalability' }
      ]
    },
    'Data Scientist': {
      matchPercentage: 58,
      transferableSkills: [
        { skill: 'Analytical Thinking', level: 'Advanced' },
        { skill: 'Statistics', level: 'Intermediate' },
        { skill: 'Business Acumen', level: 'Intermediate' }
      ],
      missingSkills: [
        { skill: 'Python', priority: 'High', description: 'Primary language for data science' },
        { skill: 'Machine Learning', priority: 'High', description: 'ML algorithms and frameworks' },
        { skill: 'SQL', priority: 'High', description: 'Database querying and management' },
        { skill: 'Tableau/Power BI', priority: 'Medium', description: 'Data visualization tools' }
      ]
    },
    'Product Manager': {
      matchPercentage: 72,
      transferableSkills: [
        { skill: 'Communication', level: 'Advanced' },
        { skill: 'Project Management', level: 'Advanced' },
        { skill: 'Stakeholder Management', level: 'Intermediate' }
      ],
      missingSkills: [
        { skill: 'Data Analysis', priority: 'High', description: 'Product metrics and KPIs' },
        { skill: 'User Research', priority: 'High', description: 'Customer discovery and interviews' },
        { skill: 'Agile/Scrum', priority: 'Medium', description: 'Development methodologies' },
        { skill: 'A/B Testing', priority: 'Medium', description: 'Experimentation and optimization' }
      ]
    }
  };

  const defaultData = {
    matchPercentage: 60,
    transferableSkills: [
      { skill: 'Communication', level: 'Intermediate' },
      { skill: 'Problem Solving', level: 'Intermediate' }
    ],
    missingSkills: [
      { skill: 'Technical Skills', priority: 'High', description: 'Industry-specific technical knowledge' },
      { skill: 'Industry Experience', priority: 'Medium', description: 'Domain expertise' }
    ]
  };

  const selectedData = mockData[targetJob] || defaultData;
  
  return {
    ...selectedData,
    weeklyRoadmap: generateMockRoadmap()
  };
};

const generateMockRoadmap = () => {
  return {
    week1: { topic: 'Industry Fundamentals', focus: 'Core concepts and terminology', resources: ['Industry Guides', 'Online Courses'] },
    week2: { topic: 'Essential Tools', focus: 'Software and platforms', resources: ['Tool Documentation', 'Video Tutorials'] },
    week3: { topic: 'Best Practices', focus: 'Industry standards', resources: ['Best Practice Guides', 'Case Studies'] },
    week4: { topic: 'Hands-on Project', focus: 'Apply fundamentals', resources: ['Project Templates', 'Sample Projects'] },
    week5: { topic: 'Advanced Concepts', focus: 'Deeper understanding', resources: ['Advanced Tutorials', 'Expert Articles'] },
    week6: { topic: 'Collaboration Skills', focus: 'Team workflows', resources: ['Team Guides', 'Communication Tools'] },
    week7: { topic: 'Problem Solving', focus: 'Real-world challenges', resources: ['Case Studies', 'Problem Sets'] },
    week8: { topic: 'Portfolio Building', focus: 'Showcase skills', resources: ['Portfolio Templates', 'Examples'] },
    week9: { topic: 'Networking', focus: 'Industry connections', resources: ['LinkedIn Guide', 'Networking Events'] },
    week10: { topic: 'Interview Preparation', focus: 'Common questions', resources: ['Interview Guides', 'Mock Interviews'] },
    week11: { topic: 'Certification Prep', focus: 'Industry certifications', resources: ['Study Guides', 'Practice Tests'] },
    week12: { topic: 'Job Application Strategy', focus: 'Resume and applications', resources: ['Resume Templates', 'Job Search Guide'] }
  };
};

export { analyzeResume };
