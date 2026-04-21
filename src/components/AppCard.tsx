import { motion } from 'framer-motion';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import type { AppConfig } from '../apps.config';
import { useAppStatus } from '../hooks/useAppStatus';
import { useLastLaunched } from '../hooks/useLastLaunched';
import { mocha } from '../theme';

interface AppCardProps {
  app: AppConfig;
}

function formatLastLaunched(date: Date | null): string {
  if (!date) return 'Never';
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60_000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHrs = Math.floor(diffMins / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  return date.toLocaleDateString();
}

export function AppCard({ app }: AppCardProps) {
  const status = useAppStatus(app.port);
  const { lastLaunched, recordLaunch } = useLastLaunched(app.id);
  const isRunning = status === 'running';

  const handleLaunch = () => {
    window.open(`http://localhost:${app.port}`, '_blank', 'noopener,noreferrer');
    recordLaunch();
  };

  const statusChip =
    status === 'checking' ? (
      <Chip
        label="Checking…"
        size="small"
        sx={{ bgcolor: mocha.surface1, color: mocha.subtext0, fontSize: '0.7rem' }}
      />
    ) : isRunning ? (
      <Chip
        label="🟢 Running"
        size="small"
        sx={{ bgcolor: `${mocha.green}22`, color: mocha.green, fontWeight: 600, fontSize: '0.7rem' }}
      />
    ) : (
      <Chip
        label="🔴 Offline"
        size="small"
        sx={{ bgcolor: `${mocha.red}22`, color: mocha.red, fontWeight: 600, fontSize: '0.7rem' }}
      />
    );

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{ height: '100%' }}
    >
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transition: 'box-shadow 0.2s',
          '&:hover': {
            boxShadow: `0 8px 32px ${mocha.mauve}33`,
            borderColor: `${mocha.mauve}66`,
          },
        }}
      >
        <CardContent sx={{ flexGrow: 1, p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Typography variant="h2" sx={{ fontSize: '2.5rem', lineHeight: 1 }}>
              {app.icon}
            </Typography>
            {statusChip}
          </Box>

          <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.75, color: mocha.text }}>
            {app.name}
          </Typography>

          <Typography variant="body2" sx={{ color: mocha.subtext0, mb: 2, lineHeight: 1.6 }}>
            {app.description}
          </Typography>

          <Typography variant="caption" sx={{ color: mocha.overlay0 }}>
            Port {app.port} · Last launched: {formatLastLaunched(lastLaunched)}
          </Typography>
        </CardContent>

        <CardActions sx={{ p: 3, pt: 0 }}>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            disabled={!isRunning}
            onClick={handleLaunch}
            sx={{ borderRadius: 2, py: 1 }}
          >
            Launch App
          </Button>
        </CardActions>
      </Card>
    </motion.div>
  );
}
