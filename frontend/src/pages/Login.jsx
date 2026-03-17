import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { Mail, Lock, LogIn, Code } from 'lucide-react';

const Login = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const { t } = useTranslation();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex text-gray-900">
            {/* Left Side - Image/Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-brand-900 text-white relative items-center justify-center p-12 overflow-hidden">
                <div className="absolute inset-0 z-0 bg-brand-500 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(20, 184, 166, 0.4) 0%, transparent 50%)' }}></div>
                <div className="relative z-10 max-w-lg">
                    <div className="flex items-center gap-3 mb-8 text-brand-100">
                        <Code className="w-12 h-12" />
                        <h1 className="text-4xl font-bold">Fix My <span className="text-brand-400">City</span></h1>
                    </div>
                    <h2 className="text-3xl font-bold mb-4">Empowering Citizens,<br/>Transforming Cities.</h2>
                    <p className="text-brand-100 text-lg mb-8">
                        Join the platform dedicated to resolving civic issues quickly and transparently. Report problems, track progress, and build a better community together.
                    </p>
                    <div className="flex -space-x-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="w-12 h-12 rounded-full border-2 border-brand-900 bg-brand-800 flex items-center justify-center text-xs font-medium">
                                U{i}
                            </div>
                        ))}
                        <div className="w-12 h-12 rounded-full border-2 border-brand-900 bg-brand-500 flex items-center justify-center text-xs font-bold shadow-lg">
                            +10k
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 bg-gray-50">
                <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                    
                    <div className="text-center mb-8 lg:hidden">
                        <div className="inline-flex items-center gap-2 mb-2 text-brand-600">
                            <Code className="w-8 h-8" />
                            <h1 className="text-2xl font-bold text-gray-900">Fix My <span className="text-brand-500">City</span></h1>
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('auth.login')}</h2>
                    <p className="text-gray-500 mb-8">Welcome back! Please enter your details.</p>

                    {error && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-700">{t('auth.email')}</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <Mail className="h-5 w-5" />
                                </div>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-colors sm:text-sm"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-medium text-gray-700">{t('auth.password')}</label>
                                <a href="#" className="text-xs font-medium text-brand-600 hover:text-brand-500">Forgot password?</a>
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <Lock className="h-5 w-5" />
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-colors sm:text-sm"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-all ${loading ? 'opacity-70 cursor-not-allowed' : 'active:scale-95'}`}
                        >
                            {loading ? (
                                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                            ) : (
                                <>
                                    <LogIn className="w-5 h-5 mr-2" />
                                    {t('auth.login')}
                                </>
                            )}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-sm text-gray-600">
                        Don't have an account?{' '}
                        <Link to="/register" className="font-medium text-brand-600 hover:text-brand-500">
                            {t('auth.register')}
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
