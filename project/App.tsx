import { useState } from 'react';
import { TravelLandingPage } from './components/travel/TravelLandingPage';
import { PrivacyPolicy } from './components/PrivacyPolicy';

type PageType = 'home' | 'privacy';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const navigateToPrivacy = () => setCurrentPage('privacy');
  const navigateToHome = () => setCurrentPage('home');

  if (currentPage === 'privacy') {
    return <PrivacyPolicy onBack={navigateToHome} />;
  }

  return <TravelLandingPage onNavigateToPrivacy={navigateToPrivacy} />;
}