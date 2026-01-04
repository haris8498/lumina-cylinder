import { useState, useCallback } from 'react';
import { AlchemistScene } from '@/components/3d/AlchemistScene';
import { AlchemistLoginForm } from '@/components/AlchemistLoginForm';
import { Dashboard3D } from '@/components/Dashboard3D';

const Index = () => {
  const [activeField, setActiveField] = useState<'none' | 'username' | 'password'>('none');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordRevealed, setIsPasswordRevealed] = useState(false);
  const [isAssembled, setIsAssembled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState('');
  const [hasError, setHasError] = useState(false);

  const handleAssemblyComplete = useCallback(() => {
    setIsAssembled(true);
  }, []);

  const handleLogin = useCallback((user: string, _pass: string) => {
    setLoggedInUser(user);
    setIsLoggedIn(true);
  }, []);

  const handleError = useCallback(() => {
    setHasError(true);
    setTimeout(() => setHasError(false), 500);
  }, []);

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
    setLoggedInUser('');
    setUsername('');
    setPassword('');
    setIsPasswordRevealed(false);
    setActiveField('none');
  }, []);

  if (isLoggedIn) {
    return <Dashboard3D username={loggedInUser} onLogout={handleLogout} />;
  }

  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: '#0a0510' }}>
      {/* 3D Alchemist Scene */}
      <AlchemistScene
        activeField={activeField}
        username={username}
        password={password}
        isPasswordRevealed={isPasswordRevealed}
        isAssembled={isAssembled}
        hasError={hasError}
        onAssemblyComplete={handleAssemblyComplete}
      />
      
      {/* Login Form Overlay */}
      <AlchemistLoginForm
        onUsernameChange={setUsername}
        onPasswordChange={setPassword}
        onFieldFocus={setActiveField}
        onPasswordRevealChange={setIsPasswordRevealed}
        onLogin={handleLogin}
        onError={handleError}
        isAssembled={isAssembled}
      />
      
      {/* Loading state during assembly */}
      {!isAssembled && (
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="text-center">
            <div className="relative w-20 h-20 mx-auto mb-6">
              <div className="absolute inset-0 border-2 border-amber-600/30 rounded-full animate-ping" />
              <div className="absolute inset-2 border-2 border-teal-500/40 rounded-full animate-spin" style={{ animationDuration: '3s' }} />
              <div className="absolute inset-4 border-2 border-violet-500/40 rounded-full animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
              <div className="absolute inset-6 bg-amber-500/20 rounded-full animate-pulse" />
            </div>
            <p className="text-amber-100/50 text-sm tracking-[0.3em] uppercase">
              Awakening the Kyros...
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
