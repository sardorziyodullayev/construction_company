import { Suspense, useEffect, lazy } from 'react';
import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { theme } from '@shared/config/theme';
import { useThemeStore } from '@shared/lib/store/themeStore';
import { useSmoothScroll } from '@shared/lib/hooks/useSmoothScroll';
import { Header } from '@widgets/Header/Header';
import { Footer } from '@widgets/Footer/Footer';
import { CustomCursor } from '@widgets/CustomCursor/CustomCursor';
import { FloatingCTA } from '@widgets/FloatingCTA/FloatingCTA';
import { LeadModal } from '@widgets/LeadModal/LeadModal';

const HomePage = lazy(() => import('@pages/Home/HomePage').then((m) => ({ default: m.HomePage })));

function PageFallback() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'grid',
      placeItems: 'center',
      background: 'var(--bg)',
      color: 'var(--fg-muted)',
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
    }}>
      Loading…
    </div>
  );
}

export function App() {
  const scheme = useThemeStore((s) => s.scheme);
  useSmoothScroll();

  useEffect(() => {
    document.documentElement.dataset.theme = scheme;
    document.documentElement.style.colorScheme = scheme;
  }, [scheme]);

  return (
    <MantineProvider theme={theme} defaultColorScheme="dark" forceColorScheme={scheme}>
      <Notifications position="bottom-right" />
      <CustomCursor />
      <Header />
      <Suspense fallback={<PageFallback />}>
        <HomePage />
      </Suspense>
      <Footer />
      <FloatingCTA />
      <LeadModal />
    </MantineProvider>
  );
}
