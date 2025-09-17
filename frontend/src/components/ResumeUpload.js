import React, { useState } from 'react';
import { uploadResume } from '../services/api';

// MUI Components
import { Button, Box, Typography, CircularProgress } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';

const ResumeUpload = ({ onSkillsExtracted, setIsLoading, isLoading }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setFileName(file.name);
      setError('');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Please select a file first.');
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      const response = await uploadResume(selectedFile);
      onSkillsExtracted(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred during upload.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box>
      <Button
        variant="outlined"
        component="label"
        fullWidth
        startIcon={<UploadFileIcon />}
      >
        Select Resume (.pdf, .docx)
        <input type="file" hidden accept=".pdf,.docx" onChange={handleFileChange} />
      </Button>
      {fileName && <Typography variant="body2" sx={{ mt: 1, textAlign: 'center', color: 'text.secondary' }}>{fileName}</Typography>}
      {error && <Typography variant="body2" sx={{ mt: 1, color: 'error.main' }}>{error}</Typography>}
      <Button
        variant="contained"
        fullWidth
        onClick={handleUpload}
        disabled={!selectedFile || isLoading}
        sx={{ mt: 2 }}
      >
        {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Parse Skills from Resume'}
      </Button>
    </Box>
  );
};

export default ResumeUpload;
