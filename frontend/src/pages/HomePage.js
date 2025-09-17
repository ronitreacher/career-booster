import React, { useState } from 'react';
import ResumeUpload from '../components/ResumeUpload';
import RoadmapDisplay from '../components/RoadmapDisplay';
import { generateRoadmap } from '../services/api';

// MUI Components
import {
  Container, Typography, Box, Grid, CircularProgress, Alert,
  TextField, Button, Paper, Fade, Divider, Chip
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';

const HomePage = () => {
  const [extractedSkills, setExtractedSkills] = useState([]);
  const [careerGoal, setCareerGoal] = useState("I want to become a DevOps Engineer");
  const [roadmap, setRoadmap] = useState(null);
  const [isParsing, setIsParsing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [showStep2, setShowStep2] = useState(false);

  // This function will be passed to ResumeUpload to trigger the next step
  const handleSkillsExtracted = (skills) => {
    setExtractedSkills(skills);
    if (skills && skills.length > 0) {
      setShowStep2(true); // Show Step 2 only if skills were found
      setRoadmap(null); // Clear previous roadmap
    } else {
      setError("No skills were extracted from the resume. Please try a different file.");
      setShowStep2(false);
    }
  };

  const handleGetRoadmap = async () => {
    if (extractedSkills.length === 0) {
      setError("Please parse skills from a resume first.");
      return;
    }
    setIsGenerating(true);
    setError('');
    try {
      const response = await generateRoadmap(extractedSkills, careerGoal);
      setRoadmap(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to generate roadmap.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Container maxWidth="md" component={Paper} elevation={12} sx={{ p: { xs: 2, sm: 4 }, borderRadius: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <AutoAwesomeIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
        <Typography variant="h4" component="h1" gutterBottom>
          AI-Powered Career Navigator
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Chart your course to success. Let AI analyze your skills and build your personalized career path.
        </Typography>
      </Box>

      {/* --- Step 1: Resume Upload --- */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" component="h2" gutterBottom>1. Start Here: Upload Your Resume</Typography>
        <ResumeUpload
          onSkillsExtracted={handleSkillsExtracted}
          setIsLoading={setIsParsing}
          isLoading={isParsing}
        />
      </Box>

      {/* --- This section will only appear after skills are extracted --- */}
      <Fade in={showStep2} timeout={500}>
        <div>
          <Divider sx={{ my: 4 }}>
            <Chip label="STEP 2" />
          </Divider>

          {/* Display Extracted Skills */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6">Extracted Skills</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
              {extractedSkills.map((skill, index) => (
                <Chip key={index} label={skill} variant="outlined" />
              ))}
            </Box>
          </Box>

          {/* Define Your Goal */}
          <Box>
            <Typography variant="h6" component="h2" gutterBottom>2. Define Your Goal</Typography>
            <TextField
              fullWidth
              label="Enter Your Target Career Role"
              variant="outlined"
              value={careerGoal}
              onChange={(e) => setCareerGoal(e.target.value)}
              sx={{ mb: 2 }}
            />
            <Button
              variant="contained"
              fullWidth
              size="large"
              startIcon={isGenerating ? <CircularProgress size={20} color="inherit" /> : <TravelExploreIcon />}
              onClick={handleGetRoadmap}
              disabled={isGenerating}
            >
              {isGenerating ? 'Generating Your Path...' : 'Generate My Career Path'}
            </Button>
          </Box>
        </div>
      </Fade>

      {/* --- Error and Results Display --- */}
      <Box sx={{ mt: 4 }}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        
        {isGenerating && (
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <CircularProgress />
          </Box>
        )}

        {roadmap && !isGenerating && (
          <Fade in={true} timeout={500}>
            <div>
              <RoadmapDisplay data={roadmap} />
            </div>
          </Fade>
        )}
      </Box>
    </Container>
  );
};

export default HomePage;
