import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  alpha,
  useTheme,
  Stack,
} from '@mui/material';
import { motion } from 'framer-motion';

const AnimeAZList: React.FC = () => {
  const theme = useTheme();
  const [selectedLetter, setSelectedLetter] = useState<string>('All');
  const alphabet = ['All', ...Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ')];

  const scrollToLetter = (letter: string) => {
    setSelectedLetter(letter);
    const element = document.getElementById(`letter-${letter}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box sx={{ py: 6, bgcolor: 'background.default' }}>
      <Container maxWidth="xl">
        <Typography
          variant="h4"
          component="h2"
          sx={{
            fontWeight: 700,
            mb: 4,
            textAlign: 'center',
            color: 'text.primary',
          }}
        >
          A-Z Anime List
        </Typography>

        {/* Letter Navigation */}
        <Box
          sx={{
            mb: 4,
            p: 2,
            borderRadius: 2,
            bgcolor: alpha(theme.palette.background.paper, 0.8),
            backdropFilter: 'blur(10px)',
          }}
        >
          <Stack
            direction="row"
            spacing={1}
            flexWrap="wrap"
            justifyContent="center"
            gap={1}
          >
            {alphabet.map((letter) => (
              <Button
                key={letter}
                onClick={() => scrollToLetter(letter)}
                variant={selectedLetter === letter ? 'contained' : 'outlined'}
                size="small"
                sx={{
                  minWidth: '36px',
                  height: '36px',
                  p: 1,
                  borderRadius: 1,
                  transition: 'all 0.2s',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                {letter}
              </Button>
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default AnimeAZList;