// App.tsx ou layout.tsx


/*
import { LanguageProvider } from '../contexts/LanguageContext';
import AuthPage from './AuthPage';
import HomePage from './HomePage';

export default function App() {
  return (
    <LanguageProvider>
      <AuthPage 
  onAuthSuccess={(userData) => {
    console.log('User authenticated!', userData);
   
  }}
/>
    </LanguageProvider>
  );


}*/


import React from 'react';
import { SafeAreaView, View, Alert } from 'react-native';
import Header from './Home/Header'; // adapte le chemin
import { LanguageProvider } from '../contexts/LanguageContext';
import { ThemeProvider } from '../contexts/ThemeContext';
// Mock minimal providers si tu n'as pas encore les vrais
const LanguageProviderMock = ({ children }: any) => {
  const value = { t: (k: string) => (k === 'header.search' ? 'Rechercher...' : k) };
  return <>{children}</>;
};
const ThemeProviderMock = ({ children }: any) => {
  const value = { theme: 'light' };
  return <>{children}</>;
};

export default function AppTestHeader() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <SafeAreaView style={{ flex: 1 }}>
          <Header
            points={123456}
            onAccountClick={() => Alert.alert('Compte', 'Compte cliqué')}
            onPointsClick={() => Alert.alert('Points', 'Points cliqués')}
          />
          <View style={{ flex: 1 }} />
        </SafeAreaView>
      </ThemeProvider>
    </LanguageProvider>
  );
}
