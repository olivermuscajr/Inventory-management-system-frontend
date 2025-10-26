import { Package, DollarSign, AlertTriangle, TrendingUp } from 'lucide-react';

const Stats = ({ inventory }) => {
    const totalProducts = inventory.length;
    const totalValue = inventory.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const lowStock = inventory.filter(item => item.quantity < 10).length;
    const avgPrice = totalProducts > 0 ? (totalValue / inventory.reduce((sum, item) => sum + item.quantity, 0)) : 0;

    const stats = [
        {
            title: 'Total Products',
            value: totalProducts,
            icon: Package,
            color: 'bg-blue-500'
        },
        {
            title: 'Total Value',
            value: `$${totalValue.toFixed(2)}`,
            icon: DollarSign,
            color: 'bg-green-500'
        },
        {
            title: 'Low Stock Items',
            value: lowStock,
            icon: AlertTriangle,
            color: 'bg-red-500'
        },
        {
            title: 'Avg Price',
            value: `$${avgPrice.toFixed(2)}`,
            icon: TrendingUp,
            color: 'bg-primary'
        }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary hover:shadow-lg transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-sm font-medium">{stat.title}</p>
                            <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
                        </div>
                        <div className={`${stat.color} p-3 rounded-lg`}>
                            <stat.icon className="text-white" size={24} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Stats;