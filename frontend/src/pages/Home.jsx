import { ArrowRight, Shield, Zap, Globe, Github } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="bg-white dark:bg-gray-950 transition-colors duration-300">
            {/* Hero Section */}
            <section className="relative py-20 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-6xl opacity-20 pointer-events-none">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-[120px]" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500 rounded-full blur-[120px]" />
                </div>

                <div className="container max-auto px-6 text-center relative z-10">
                    <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
                        Secure Auth for Your <br />
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Next Big Project</span>
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
                        A robust, pre-configured authentication system built with React, Tailwind CSS, and Node.js. Ready to scale with your dreams.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-500/25 active:scale-95">
                            Get Started Free
                            <ArrowRight size={20} />
                        </Link>
                        <a href="https://github.com" className="bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 border border-gray-200 dark:border-gray-700">
                            <Github size={20} />
                            View on GitHub
                        </a>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 border-t border-gray-100 dark:border-gray-900 bg-gray-50/50 dark:bg-gray-900/20">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Why choose Tecobit?</h2>
                        <p className="text-gray-600 dark:text-gray-400">Everything you need to ship your SaaS in record time.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Shield size={24} />,
                                title: "Enterprise Security",
                                desc: "JWT-based authentication with secure cookie storage and CSRF protection out of the box."
                            },
                            {
                                icon: <Zap size={24} />,
                                title: "Lightning Fast",
                                desc: "Optimized for speed with Vite and Tailwind v4, ensuring sub-second load times and silky smooth UI."
                            },
                            {
                                icon: <Globe size={24} />,
                                title: "Ready to Scale",
                                desc: "Clean architecture that separates concerns, making it easy to grow from MVP to millions of users."
                            }
                        ].map((feature, i) => (
                            <div key={i} className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{feature.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                                    {feature.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
