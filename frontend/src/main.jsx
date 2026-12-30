import ChangelogPage from '@/pages/ChangelogPage';
import ChartBuilderPage from '@/chartbuilder/ChartBuilderPage';
import ChartPage from '@/mainchart/ChartPage';
import FaqPage from '@/pages/FaqPage';
import PrivacyPage from '@/pages/PrivacyPage';
import AnnotationCountPage from './pages/AnnotationCountPage';
import ComplectionPctPage from './pages/CompletionPctPage';
import SkipPctPage from './pages/SkipPctPage';
import '@/styles/chart.css';
import '@/styles/theme.css';
import { applyThemePreference, getSavedThemePreference } from '@/utils/themePreference';
import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes } from 'react-router';

applyThemePreference(getSavedThemePreference());

const MethodologyPage = lazy(() => import('@/pages/MethodologyPage'));

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/" element={<ChartPage />} />
        <Route path="/index.html" element={<ChartPage />} />
        <Route path="/changelog" element={<ChangelogPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/methodology" element={
          <Suspense fallback={<p role="status">Loading methodology…</p>}>
            <MethodologyPage />
          </Suspense>
        } />
        <Route path="/chartbuilder" element={<ChartBuilderPage />} />
        <Route path="/customize" element={<ChartBuilderPage />} />
        <Route path="/annotation-count" element={<AnnotationCountPage />} />
        <Route path="/completion-pct" element={<ComplectionPctPage />} />
        <Route path="/skip-pct" element={<SkipPctPage />} />
      </Routes>
    </HashRouter>
  </StrictMode>
);
