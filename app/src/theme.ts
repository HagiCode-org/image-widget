import { useColorScheme } from 'react-native';

import type { BandId } from './store';

// Badge Insert world, see .impeccable/surfaces/app-app-tsx.md. Five role bands; each carries its own text colour.
export const BANDS: Record<BandId, { color: string; on: string }> = {
  navy: { color: '#0b3d91', on: '#ffffff' },
  red: { color: '#d6402f', on: '#ffffff' },
  yellow: { color: '#ffcf33', on: '#14151a' },
  green: { color: '#1e7b50', on: '#ffffff' },
  violet: { color: '#6b3fa0', on: '#ffffff' },
};

export type Theme = {
  dark: boolean;
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  outline: string;
  primary: string;
  onPrimary: string;
  selected: string;
  danger: string;
  scrim: string;
  frame: string;
};

const light: Theme = {
  dark: false,
  bg: '#f6f4ee',
  surface: '#ffffff',
  ink: '#14151a',
  muted: '#55565e',
  outline: '#cfcbbd',
  primary: '#0b3d91',
  onPrimary: '#ffffff',
  selected: '#dbe4f5',
  danger: '#b3261e',
  scrim: 'rgba(20,21,26,0.45)',
  frame: '#111111',
};

const dark: Theme = {
  dark: true,
  bg: '#14151a',
  surface: '#1d1f26',
  ink: '#f1efe8',
  muted: '#b4b4bb',
  outline: '#3a3c46',
  primary: '#ffcf33',
  onPrimary: '#14151a',
  selected: '#2c3550',
  danger: '#ffb4ab',
  scrim: 'rgba(0,0,0,0.6)',
  frame: '#0b0b0d',
};

export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? dark : light;
}

export const bandOf = (band: BandId | undefined) => BANDS[band ?? 'navy'];
