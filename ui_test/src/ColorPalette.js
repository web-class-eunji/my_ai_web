import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Snackbar,
  Alert
} from '@mui/material';
import { ContentCopy } from '@mui/icons-material';

const ColorPalette = () => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [copiedColor, setCopiedColor] = useState('');

  const colorPalette = [
    { name: 'Primary Blue', hex: '#00B8D4', description: '청록색 진행 바' },
    { name: 'Dark Background', hex: '#2D2D2D', description: '토큰 박스 배경' },
    { name: 'Light Gray', hex: '#F5F5F5', description: '전체 배경' },
    { name: 'Text Dark', hex: '#212121', description: '제목 텍스트' },
    { name: 'Text Medium', hex: '#666666', description: '설명 텍스트' },
    { name: 'Border Gray', hex: '#E0E0E0', description: '구분선' },
    { name: 'White', hex: '#FFFFFF', description: '카드 배경' },
    { name: 'Copy Button', hex: '#424242', description: '복사 버튼' }
  ];

  const handleColorCopy = (hex, name) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(name);
    setSnackbarOpen(true);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        추출된 컬러 팔레트
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Personal Access Token 생성 페이지에서 추출한 색상들입니다.
      </Typography>

      <Grid container spacing={2}>
        {colorPalette.map((color, index) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
            <Card
              sx={{
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4
                }
              }}
              onClick={() => handleColorCopy(color.hex, color.name)}
            >
              <Box
                sx={{
                  height: 120,
                  backgroundColor: color.hex,
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <ContentCopy
                  sx={{
                    color: color.hex === '#FFFFFF' ? '#000' : '#fff',
                    opacity: 0.7
                  }}
                />
              </Box>
              <CardContent>
                <Typography variant="h6" component="h3" sx={{ fontSize: '1rem' }}>
                  {color.name}
                </Typography>
                <Chip
                  label={color.hex}
                  size="small"
                  variant="outlined"
                  sx={{ mt: 1, mb: 1 }}
                />
                <Typography variant="body2" color="text.secondary">
                  {color.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleSnackbarClose} severity="success">
          {copiedColor} 색상 코드가 복사되었습니다!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ColorPalette;