'use client';

import { StrictMode, useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { SupabaseAuthProvider, FallbackAuthProvider } from './context/SupabaseAuthContext';
import App from './App';
import { hasSupabase } from './lib/supabase';

export default function NextAppRoot() {
  useEffect(() => {
    const handler = (event: PromiseRejectionEvent) => {
      const msg = (event.reason as any)?.message ?? String(event.reason);
      if (typeof msg === 'string' && msg.includes('message channel closed before a response was received')) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    window.addEventListener('unhandledrejection', handler);
    return () => window.removeEventListener('unhandledrejection', handler);
  }, []);

  const AuthWrapper = hasSupabase ? SupabaseAuthProvider : FallbackAuthProvider;

  return (
    <StrictMode>
      <BrowserRouter>
        <AuthWrapper>
          <App />
        </AuthWrapper>
      </BrowserRouter>
    </StrictMode>
  );
}

