import React, { useState } from 'react';
import { LogoIcon } from './icons/LogoIcon';
import { User } from '../types';
import { GoogleIcon } from './icons/GoogleIcon';
import { PhoneIcon } from './icons/PhoneIcon';

interface LoginPageProps {
  onLoginSuccess: (user: User) => void;
  onNavigateToSignup: () => void;
}

type LoginMethod = 'email' | 'phone';

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onNavigateToSignup }) => {
  const [loginMethod, setLoginMethod] = useState<LoginMethod>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
        const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
        const inputPassword = password;

        const userRecord = storedUsers.find((u: any) => {
            if (loginMethod === 'email') {
                return u.email === email && u.password === inputPassword;
            } else {
                return u.phone === phone && u.password === inputPassword;
            }
        });

        if (userRecord) {
          const { password: _, ...userToLogin } = userRecord;
          onLoginSuccess(userToLogin);
        } else {
          setError('Invalid credentials or user not found.');
        }
    } catch (err) {
        console.error("Failed to process login", err);
        setError("An error occurred. Please try again.");
    }
  };

  const handleGoogleLogin = () => {
    setError('');
    const googleEmail = prompt("Please enter your Google email address to simulate Sign-In:");
    if (!googleEmail || !googleEmail.trim()) {
        return; // Exit if user cancels or enters nothing.
    }

    try {
        const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
        const existingUser = storedUsers.find((u: any) => u.email === googleEmail);

        if (existingUser) {
            // User already exists, proceed to log in.
            const { password: _, ...userToLogin } = existingUser;
            onLoginSuccess(userToLogin);
        } else {
            // User does not exist, create a new account, then log in.
            const newUser: User = {
                id: `google-${Date.now().toString()}`,
                name: googleEmail.split('@')[0] || 'Google User',
                email: googleEmail,
                phone: '', // Google sign-up doesn't provide a phone number
            };

            const newUserForStorage = {
                ...newUser,
                password: `mock-google-password-${Date.now()}` // Mock password for storage
            };
            
            const updatedUsers = [...storedUsers, newUserForStorage];
            localStorage.setItem('users', JSON.stringify(updatedUsers));

            // Log in with the newly created user object.
            onLoginSuccess(newUser);
        }
    } catch (err) {
        console.error("Failed to process Google login:", err);
        setError("An error occurred during Google Sign-In. Please try again.");
    }
  };


  const renderInputFields = () => {
    if (loginMethod === 'email') {
        return (
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Email Address
                </label>
                <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 mt-1 text-gray-800 bg-gray-100 border border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
                />
            </div>
        )
    }
    return (
        <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Phone Number
            </label>
            <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3 py-2 mt-1 text-gray-800 bg-gray-100 border border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
            />
        </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
        <div className="flex flex-col items-center">
          <LogoIcon className="w-16 h-16 mb-4 text-primary-DEFAULT" />
          <h1 className="text-2xl font-bold text-center text-gray-800 dark:text-white">
            Login to College Chat
          </h1>
        </div>

        <div className="flex border-b border-gray-200 dark:border-gray-700">
            <button
                onClick={() => setLoginMethod('email')}
                className={`flex-1 py-2 text-sm font-medium text-center transition-colors ${loginMethod === 'email' ? 'border-b-2 border-primary-DEFAULT text-primary-DEFAULT' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}
            >
                Email
            </button>
            <button
                onClick={() => setLoginMethod('phone')}
                className={`flex-1 py-2 text-sm font-medium text-center transition-colors ${loginMethod === 'phone' ? 'border-b-2 border-primary-DEFAULT text-primary-DEFAULT' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}
            >
                Phone
            </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {renderInputFields()}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 mt-1 text-gray-800 bg-gray-100 border border-gray-300 rounded-md shadow-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
            />
          </div>
          {error && <p className="text-sm text-center text-red-500">{error}</p>}
          <div>
            <button
              type="submit"
              className="w-full px-4 py-2 font-semibold text-white transition-colors duration-300 rounded-md bg-primary-DEFAULT hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT"
            >
              Log In
            </button>
          </div>
        </form>
        <div className="flex items-center justify-center space-x-2">
            <span className="w-full h-px bg-gray-300 dark:bg-gray-600"></span>
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">OR</span>
            <span className="w-full h-px bg-gray-300 dark:bg-gray-600"></span>
        </div>
        <button
          onClick={handleGoogleLogin}
          type="button"
          className="w-full flex items-center justify-center px-4 py-2 font-medium text-gray-700 dark:text-gray-200 transition-colors duration-300 bg-white border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT"
        >
          <GoogleIcon className="w-5 h-5 mr-3" />
          Sign in with Google
        </button>
        <p className="mt-4 text-sm text-center text-gray-600 dark:text-gray-400">
            Don't have an account?{' '}
            <button onClick={onNavigateToSignup} className="font-medium text-primary-DEFAULT hover:underline">
                Sign Up
            </button>
        </p>

      </div>
    </div>
  );
};

export default LoginPage;
