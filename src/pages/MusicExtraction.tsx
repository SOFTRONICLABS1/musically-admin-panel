import React, { useState } from 'react';
import { Card, CardContent, Typography, Box, Button, TextField, Alert } from '@mui/material';
import axios from 'axios';
import { config } from '../config';

export const MusicExtractionPage: React.FC = () => {
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [extractionResult, setExtractionResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExtraction = async () => {
    if (!youtubeUrl.trim()) {
      setError('Please enter a YouTube URL');
      return;
    }

    setLoading(true);
    setError(null);
    setExtractionResult(null);

    try {
      const token = localStorage.getItem('admin_token');
      const response = await axios.post(
        `${config.API_BASE_URL}/music/extract`,
        { youtube_url: youtubeUrl },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      setExtractionResult(response.data);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Music extraction failed');
    } finally {
      setLoading(false);
    }
  };

  const handleValidation = async () => {
    if (!youtubeUrl.trim()) {
      setError('Please enter a YouTube URL');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('admin_token');
      const response = await axios.post(
        `${config.API_BASE_URL}/music/validate-youtube`,
        { youtube_url: youtubeUrl },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.data.is_valid) {
        setError(null);
        alert('YouTube URL is valid!');
      } else {
        setError('Invalid YouTube URL');
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || 'URL validation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" gutterBottom>
        Music Extraction Tool
      </Typography>
      
      <Card sx={{ marginBottom: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Extract Music from YouTube
          </Typography>
          
          <TextField
            fullWidth
            label="YouTube URL"
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=..."
            sx={{ marginBottom: 2 }}
          />
          
          <Box sx={{ display: 'flex', gap: 2, marginBottom: 2 }}>
            <Button
              variant="outlined"
              onClick={handleValidation}
              disabled={loading}
            >
              Validate URL
            </Button>
            
            <Button
              variant="contained"
              onClick={handleExtraction}
              disabled={loading}
            >
              {loading ? 'Extracting...' : 'Extract Music'}
            </Button>
          </Box>

          {error && (
            <Alert severity="error" sx={{ marginBottom: 2 }}>
              {error}
            </Alert>
          )}
        </CardContent>
      </Card>

      {extractionResult && (
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Extraction Result
            </Typography>
            <pre style={{ backgroundColor: '#f5f5f5', padding: 16, overflow: 'auto' }}>
              {JSON.stringify(extractionResult, null, 2)}
            </pre>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};