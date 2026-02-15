import { useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';

export default function App() {
  const [rawCards, setCards] = useLocalStorage('cardvault_cards', []);
  const [onboarded, setOnboarded] = useLocalStorage('cardvault_onboarded', false);
  const cards = Array.isArray(rawCards) ? rawCards : (rawCards ? [rawCards] : []);

  const handleOnboardingComplete = (initialCards) => {
    setCards(initialCards);
    setOnboarded(true);
  };

  const handleReset = () => {
    if (window.confirm('Reset CardVault? All cards and data will be cleared.')) {
      setCards([]);
      setOnboarded(false);
    }
  };

  if (!onboarded) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <Dashboard
      cards={cards}
      setCards={setCards}
      onReset={handleReset}
    />
  );
}
