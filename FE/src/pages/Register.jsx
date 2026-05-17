import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Footprints, Eye, EyeOff, Star, User, Mail } from 'lucide-react';
import { api } from '../api/api';

const Register = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (formData.password !== formData.confirmPassword) {
            return setError('Password tidak cocok');
        }
        if (formData.password.length < 6) {
            return setError('Password minimal 6 karakter');
        }

        setLoading(true);

        try {
            await axios.post(api + '/api/users/register', {
                username: formData.username,
                email: formData.email,
                password: formData.password,
            });

            setSuccess('Registrasi berhasil! Selamat datang di Solely 👟');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            const message = err.response?.data?.message || 'Registrasi gagal, coba lagi';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-violet-950 to-black flex items-center justify-center relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542291026-7eec264c27ff')] bg-cover bg-center opacity-10"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80"></div>

            {/* Floating Orbs */}
            <div className="absolute top-10 left-10 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-fuchsia-600/20 rounded-full blur-3xl"></div>

            <div className="relative z-10 w-full max-w-md px-6 py-8">
                {/* Header */}
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-xl rounded-3xl mb-6 border border-white/30 shadow-xl">
                        <Footprints className="w-12 h-12 text-white" />
                    </div>
                    <h1 className="text-6xl font-black text-white tracking-[-3px]">SOLELY</h1>
                    <p className="text-violet-300 mt-2 text-lg flex items-center justify-center gap-2 font-medium">
                        <Star className="w-5 h-5 text-amber-400" fill="currentColor" />
                        NEXT LEVEL SNEAKERS
                    </p>
                </div>

                {/* Card */}
                <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                    <h2 className="text-3xl font-bold text-white text-center mb-1">
                        Join the Movement
                    </h2>
                    <p className="text-violet-200/90 text-center mb-8 text-[15px]">
                        Daftar sekarang dan rasakan vibe sneaker premium
                    </p>

                    {/* Messages */}
                    {success && (
                        <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-2xl text-center text-sm">
                            {success}
                        </div>
                    )}

                    {error && (
                        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 text-red-300 rounded-2xl text-center text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Username */}
                        <div>
                            <label className="text-violet-200 text-sm mb-2 block font-medium">Username</label>
                            <div className="relative group">
                                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-violet-400">
                                    <User size={20} />
                                </div>
                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    required
                                    className="w-full pl-14 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-violet-400 focus:outline-none focus:border-violet-400 focus:bg-white/10 transition-all duration-300"
                                    placeholder="username keren"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="text-violet-200 text-sm mb-2 block font-medium">Email</label>
                            <div className="relative group">
                                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-violet-400">
                                    <Mail size={20} />
                                </div>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full pl-14 pr-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-violet-400 focus:outline-none focus:border-violet-400 focus:bg-white/10 transition-all duration-300"
                                    placeholder="you@email.com"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="text-violet-200 text-sm mb-2 block font-medium">Password</label>
                            <div className="relative group">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-violet-400 focus:outline-none focus:border-violet-400 focus:bg-white/10 transition-all duration-300"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-6 top-1/2 -translate-y-1/2 text-violet-400 hover:text-white transition-colors"
                                >
                                    {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                                </button>
                            </div>
                        </div>

                        {/* Konfirmasi Password */}
                        <div>
                            <label className="text-violet-200 text-sm mb-2 block font-medium">Konfirmasi Password</label>
                            <div className="relative group">
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-violet-400 focus:outline-none focus:border-violet-400 focus:bg-white/10 transition-all duration-300"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-6 top-1/2 -translate-y-1/2 text-violet-400 hover:text-white transition-colors"
                                >
                                    {showConfirmPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                                </button>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 mt-4 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 hover:from-violet-700 hover:via-fuchsia-700 hover:to-pink-700 text-white font-semibold rounded-2xl text-lg transition-all active:scale-[0.97] disabled:opacity-70 shadow-lg shadow-violet-500/30 flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                'Mendaftar...'
                            ) : (
                                <>
                                    Daftar Sekarang <Footprints className="w-5 h-5" />
                                </>
                            )}
                        </button>
                    </form>

                    <p className="text-center text-violet-300 mt-8 text-sm">
                        Sudah punya akun?{' '}
                        <span
                            onClick={() => navigate('/login')}
                            className="text-white font-semibold hover:underline cursor-pointer transition"
                        >
                            Login
                        </span>
                    </p>
                </div>

                <p className="text-center text-violet-400/60 text-xs mt-8">
                    © 2026 Solely • Premium Streetwear
                </p>
            </div>
        </div>
    );
};

export default Register;