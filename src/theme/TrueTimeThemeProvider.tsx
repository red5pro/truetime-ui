import { useMemo, type ReactNode } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import type { ThemeName } from '../tokens/palettes.js';
import type { Typeface } from '../tokens/tokens.js';
import { createTrueTimeTheme } from './createTrueTimeTheme.js';

export interface TrueTimeThemeProviderProps {
  /** Palette name; unknown names fall back to `black`. */
  theme?: ThemeName | (string & {});
  /** `interface` sets text in Inter and keeps the brand face for headings. Defaults to `display`. */
  typeface?: Typeface;
  /** Render MUI's CssBaseline with the TrueTime global styles. Defaults to true. */
  baseline?: boolean;
  /** A tinted, blurred page behind open dialogs. Defaults to false (flat surfaces). */
  glass?: boolean;
  children: ReactNode;
}

export function TrueTimeThemeProvider({
  theme = 'black',
  typeface = 'display',
  baseline = true,
  glass = false,
  children,
}: TrueTimeThemeProviderProps) {
  const muiTheme = useMemo(
    () => createTrueTimeTheme(theme, { typeface, glass }),
    [theme, typeface, glass],
  );

  return (
    <ThemeProvider theme={muiTheme}>
      {baseline && <CssBaseline />}
      {children}
    </ThemeProvider>
  );
}
