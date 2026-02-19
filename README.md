# PivotPoint - Career Transition Tool

A modern web application that helps professionals transition careers by analyzing their current resume against target job requirements and providing personalized learning roadmaps.

## Features

- **Smart Resume Analysis**: AI-powered analysis of your resume against target job requirements
- **Skill Gap Detection**: Identify missing high-demand skills for 2026
- **Transferable Skills**: Highlight your existing strengths that apply to your target role
- **12-Week Learning Roadmap**: Get a structured plan to bridge skill gaps
- **Interactive Visualizations**: Skill match charts and progress tracking
- **Modern UI**: Clean, professional dark-mode interface with smooth animations

## Tech Stack

- **Frontend**: React 18 with React Router
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React
- **Charts**: Recharts for data visualization
- **Animations**: Framer Motion
- **AI Integration**: OpenAI GPT-4 API
- **State Management**: React Hooks (useState, useEffect)

## Getting Started

### Prerequisites

- Node.js 14 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd PivotPoint
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Add your OpenAI API key to `.env`:
```
REACT_APP_OPENAI_API_KEY=your_openai_api_key_here
```

5. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`.

## Usage

1. **Start Your Journey**: Begin on the landing page and click "Start Your Pivot"
2. **Upload Resume**: Upload your PDF or text resume
3. **Target Job**: Enter your desired job title or select from popular options
4. **View Analysis**: See your match score, transferable skills, and skill gaps
5. **Follow Roadmap**: Use the 12-week timeline to guide your learning

## Project Structure

```
src/
├── components/
│   ├── LandingPage.js      # Hero section and app introduction
│   ├── InputPage.js        # Resume upload and job selection
│   ├── AnalysisPage.js     # Results dashboard with charts
│   └── RoadmapPage.js      # 12-week learning timeline
├── services/
│   └── openaiService.js    # AI integration and data processing
├── App.js                  # Main application with routing
├── index.js                # Application entry point
└── index.css               # Global styles and Tailwind
```

## API Integration

The application integrates with OpenAI's GPT-4 API for resume analysis. If no API key is provided, the app uses mock data for demonstration purposes.

### API Response Structure

```json
{
  "matchPercentage": 75,
  "transferableSkills": [
    {"skill": "Project Management", "level": "Advanced"}
  ],
  "missingSkills": [
    {"skill": "React.js", "priority": "High", "description": "Essential for modern web development"}
  ],
  "weeklyRoadmap": {
    "week1": {"topic": "JavaScript Fundamentals", "focus": "Core concepts", "resources": ["MDN Docs"]}
  }
}
```

## Customization

### Colors
- Deep Slate: `#0f172a` (primary background)
- Electric Blue: `#3b82f6` (primary accent)

### Typography
- Font: Inter (Google Fonts)
- Weights: 300, 400, 500, 600, 700

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.

---

**Note**: This is a demo application. In production, ensure your OpenAI API key is secured on a backend server rather than exposed in the frontend.
