/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { PoliticsView } from './components/PoliticsView';
import { AboutView } from './components/AboutView';
import { HbiView } from './components/HbiView';
import { MinistriesView } from './components/MinistriesView';
import { JuyaNiAlbumView } from './components/JuyaNiAlbumView';
import { SonsAndDaughtersView } from './components/SonsAndDaughtersView';
import { InviteApostleView } from './components/InviteApostleView';
import { PrayerRequestView } from './components/PrayerRequestView';
import { SupportView } from './components/SupportView';
import { NotificationToast, ToastMessage } from './components/NotificationToast';
import {
  PageId,
  getTabFromPath,
  getPathFromTab,
  getTitleFromTab,
} from './routes';

export default function App() {
  const [activeTab, setActiveTab] = useState<PageId>(() =>
    getTabFromPath(window.location.pathname)
  );
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const navigateTo = useCallback((tab: string) => {
    const resolvedTab = getTabFromPath(getPathFromTab(tab));
    const targetPath = getPathFromTab(resolvedTab);

    if (window.location.pathname !== targetPath) {
      window.history.pushState({ tab: resolvedTab }, '', targetPath);
    }

    setActiveTab(resolvedTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    document.title = getTitleFromTab(activeTab);
  }, [activeTab]);

  useEffect(() => {
    const canonicalPath = getPathFromTab(activeTab);
    if (window.location.pathname !== canonicalPath) {
      window.history.replaceState({ tab: activeTab }, '', canonicalPath);
    }

    const handlePopState = () => {
      setActiveTab(getTabFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const showToast = (title: string, description: string) => {
    setToast({
      id: Date.now().toString(),
      title,
      description,
    });
  };

  const handleLgaRegisteredSuccess = (name: string, lgaName: string, ward: string) => {
    showToast(
      'Registration Successful',
      `Welcome ${name}. You are registered with the Christian Leaders Forum in ${lgaName} LGA (${ward} Ward).`
    );
  };

  const handleEnrollSuccess = (name: string, schoolName: string) => {
    showToast(
      'HBI Application Received',
      `Application for ${name} in ${schoolName} has been submitted to the academic board.`
    );
  };

  const handleInviteSuccess = (hostName: string, eventType: string) => {
    showToast(
      'Apostle Invitation Received',
      `Thank you ${hostName}. Your invitation for ${eventType} has been queued for review.`
    );
  };

  const handlePrayerSuccess = (_name: string, category: string) => {
    showToast(
      'Prayer Request Received',
      `Petition under "${category}" has been placed upon the 24/7 intercessory altar.`
    );
  };

  const handlePledgeSuccess = (donorName: string, project: string) => {
    showToast(
      'Support Pledge Confirmed',
      `Thank you ${donorName} for partnering with us in "${project}".`
    );
  };

  const handleSonsDaughtersSuccess = (fullName: string) => {
    showToast(
      'Welcome to the Family!',
      `Thank you, ${fullName}. Your Sons and Daughters registration with Majalisan Ruhu Maitsarki has been recorded.`
    );
  };

  const openInvitePage = () => navigateTo('invite-the-apostle');
  const openPrayerPage = () => navigateTo('prayer-request');
  const openSupportPage = () => navigateTo('support');

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#18161B] font-sans antialiased overflow-x-clip selection:bg-amber-100 selection:text-amber-900">
      
      {/* Top Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={navigateTo}
        onOpenInvite={openInvitePage}
        onOpenPrayer={openPrayerPage}
        onOpenSupport={openSupportPage}
      />

      {/* Main Content Body */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            onNavigate={navigateTo}
            onOpenInvite={openInvitePage}
            onOpenPrayer={openPrayerPage}
            onOpenSupport={openSupportPage}
          />
        )}

        {activeTab === 'politics' && (
          <PoliticsView
            onRegisteredSuccess={handleLgaRegisteredSuccess}
          />
        )}

        {activeTab === 'about' && (
          <AboutView
            onNavigate={navigateTo}
            onOpenInvite={openInvitePage}
            onOpenSupport={openSupportPage}
          />
        )}

        {activeTab === 'hbi' && (
          <HbiView
            onNavigate={navigateTo}
            onEnrollSuccess={handleEnrollSuccess}
          />
        )}

        {activeTab === 'ministries' && (
          <MinistriesView
            onNavigate={navigateTo}
            onOpenInvite={openInvitePage}
            onOpenPrayer={openPrayerPage}
            onOpenSupport={openSupportPage}
          />
        )}

        {activeTab === 'juya-ni' && (
          <JuyaNiAlbumView
            onOpenSupport={openSupportPage}
          />
        )}

        {activeTab === 'sons-and-daughters' && (
          <SonsAndDaughtersView
            onRegistrationSuccess={handleSonsDaughtersSuccess}
          />
        )}

        {activeTab === 'invite-the-apostle' && (
          <InviteApostleView
            onSuccess={handleInviteSuccess}
          />
        )}

        {activeTab === 'prayer-request' && (
          <PrayerRequestView
            onSuccess={handlePrayerSuccess}
          />
        )}

        {activeTab === 'support' && (
          <SupportView
            onPledgeSuccess={handlePledgeSuccess}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={navigateTo}
        onOpenInvite={openInvitePage}
        onOpenPrayer={openPrayerPage}
        onOpenSupport={openSupportPage}
      />

      {/* Interactive Toast */}
      <NotificationToast
        toast={toast}
        onDismiss={() => setToast(null)}
      />

    </div>
  );
}
