import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';

export const AnalyticsPage: React.FC = () => {
  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" gutterBottom>
        Analytics Dashboard
      </Typography>
      
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 3 }}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Total Users
            </Typography>
            <Typography variant="h3" color="primary">
              1,234
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Total Content
            </Typography>
            <Typography variant="h3" color="secondary">
              567
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Music Extractions Today
            </Typography>
            <Typography variant="h3" color="success.main">
              89
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Active Games
            </Typography>
            <Typography variant="h3" color="warning.main">
              23
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <Card sx={{ marginTop: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Recent Activity
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Analytics charts and detailed metrics will be implemented here.
            This could include:
            - User registration trends
            - Content upload patterns
            - Music extraction usage
            - Game engagement metrics
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};