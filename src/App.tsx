import { AnimatePresence, MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CoachMark } from './components/CoachMark';
import { Page } from './components/Page';
import { TabBar, tabOf, type TabId } from './components/TabBar';
import { AppStateProvider, useApp } from './state/AppState';
import { AddSpot } from './screens/AddSpot';
import { Calibration } from './screens/Calibration';
import { Discover } from './screens/Discover';
import { Filters } from './screens/Filters';
import { Profile } from './screens/Profile';
import { Ready } from './screens/Ready';
import { Saved } from './screens/Saved';
import { Splash } from './screens/Splash';
import { SpotDetail } from './screens/SpotDetail';
import { Top } from './screens/Top';
import { Welcome } from './screens/Welcome';

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppStateProvider>
        <MotionConfig reducedMotion="user">
          <div className="shell pt-safe pb-safe">
            <Screens />
          </div>
        </MotionConfig>
      </AppStateProvider>
    </BrowserRouter>
  );
}

function Screens() {
  const { state } = useApp();
  switch (state.screen) {
    case 'splash':
      return <Splash />;
    case 'welcome':
      return <Welcome />;
    case 'calib':
      return <Calibration />;
    case 'ready':
      return <Ready />;
    case 'app':
      return <InApp />;
  }
}

/** The app after onboarding: one tab above the tab bar, plus the sheets on top. */
function InApp() {
  const { state, dispatch } = useApp();
  const { pathname } = useLocation();
  const onSaved = tabOf(pathname) === 'saved';

  const onTab = (tab: TabId) => {
    dispatch({ type: 'openDetail', id: null });
    if (tab === 'saved' && state.savedGuide === 'unseen') dispatch({ type: 'set', patch: { savedGuide: 'show' } });
  };

  return (
    <div className="relative flex h-full flex-col">
      <div className="relative min-h-0 flex-1">
        <Routes>
          <Route path="/" element={<Discover />} />
          <Route path="/top" element={<Page><Top /></Page>} />
          <Route path="/add" element={<AddSpot />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/you" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <TabBar onSelect={onTab} />
      {onSaved && state.savedGuide === 'show' && !state.detailId && (
        <CoachMark
          key="coach"
          onDone={() => dispatch({ type: 'set', patch: { savedGuide: 'done' } })}
          onTry={() => dispatch({ type: 'set', patch: { savedGuide: 'done', savedView: 'map' } })}
        />
      )}
      <AnimatePresence>{state.filtersOpen && <Filters key="filters" />}</AnimatePresence>
      <AnimatePresence>{state.detailId && <SpotDetail key={state.detailId} id={state.detailId} />}</AnimatePresence>
    </div>
  );
}

