
import React, { useState } from 'react';
import { ViewState } from './types';
import LandingPage from './components/LandingPage';
import RegistrationForm from './components/RegistrationForm';
import SuccessPage from './components/SuccessPage';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.LANDING);
  const [userName, setUserName] = useState<string>('');

  const handleJoinNow = () => {
    setView(ViewState.FORM);
  };

  const handleFormSuccess = (name: string) => {
    setUserName(name);
    setView(ViewState.SUCCESS);
  };

  const handleFormClose = () => {
    setView(ViewState.LANDING);
  };

  const handleReset = () => {
    setUserName('');
    setView(ViewState.LANDING);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {view === ViewState.LANDING && <LandingPage onJoinNow={handleJoinNow} />}
      {view === ViewState.FORM && (
        <>
          <LandingPage onJoinNow={handleJoinNow} />
          <RegistrationForm onSuccess={handleFormSuccess} onClose={handleFormClose} />
        </>
      )}
      {view === ViewState.SUCCESS && <SuccessPage name={userName} onReset={handleReset} />}
    </div>
  );
};

export default App;
