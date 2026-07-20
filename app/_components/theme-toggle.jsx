'use client';

import { useEffect, useState } from 'react';

import DarkModeIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeIcon from '@mui/icons-material/LightModeOutlined';

import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { useColorScheme } from '@mui/material/styles';

// ----------------------------------------------------------------------

export function ThemeToggle() {
  const { mode, setMode } = useColorScheme();

  // Server render and the first client render must be identical, otherwise
  // React reports a hydration mismatch. `mode` is only reliable after mount,
  // so we gate on a `mounted` flag and render a stable placeholder until then.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <IconButton aria-label="Toggle color scheme" sx={{ color: 'text.primary' }}>
        <DarkModeIcon />
      </IconButton>
    );
  }

  const isDark = mode === 'dark';

  return (
    <Tooltip title={isDark ? 'Switch to light' : 'Switch to dark'}>
      <IconButton
        onClick={() => setMode(isDark ? 'light' : 'dark')}
        aria-label="Toggle color scheme"
        sx={{ color: 'text.primary' }}
      >
        {isDark ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
    </Tooltip>
  );
}
