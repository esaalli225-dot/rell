
import React from 'react';
import { CloseIcon, QuestionIcon, UserIcon, GoogleIcon } from '../constants';

interface LoginPageProps {
  onLogin: () => void;
  onGoogleLogin: () => void;
  onSwitchToSignup: () => void;
}

const AuthButton: React.FC<{icon: React.ReactNode; label: string; onClick?: () => void; className?: string}> = ({ icon, label, onClick, className }) => (
    <button onClick={onClick} className={`w-full flex items-center justify-center p-3 border border-gray-300 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors ${className}`}>
        <div className="w-5 mr-4">{icon}</div>
        <span className="flex-grow text-center">{label}</span>
    </button>
);

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onGoogleLogin, onSwitchToSignup }) => {
  return (
    <div className="w-screen h-screen bg-white text-black flex flex-col">
      <header className="p-4 flex items-center justify-between">
        <CloseIcon className="w-6 h-6 text-gray-500 cursor-pointer" />
        <QuestionIcon className="w-6 h-6 text-gray-500 cursor-pointer" />
      </header>

      <main className="flex-grow flex flex-col justify-center items-center px-8">
        <div className="w-full max-w-sm text-center">
            <h1 className="text-3xl font-bold mb-3">Log in to Reelify</h1>
            <p className="text-gray-500 mb-8 text-sm">Manage your account, check notifications, comment on videos, and more.</p>

            <div className="space-y-4">
                <AuthButton 
                    icon={<UserIcon className="text-gray-600"/>}
                    label="Use phone / email / username"
                    onClick={onLogin}
                />
                <AuthButton 
                    icon={<GoogleIcon />}
                    label="Continue with Google"
                    onClick={onGoogleLogin}
                />
            </div>
        </div>
      </main>

      <footer className="shrink-0">
        <div className="px-8 py-4 text-center text-xs text-gray-500 border-t">
            By continuing, you agree to Reelify's <a href="#" className="font-semibold text-black">Terms of Service</a> and confirm that you have read Reelify's <a href="#" className="font-semibold text-black">Privacy Policy</a>.
        </div>
        <div className="bg-gray-100 p-6 text-center">
            <p className="text-sm">
                Don't have an account?{' '}
                <button onClick={onSwitchToSignup} className="text-red-500 font-semibold hover:underline">Sign up</button>
            </p>
        </div>
      </footer>
    </div>
  );
};

export default LoginPage;
