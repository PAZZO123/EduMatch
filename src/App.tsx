/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Authentication and all data come from the FastAPI backend (see src/services/api.ts, docs/API.md).

import React, { useState, useEffect } from 'react';
import { AnimatedBackdrop } from './components/AnimatedBackdrop';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { DashboardScreen } from './components/DashboardScreen';
import { StudentPlacementScreen } from './components/StudentPlacementScreen';
import { StudentsScreen } from './components/StudentsScreen';
import { SchoolsScreen } from './components/SchoolsScreen';
import { ResponsibleAIScreen } from './components/ResponsibleAIScreen';
import { AcceptanceGate } from './components/AcceptanceGate';
import { DataCohortScreen } from './components/DataCohortScreen';
import { ReviewExportScreen } from './components/ReviewExportScreen';
import { HistoryScreen } from './components/HistoryScreen';
import { UserManagement } from './components/UserManagement';
import { MyAccountScreen } from './components/MyAccountScreen';
import { AccessRestricted } from './components/AccessRestricted';
import { LandingPage } from './components/LandingPage';
import { AdminLogin } from './components/AdminLogin';
import { BackendSettingsModal } from './components/BackendSettingsModal';
import { api, UNAUTHORIZED_EVENT } from './services/api';
import { authService, UserAccount } from './services/auth';
import { DashboardMetrics, Offer } from './types';

