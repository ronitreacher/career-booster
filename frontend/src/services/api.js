import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const uploadResume = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return apiClient.post('/parse-resume', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const generateRoadmap = (currentSkills, careerGoal) => {
  return apiClient.post('/generate-roadmap', { current_skills: currentSkills, career_goal: careerGoal });
};
