import React from 'react';

// MUI Components
import {
  Box, Typography, Chip, Accordion, AccordionSummary, AccordionDetails,
  List, ListItem, ListItemIcon, ListItemText
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SchoolIcon from '@mui/icons-material/School';
import BuildIcon from '@mui/icons-material/Build';
import ScienceIcon from '@mui/icons-material/Science';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

const RoadmapDisplay = ({ data }) => {
  if (!data) return null;

  const { skill_gap, learning_path, project_ideas } = data;

  // Check if there is any data to display at all
  const isEmpty = 
    (!skill_gap || (!skill_gap.missing_skills?.length && !skill_gap.weak_skills?.length)) &&
    !learning_path?.length &&
    !project_ideas?.length;

  if (isEmpty) {
    return (
      <Typography color="text.secondary" sx={{ textAlign: 'center', mt: 4 }}>
        The AI couldn't generate a roadmap for this goal. Please try a different role or resume.
      </Typography>
    );
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 2, textAlign: 'center' }}>
        Your Personalized Roadmap
      </Typography>

      {/* Skill Gap Analysis Accordion */}
      <Accordion defaultExpanded sx={{ background: 'rgba(255, 255, 255, 0.05)' }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <BuildIcon sx={{ mr: 1.5, color: 'primary.main' }} />
          <Typography variant="h6">Skill Gap Analysis</Typography>
        </AccordionSummary>
        <AccordionDetails>
          {skill_gap.missing_skills?.length > 0 && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" color="error.light" gutterBottom>Missing Skills</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {skill_gap.missing_skills.map((skill, index) => (
                  <Chip key={index} label={skill} color="error" variant="outlined" icon={<ErrorOutlineIcon />} />
                ))}
              </Box>
            </Box>
          )}
          {skill_gap.weak_skills?.length > 0 && (
            <Box>
              <Typography variant="subtitle1" color="warning.light" gutterBottom>Skills to Improve</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {skill_gap.weak_skills.map((skill, index) => (
                  <Chip key={index} label={skill} color="warning" variant="outlined" />
                ))}
              </Box>
            </Box>
          )}
        </AccordionDetails>
      </Accordion>

      {/* Learning Path Accordion */}
      <Accordion sx={{ background: 'rgba(255, 255, 255, 0.05)' }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <SchoolIcon sx={{ mr: 1.5, color: 'primary.main' }} />
          <Typography variant="h6">Learning Path</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <List dense>
            {learning_path.map((item, index) => (
              <ListItem key={index}>
                <ListItemIcon>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#00b0ff', marginRight: '8px' }}></div>
                </ListItemIcon>
                <ListItemText
                  primary={item.course}
                  secondary={item.platform}
                  primaryTypographyProps={{ fontWeight: 'bold' }}
                />
              </ListItem>
            ))}
          </List>
        </AccordionDetails>
      </Accordion>

      {/* Project Ideas Accordion */}
      <Accordion sx={{ background: 'rgba(255, 255, 255, 0.05)' }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <ScienceIcon sx={{ mr: 1.5, color: 'primary.main' }} />
          <Typography variant="h6">Project Ideas</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <List dense>
            {project_ideas.map((project, index) => (
              <ListItem key={index}>
                <ListItemIcon>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#00b0ff', marginRight: '8px' }}></div>
                </ListItemIcon>
                <ListItemText
                  primary={project.title}
                  secondary={project.description}
                  primaryTypographyProps={{ fontWeight: 'bold' }}
                />
              </ListItem>
            ))}
          </List>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};

export default RoadmapDisplay;
