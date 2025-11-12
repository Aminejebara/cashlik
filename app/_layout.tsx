// App.tsx ou layout.tsx
import { LanguageProvider } from '../contexts/LanguageContext';
import AuthPage from './AuthPage';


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
}
