import { Package, TrendingUp, AlertCircle, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = ({ inventory }) => {
    const totalProducts = inventory.length;
    const totalValue = inventory.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const lowStock = inventory.filter(item => item.quantity < 10).length;
    const categories = [...new Set(inventory.map(item => item.category))].length;

    const stats = [
        {
            title: 'Total Products',
            value: totalProducts,
            icon: Package,
            color: 'from-blue-500 to-blue-600',
            bgColor: 'bg-blue-50',
            textColor: 'text-blue-600'
        },
        {
            title: 'Total Value',
            value: `$${totalValue.toFixed(2)}`,
            icon: DollarSign,
            color: 'from-green-500 to-green-600',
            bgColor: 'bg-green-50',
            textColor: 'text-green-600'
        },
        {
            title: 'Low Stock',
            value: lowStock,
            icon: AlertCircle,
            color: 'from-red-500 to-red-600',
            bgColor: 'bg-red-50',
            textColor: 'text-red-600'
        },
        {
            title: 'Categories',
            value: categories,
            icon: TrendingUp,
            color: 'from-primary to-secondary',
            bgColor: 'bg-orange-50',
            textColor: 'text-primary'
        }
    ];

    const recentProducts = inventory.slice(-5).reverse();

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
                <p className="text-gray-600">Welcome back! Here's what's happening with your inventory.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`${stat.bgColor} p-3 rounded-lg`}>
                                <stat.icon className={stat.textColor} size={24} />
                            </div>
                        </div>
                        <p className="text-gray-500 text-sm font-medium mb-1">{stat.title}</p>
                        <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="bg-gradient-to-br from-primary to-secondary rounded-xl shadow-lg p-6 text-white">
                    <h3 className="text-xl font-bold mb-2">Quick Actions</h3>
                    <p className="text-white/90 mb-4">Manage your inventory efficiently</p>
                    <div className="space-y-2">
                        <Link
                            to="/inventory"
                            className="block bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg px-4 py-3 transition-colors"
                        >
                            <span className="font-medium">View All Products</span>
                        </Link>
                        <Link
                            to="/reports"
                            className="block bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg px-4 py-3 transition-colors"
                        >
                            <span className="font-medium">Generate Reports</span>
                        </Link>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
                    {recentProducts.length > 0 ? (
                        <div className="space-y-3">
                            {recentProducts.map((product) => (
                                <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div>
                                        <p className="font-medium text-gray-800">{product.name}</p>
                                        <p className="text-sm text-gray-500">{product.category}</p>
                                    </div>
                                    <span className="text-sm font-semibold text-primary">{product.quantity} units</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 text-center py-8">No recent activity</p>
                    )}
                </div>
            </div>

            {/* Low Stock Alert */}
            {lowStock > 0 && (
                <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6">
                    <div className="flex items-start">
                        <AlertCircle className="text-red-500 mt-1" size={24} />
                        <div className="ml-4">
                            <h4 className="text-lg font-bold text-red-800 mb-1">Low Stock Alert!</h4>
                            <p className="text-red-700">
                                You have {lowStock} product{lowStock !== 1 ? 's' : ''} running low on stock.
                                <Link to="/inventory" className="font-semibold underline ml-1">View inventory</Link>
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;