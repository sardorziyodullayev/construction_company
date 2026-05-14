import { createTheme, MantineColorsTuple } from '@mantine/core';

const gold: MantineColorsTuple = [
  '#fbf5e6',
  '#f3e3b5',
  '#e9cf85',
  '#ddb95a',
  '#d4a85a',
  '#c8943b',
  '#a8771e',
  '#7c5a1f',
  '#4f3a14',
  '#2a1f0b',
];

const ink: MantineColorsTuple = [
  '#f7f6f4',
  '#ececea',
  '#d6d6d2',
  '#a8a8a3',
  '#6f6f6a',
  '#4a4a46',
  '#2b2b28',
  '#1a1a18',
  '#111110',
  '#0a0a0a',
];

export const theme = createTheme({
  primaryColor: 'gold',
  primaryShade: { light: 6, dark: 4 },
  defaultRadius: 'md',
  fontFamily: 'Inter, system-ui, sans-serif',
  fontFamilyMonospace: 'JetBrains Mono, ui-monospace, monospace',
  headings: {
    fontFamily: 'Fraunces, "Times New Roman", serif',
    fontWeight: '400',
  },
  colors: { gold, ink },
  cursorType: 'pointer',
  components: {
    Button: {
      defaultProps: { radius: 'xl' },
      styles: {
        root: {
          fontWeight: 500,
          letterSpacing: '0.01em',
          transition: 'transform 200ms var(--ease-out), background 200ms ease, color 200ms ease',
        },
      },
    },
    Input: {
      styles: {
        input: {
          backgroundColor: 'var(--surface-glass)',
          borderColor: 'var(--border)',
          color: 'var(--fg)',
        },
      },
    },
    Modal: {
      defaultProps: { centered: true, radius: 'lg', overlayProps: { backgroundOpacity: 0.7, blur: 6 } },
    },
  },
});
