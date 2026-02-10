import { Users, Rocket, Heart, Coffee } from "lucide-react";

export default function About() {
    return (
        <div className="bg-white dark:bg-gray-950 transition-colors duration-300">
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">Our Mission</h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400">
                            We're on a mission to simplify the way developers handle authentication. Our goal is to provide a secure, scalable, and easy-to-use foundation for every project.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Built by developers, for developers</h2>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                Tecobit started as a small project to solve a recurring problem: setting up auth shouldn't take days. We've distilled years of experience into this boilerplate so you can focus on building your features.
                            </p>
                            <div className="space-y-4">
                                {[
                                    { icon: <Users size={20} />, text: "Community driven development" },
                                    { icon: <Rocket size={20} />, text: "Modern tech stack (React 19, Tailwind v4)" },
                                    { icon: <Heart size={20} />, text: "Focused on user experience" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                                        <div className="text-blue-600 dark:text-blue-400">{item.icon}</div>
                                        <span className="font-medium">{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-4">
                                <div className="h-48 bg-blue-100 dark:bg-blue-900/20 rounded-2xl" />
                                <div className="h-64 bg-indigo-100 dark:bg-indigo-900/20 rounded-2xl" />
                            </div>
                            <div className="space-y-4 pt-8">
                                <div className="h-64 bg-purple-100 dark:bg-purple-900/20 rounded-2xl" />
                                <div className="h-48 bg-blue-200 dark:bg-blue-800/20 rounded-2xl" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-blue-600 rounded-[3rem] p-12 text-center text-white">
                        <Coffee className="mx-auto mb-6 opacity-80" size={48} />
                        <h2 className="text-3xl font-bold mb-4">Want to grab a coffee?</h2>
                        <p className="text-blue-100 mb-8 max-w-xl mx-auto">
                            We're always looking for contributors and partners. Join our Discord community or reach out directly.
                        </p>
                        <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg">
                            Get in Touch
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}