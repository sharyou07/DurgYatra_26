import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CommunityProvider } from './context/CommunityContext';
import { DiscoveryProvider } from './context/DiscoveryContext';
import { PostProvider } from './context/PostContext';
import { TrekProvider } from './context/TrekContext';

import { MainLayout } from './layouts/MainLayout';
import { AdminLayout } from './layouts/AdminLayout';

import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { FortDetailPage } from './pages/FortDetailPage';
import { SuggestDiscoveryPage } from './pages/SuggestDiscoveryPage';
import { CommunityPage } from './pages/CommunityPage';
import { ProfilePage } from './pages/ProfilePage';
import { TrekStartPage } from './pages/TrekStartPage';
import { ActiveTrekPage } from './pages/ActiveTrekPage';
import { TrekSharePage } from './pages/TrekSharePage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminDiscoveriesPage } from './pages/AdminDiscoveriesPage';

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CommunityProvider>
          <DiscoveryProvider>
            <PostProvider>
              <TrekProvider>
                <Routes>
                  {/* Public Landing & Authentication */}
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/onboarding" element={<OnboardingPage />} />

                  {/* Active Trek Full-screen Cockpit */}
                  <Route path="/trek/active" element={<ActiveTrekPage />} />

                  {/* Main Consumer Web Application Routes */}
                  <Route element={<MainLayout />}>
                    <Route path="/home" element={<HomePage />} />
                    <Route path="/explore" element={<ExplorePage />} />
                    <Route path="/fort/:id" element={<FortDetailPage />} />
                    <Route path="/fort/:id/suggest" element={<SuggestDiscoveryPage />} />
                    <Route path="/community" element={<CommunityPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/trek/start" element={<TrekStartPage />} />
                    <Route path="/trek/share" element={<TrekSharePage />} />
                  </Route>

                  {/* Admin Protected Routes */}
                  <Route element={<AdminLayout />}>
                    <Route path="/admin" element={<AdminDashboardPage />} />
                    <Route path="/admin/discoveries" element={<AdminDiscoveriesPage />} />
                  </Route>

                  {/* Fallback */}
                  <Route path="*" element={<Navigate to="/home" replace />} />
                </Routes>
              </TrekProvider>
            </PostProvider>
          </DiscoveryProvider>
        </CommunityProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
