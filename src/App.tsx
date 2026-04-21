import { ThemeProvider, CssBaseline } from '@mui/material';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { motion } from 'framer-motion';
import { theme, mocha } from './theme';
import { apps } from './apps.config';
import { AppCard } from './components/AppCard';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 22 } },
};

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          background: `radial-gradient(ellipse at 50% 0%, ${mocha.mauve}18 0%, ${mocha.base} 60%)`,
          py: 6,
        }}
      >
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <Box sx={{ textAlign: 'center', mb: 7 }}>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2rem', sm: '2.8rem', md: '3.4rem' },
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  background: `linear-gradient(135deg, ${mocha.mauve} 0%, ${mocha.lavender} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 1.5,
                }}
              >
                Fitness Analytics Suite
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: mocha.subtext0, fontSize: '1.05rem', maxWidth: 480, mx: 'auto' }}
              >
                Your local dashboard for all fitness tracking apps
              </Typography>
            </Box>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <Grid container spacing={3} justifyContent="center">
              {apps.map((app) => (
                <Grid key={app.id} size={{ xs: 12, sm: 6, md: 4 }}>
                  <motion.div variants={cardVariants} style={{ height: '100%' }}>
                    <AppCard app={app} />
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>

          <Box sx={{ textAlign: 'center', mt: 8 }}>
            <Typography variant="caption" sx={{ color: mocha.overlay0 }}>
              Status checks every 10s · Port 5170
            </Typography>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
