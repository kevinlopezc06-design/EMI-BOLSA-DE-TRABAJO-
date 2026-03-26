import React from 'react';
import { Navbar } from '../components/shared/Navbar';
import { User } from '../types/database';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
  onNavigate: (view: string) => void;
}

export const Layout = ({ children, user, onLogout, onNavigate }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-emi-cream font-sans">
      <Navbar 
        user={user} 
        onLogout={onLogout} 
        onNavigate={onNavigate} 
        onLoginClick={() => onNavigate('login')}
        onHomeClick={() => onNavigate('home')}
      />
      <main>
        {children}
      </main>
    </div>
  );
};
