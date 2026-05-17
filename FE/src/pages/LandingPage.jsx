import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Footprints, Star, ShoppingCart, Heart, User, Menu, X, LogOut } from 'lucide-react';

const LandingPage = () => {
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Cek apakah user sudah login dari cookie
    useEffect(() => {
        const token = getCookie('accessToken');
        setIsLoggedIn(!!token);
    }, []);

    // Fungsi helper untuk mengambil cookie
    const getCookie = (name) => {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop().split(';').shift();
        return null;
    };

    // Fungsi Logout
    const handleLogout = () => {
        // Hapus cookie accessToken
        document.cookie = "accessToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

        setIsLoggedIn(false);
        navigate('/login', { replace: true });
    };

    const featuredProducts = [
        { id: 1, name: "AIR SHADOW 01", price: "1.899.000", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff" },
        { id: 2, name: "NEBULA RUNNER", price: "2.299.000", image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa" },
        { id: 3, name: "VOID WALKER", price: "2.599.000", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86" },
    ];

    return (
        <div className="bg-black text-white overflow-hidden">
            {/* HEADER */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-xl border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Footprints className="w-8 h-8 text-violet-500" />
                        <h1 className="text-3xl font-black tracking-tighter">SOLELY</h1>
                    </div>

                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
                        <a href="#shop" className="hover:text-violet-400 transition">Shop</a>
                        <a href="#collections" className="hover:text-violet-400 transition">Collections</a>
                        <a href="#story" className="hover:text-violet-400 transition">Our Story</a>
                        <a href="#journal" className="hover:text-violet-400 transition">Journal</a>
                    </nav>

                    <div className="flex items-center gap-5">
                        {isLoggedIn ? (
                            <>
                                <button className="hover:text-violet-400 transition">
                                    <User className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 hover:text-red-400 transition text-sm font-medium"
                                >
                                    <LogOut size={18} />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <button
                                onClick={() => navigate('/login')}
                                className="hover:text-violet-400 transition"
                            >
                                <User className="w-5 h-5" />
                            </button>
                        )}

                        <button className="relative hover:text-violet-400 transition">
                            <Heart className="w-5 h-5" />
                        </button>
                        <button className="relative hover:text-violet-400 transition">
                            <ShoppingCart className="w-5 h-5" />
                            <span className="absolute -top-1 -right-1 bg-violet-500 text-[10px] w-4 h-4 rounded-full flex items-center justify-center">3</span>
                        </button>

                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </header>

            {/* HERO SECTION */}
            <section className="min-h-screen pt-20 relative flex items-center justify-center bg-gradient-to-br from-zinc-950 via-black to-violet-950 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542291026-7eec264c27ff')] bg-cover bg-center opacity-30"></div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80"></div>

                <div className="relative z-10 max-w-5xl mx-auto text-center px-6 pt-20">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full mb-6 border border-white/20">
                        <Star className="w-5 h-5 text-amber-400" fill="currentColor" />
                        <span className="uppercase tracking-[3px] text-sm font-medium">New Season 2026</span>
                    </div>

                    <h1 className="text-7xl md:text-8xl font-black tracking-[-4px] leading-none mb-6">
                        STEP INTO<br />
                        THE FUTURE
                    </h1>
                    <p className="text-xl md:text-2xl text-violet-200 max-w-2xl mx-auto mb-10">
                        Premium sneakers engineered for those who move different.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => document.getElementById('shop').scrollIntoView({ behavior: 'smooth' })}
                            className="px-10 py-4 bg-white text-black font-semibold rounded-2xl hover:bg-violet-400 hover:text-white transition-all text-lg active:scale-95 shadow-2xl"
                        >
                            Shop Now
                        </button>
                        {!isLoggedIn && (
                            <button
                                onClick={() => navigate('/register')}
                                className="px-10 py-4 border border-white/50 hover:bg-white/10 font-semibold rounded-2xl transition-all text-lg"
                            >
                                Join the Movement
                            </button>
                        )}
                    </div>
                </div>

                {/* SCROLL INDICATOR - VERSI PREMIUM */}
                <div
                    className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer group"
                    onClick={() => document.getElementById('shop').scrollIntoView({ behavior: 'smooth' })}
                >
                    <div className="relative w-6 h-10 border border-white/40 rounded-full flex items-center justify-center group-hover:border-violet-400 transition-colors">
                        <div className="w-1 h-3 bg-white rounded-full animate-scroll-dot"></div>
                    </div>

                    <div className="mt-4 text-[10px] tracking-[2px] uppercase font-medium text-white/60 group-hover:text-violet-300 transition-colors flex items-center gap-1">
                        SCROLL TO EXPLORE
                        <span className="text-lg leading-none animate-bounce">↓</span>
                    </div>
                </div>
            </section>

            {/* FEATURED PRODUCTS */}
            <section id="shop" className="max-w-7xl mx-auto px-6 py-20">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-5xl font-bold tracking-tight">Featured Drops</h2>
                        <p className="text-violet-400 mt-2">Limited edition. Once they’re gone, they’re gone.</p>
                    </div>
                    <button className="text-violet-400 hover:text-white flex items-center gap-2 text-sm font-medium">
                        View All <span>→</span>
                    </button>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {featuredProducts.map((product) => (
                        <div key={product.id} className="group bg-zinc-900 rounded-3xl overflow-hidden hover:scale-105 transition-all duration-500">
                            <div className="relative h-96 overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-4 right-4 bg-black/70 px-4 py-1 rounded-full text-sm">
                                    New
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold">{product.name}</h3>
                                <p className="text-violet-400 text-sm mt-1">Premium Sneakers</p>
                                <div className="flex justify-between items-center mt-6">
                                    <p className="text-2xl font-semibold">Rp {product.price}</p>
                                    <button className="bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-2xl transition">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* COLLECTION HIGHLIGHT */}
            <section className="bg-gradient-to-r from-violet-950 to-fuchsia-950 py-20">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h2 className="text-5xl font-bold mb-6">Collections</h2>
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <div className="relative h-[500px] rounded-3xl overflow-hidden group cursor-pointer">
                            <img src="https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition" alt="Urban" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                            <div className="absolute bottom-8 left-8">
                                <p className="uppercase tracking-widest text-sm">Signature Series</p>
                                <h3 className="text-4xl font-bold mt-2">URBAN LEGEND</h3>
                            </div>
                        </div>
                        <div className="relative h-[500px] rounded-3xl overflow-hidden group cursor-pointer">
                            <img src="https://images.unsplash.com/photo-1605348532760-6753d2c43329" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition" alt="Performance" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                            <div className="absolute bottom-8 left-8">
                                <p className="uppercase tracking-widest text-sm">Performance Line</p>
                                <h3 className="text-4xl font-bold mt-2">SPEED FORCE</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="bg-black border-t border-white/10 pt-16 pb-8">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <Footprints className="w-8 h-8 text-violet-500" />
                            <h1 className="text-3xl font-black">SOLELY</h1>
                        </div>
                        <p className="text-gray-400">Premium streetwear footwear for the next generation.</p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Shop</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>New Releases</li>
                            <li>Best Sellers</li>
                            <li>Sale</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Support</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>Shipping</li>
                            <li>Returns</li>
                            <li>Size Guide</li>
                            <li>Contact Us</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Stay Connected</h4>
                        <p className="text-gray-400 mb-4">Get early access and exclusive drops.</p>
                        <div className="flex">
                            <input type="email" placeholder="Your email" className="bg-zinc-900 border border-white/20 rounded-l-2xl px-4 py-3 focus:outline-none focus:border-violet-500 w-full" />
                            <button className="bg-violet-600 px-6 rounded-r-2xl font-medium">Join</button>
                        </div>
                    </div>
                </div>

                <div className="text-center text-xs text-gray-500 mt-16 border-t border-white/10 pt-8">
                    © 2026 Solely • All Rights Reserved • Made for those who walk different
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;