export default function App() {
  // Routes: 'landing' | 'login' | 'admin'
  const [route, setRoute] = useState<'landing' | 'login' | 'admin'>('landing');
  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => authService.isAuthenticated());
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => authService.getCurrentUser());

  const [activeRunId, setActiveRunId] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState<string | undefined>(undefined);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [runError, setRunError] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);

  const loadInitialData = async () => {
    try {
      const [sum, offersRes] = await Promise.all([
        api.getCohortSummary(),
        api.getOffers()
      ]);
      setActiveRunId(sum.active_run_id);
      setOffers(offersRes.offers);

      if (sum.active_run_id) {
        const propRes = await api.getProposals(sum.active_run_id);
        setMetrics(propRes.metrics);
      } else {
        setMetrics(null);
      }
    } catch {
      // API warming up
    }
  };

  useEffect(() => {
    // Confirm the cached sign-in with the server, then load data with the live session.
    authService.restoreSession().then(user => {
      setIsAuthenticated(!!user);
      setCurrentUser(user);
      if (user) loadInitialData();
    });
    // Any 401 from the API (expired session, deactivated account) returns to the login screen.
    const onUnauthorized = () => {
      authService.logout();
      setIsAuthenticated(false);
      setCurrentUser(null);
      setRoute(current => (current === 'admin' ? 'login' : current));
    };
    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
  }, []);

  // Mobile navigation: close the off-canvas drawer with Escape.
  useEffect(() => {
    if (!mobileNavOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileNavOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileNavOpen]);

  const handleRunEngine = async () => {
    setIsRunning(true);
    setRunError(null);
    try {
      const res = await api.runPlacement('AI_ASSISTED');
      setActiveRunId(res.run_id);
      setMetrics(res.metrics);
      const offersRes = await api.getOffers();
      setOffers(offersRes.offers);
      setCurrentView('placement');
    } catch (err: any) {
      setRunError(err.message || 'The placement run failed.');
    } finally {
      setIsRunning(false);
    }
  };

  const handleDrillStudent = (studentId?: string) => {
    setSelectedStudentId(studentId);
    setCurrentView('placement');
  };

  // Auth Flow Handlers
  const handleExplorePlatform = () => {
    if (authService.isAuthenticated()) {
      setIsAuthenticated(true);
      setCurrentUser(authService.getCurrentUser());
      setRoute('admin');
      setCurrentView('dashboard');
    } else {
      setRoute('login');
    }
  };

  const handleSignIn = () => {
    if (authService.isAuthenticated()) {
      setIsAuthenticated(true);
      setCurrentUser(authService.getCurrentUser());
      setRoute('admin');
      setCurrentView('dashboard');
    } else {
      setRoute('login');
    }
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setCurrentUser(authService.getCurrentUser());
    setRoute('admin');
    setCurrentView('dashboard');
    loadInitialData();
  };

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    setCurrentUser(null);
    setRoute('login');
  };

  const handleBackToLanding = () => {
    setRoute('landing');
  };

  // Route 1: Landing Page
  if (route === 'landing') {
    return (
      <LandingPage
        onExplorePlatform={handleExplorePlatform}
        onSignIn={handleSignIn}
        isSignedIn={isAuthenticated}
      />
    );
  }

  // Route 2: Admin Login
  if (route === 'login') {
    return (
      <AdminLogin
        onLoginSuccess={handleLoginSuccess}
        onBackToLanding={handleBackToLanding}
      />
    );
  }

  // Route 3: Protected Admin Portal Guard
  if (route === 'admin' && !isAuthenticated) {
    return (
      <AdminLogin
        onLoginSuccess={handleLoginSuccess}
        onBackToLanding={handleBackToLanding}
      />
    );
  }

  // Check role permission for the active view
  const userRole = currentUser?.role;
  const isViewPermitted = authService.hasPermission(userRole, currentView);

  const approvedCount = metrics ? metrics.approved_count : 0;
  const pendingCount = metrics ? metrics.assigned_count - metrics.approved_count : 0;

  return (
    <div className="flex h-dvh bg-transparent text-ink overflow-hidden font-sans antialiased">
      {/* Animated glassmorphism backdrop shared by every dashboard */}
      <AnimatedBackdrop />

      {/* Mobile drawer backdrop */}
      {mobileNavOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileNavOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden cursor-default"
        />
      )}

      {/* 5. Role-Filtered Sidebar (off-canvas drawer on mobile) */}
      <Sidebar
        currentView={currentView}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
        onSelectView={view => {
          setSelectedStudentId(undefined);
          setCurrentView(view);
          setMobileNavOpen(false);
        }}
        onOpenLanding={handleBackToLanding}
        onOpenSettings={() => setSettingsOpen(true)}
        onLogout={handleLogout}
        pendingReviewCount={pendingCount}
      />

      {/* Main Content Workspace */}
      <div className="relative z-10 flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* 2 & 10. Role-Aware Admin Header */}
        <TopHeader
          currentView={currentView}
          onNavigateView={setCurrentView}
          onOpenMobileNav={() => setMobileNavOpen(true)}
          mobileNavOpen={mobileNavOpen}
          onRunEngine={handleRunEngine}
          onOpenSettings={() => setSettingsOpen(true)}
          onLogout={handleLogout}
          activeRunId={activeRunId}
          isRunning={isRunning}
          approvedCount={approvedCount}
        />

        {/* 8. Protected View Router with Permission Enforcement */}
        <main id="admin-main" className="flex-1 overflow-y-auto overflow-x-hidden bg-transparent">
          {runError && (
            <div role="alert" className="mx-4 sm:mx-6 lg:mx-8 mt-4 sm:mt-6 p-3 rounded-xl border border-rose-200 bg-rose-50 text-xs text-[#DC2626] flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
              <span>
                <strong>Run not started:</strong> {runError}
              </span>
              <button onClick={() => setRunError(null)} className="font-bold underline shrink-0 cursor-pointer self-start sm:self-auto">
                Dismiss
              </button>
            </div>
          )}
          {!isViewPermitted ? (
            <AccessRestricted
              currentRole={userRole}
              requestedPage={currentView.toUpperCase()}
              onReturnDashboard={() => setCurrentView('dashboard')}
            />
          ) : (
            <>
              {currentView === 'dashboard' && (
                <DashboardScreen
                  metrics={metrics}
                  offers={offers}
                  onNavigateToPlacement={handleDrillStudent}
                  onNavigateToSchools={() => setCurrentView('schools')}
                  onRunEngine={handleRunEngine}
                />
              )}

              {currentView === 'data' && (
                <DataCohortScreen
                  onRunCompleted={(runId, runMetrics) => {
                    setActiveRunId(runId);
                    setMetrics(runMetrics);
                    api.getOffers().then(res => setOffers(res.offers)).catch(() => undefined);
                  }}
                  onNavigateWorkspace={() => handleDrillStudent(undefined)}
                  onCohortChanged={loadInitialData}
                />
              )}

              {currentView === 'review' && (
                <ReviewExportScreen activeRunId={activeRunId} onResetCohort={loadInitialData} />
              )}

              {currentView === 'history' && <HistoryScreen onOpenPlacements={() => setCurrentView('placement')} />}

              {currentView === 'placement' && (
                <StudentPlacementScreen
                  initialStudentId={selectedStudentId}
                  onRefreshProposals={loadInitialData}
                />
              )}

              {currentView === 'students' && (
                <StudentsScreen
                  onSelectStudent={handleDrillStudent}
                  activeRunId={activeRunId}
                />
              )}

              {currentView === 'schools' && (
                <SchoolsScreen />
              )}

              {currentView === 'responsible_ai' && (
                <ResponsibleAIScreen />
              )}

              {currentView === 'analytics' && (
                <DashboardScreen
                  metrics={metrics}
                  offers={offers}
                  onNavigateToPlacement={handleDrillStudent}
                  onNavigateToSchools={() => setCurrentView('schools')}
                  onRunEngine={handleRunEngine}
                />
              )}

              {currentView === 'users' && (
                <UserManagement />
              )}

              {currentView === 'account' && (
                <MyAccountScreen
                  currentUser={currentUser}
                  onUserUpdated={() => setCurrentUser(authService.getCurrentUser())}
                />
              )}

              {currentView === 'acceptance' && (
                <AcceptanceGate />
              )}
            </>
          )}
        </main>
      </div>

      {/* Backend & API Settings Modal */}
      <BackendSettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onBackendChanged={loadInitialData}
      />
    </div>
  );
}
