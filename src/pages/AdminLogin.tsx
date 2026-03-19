import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { Lock, User, AlertCircle, ArrowRight } from 'lucide-react';
import { auth } from '../firebase';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Accept both the display username and the email as valid "username" inputs
    const isValidUsername = username === 'LicenseProlk' || username === 'admin@licenseprolk.com';
    
    if (isValidUsername && password === 'WelCome./@1') {
      try {
        // We'll use the official admin email for Firebase Auth
        await signInWithEmailAndPassword(auth, 'admin@licenseprolk.com', 'WelCome./@1');
        navigate('/admin/dashboard');
      } catch (err: any) {
        // If the user doesn't exist in Firebase Auth yet, we'll show a helpful message
        if (err.code === 'auth/user-not-found') {
          setError('Admin account not found in Firebase. Please use Google Login or create the user in Firebase Console.');
        } else if (err.code === 'auth/wrong-password') {
          setError('Incorrect password.');
        } else {
          setError('Login failed: ' + err.message);
        }
      }
    } else {
      setError('Invalid username or password');
    }
    setLoading(false);
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      const { GoogleAuthProvider, signInWithPopup } = await import('firebase/auth');
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate('/admin/dashboard');
    } catch (err: any) {
      setError('Google login failed: ' + err.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-[2rem] shadow-2xl border border-gray-100">
        <div className="text-center">
          <div className="bg-blue-900 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
            <Lock className="text-white" size={32} />
          </div>
          <h2 className="text-3xl font-black text-blue-900">Admin Portal</h2>
          <p className="mt-2 text-gray-500">Secure access for LicenseProlk management</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 text-sm font-medium border border-red-100 animate-in fade-in duration-300">
              <AlertCircle size={20} />
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Username</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="Enter username"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-blue-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-800 transition-all shadow-xl hover:shadow-2xl active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
            {!loading && <ArrowRight size={20} />}
          </button>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-gray-400">Or continue with</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-white text-gray-700 px-8 py-4 rounded-xl font-bold border border-gray-200 hover:bg-gray-50 transition-all shadow-sm hover:shadow-md active:scale-95 disabled:opacity-50"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
            Google Login (Default Admin)
          </button>
        </form>

        <div className="text-center pt-4">
          <Link to="/" className="text-sm text-gray-400 hover:text-blue-600 transition-colors">
            Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
