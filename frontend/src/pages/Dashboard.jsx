import { useAuth } from "../context/AuthContext";
import { BarChart3, Users, Activity, CreditCard, ArrowUpRight, ArrowDownRight, ArrowRight } from "lucide-react";

export default function Dashboard() {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300 p-6 md:p-10">
            <div className="max-w-7xl mx-auto">
                <header className="mb-10">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Welcome back, <span className="text-blue-600 dark:text-blue-400">{user?.name}</span> 👋
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">Here's what's happening with your projects today.</p>
                </header>

                {/* Stats Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    {[
                        { label: "Total Users", value: "2,543", change: "+12.5%", positive: true, icon: <Users size={20} /> },
                        { label: "Active Sessions", value: "184", change: "+5.2%", positive: true, icon: <Activity size={20} /> },
                        { label: "Revnue (MTD)", value: "$12,450", change: "-2.1%", positive: false, icon: <CreditCard size={20} /> },
                        { label: "Uptime", value: "99.9%", change: "Stable", positive: true, icon: <BarChart3 size={20} /> }
                    ].map((stat, i) => (
                        <div key={i} className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg">
                                    {stat.icon}
                                </div>
                                <span className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${stat.positive
                                        ? "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400"
                                        : "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400"
                                    }`}>
                                    {stat.positive ? <ArrowUpRight size={12} className="mr-1" /> : <ArrowDownRight size={12} className="mr-1" />}
                                    {stat.change}
                                </span>
                            </div>
                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</h3>
                        </div>
                    ))}
                </div>

                {/* Content Grid */}
                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <section className="bg-white dark:bg-gray-900 rounded-3xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
                            <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Active Projects</h2>
                            <div className="space-y-4">
                                {["E-commerce Platform", "Marketing Site", "Mobile App API"].map((project, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer group">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white ${i === 0 ? "bg-blue-500" : i === 1 ? "bg-indigo-500" : "bg-purple-500"
                                                }`}>
                                                {project[0]}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-900 dark:text-white">{project}</h4>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">Modified 2 hours ago</p>
                                            </div>
                                        </div>
                                        <ArrowRight size={18} className="text-gray-400 group-hover:text-blue-500 transition-colors" />
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    <section className="bg-white dark:bg-gray-900 rounded-3xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
                        <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Recent Activity</h2>
                        <div className="space-y-6">
                            {[
                                { user: "Sarah J.", action: "created a new project", time: "10m ago" },
                                { user: "Mike R.", action: "updated permissions", time: "1h ago" },
                                { user: "Emma W.", action: "logged in from Tokyo", time: "3h ago" },
                                { user: "Alex B.", action: "deleted a project", time: "5h ago" }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0" />
                                    <div>
                                        <p className="text-sm text-gray-700 dark:text-gray-300">
                                            <span className="font-bold">{item.user}</span> {item.action}
                                        </p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}