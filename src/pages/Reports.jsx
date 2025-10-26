import { BarChart3, PieChart, TrendingUp, Download } from 'lucide-react';

const Reports = ({ inventory }) => {
    const categoryData = inventory.reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + item.quantity;
        return acc;
    }, {});

    const totalValue = inventory.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const valueByCategory = inventory.reduce((acc, item) => {
        const value = item.price * item.quantity;
        acc[item.category] = (acc[item.category] || 0) + value;
        return acc;
    }, {});

    return (
        <div>
            <div className="flex justify-between items-start mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">Reports & Analytics</h1>
                    <p className="text-gray-600">Insights and statistics about your inventory.</p>
                </div>
                <button className="bg-primary hover:bg-secondary text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center space-x-2">
                    <Download size={20} />
                    <span>Export Report</span>
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                    <BarChart3 size={32} className="mb-4 opacity-80" />
                    <p className="text-white/90 text-sm mb-1">Total Items</p>
                    <p className="text-3xl font-bold">{inventory.reduce((sum, item) => sum + item.quantity, 0)}</p>
                </div>

                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                    <TrendingUp size={32} className="mb-4 opacity-80" />
                    <p className="text-white/90 text-sm mb-1">Total Value</p>
                    <p className="text-3xl font-bold">${totalValue.toFixed(2)}</p>
                </div>

                <div className="bg-gradient-to-br from-primary to-secondary rounded-xl shadow-lg p-6 text-white">
                    <PieChart size={32} className="mb-4 opacity-80" />
                    <p className="text-white/90 text-sm mb-1">Categories</p>
                    <p className="text-3xl font-bold">{Object.keys(categoryData).length}</p>
                </div>
            </div>

            {/* Category Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="bg-white rounded-xl shadow-md p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-6">Quantity by Category</h3>
                    <div className="space-y-4">
                        {Object.entries(categoryData).map(([category, quantity]) => {
                            const total = Object.values(categoryData).reduce((sum, q) => sum + q, 0);
                            const percentage = ((quantity / total) * 100).toFixed(1);

                            return (
                                <div key={category}>
                                    <div className="flex justify-between mb-2">
                                        <span className="font-medium text-gray-700">{category}</span>
                                        <span className="text-gray-600">{quantity} items ({percentage}%)</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-3">
                                        <div
                                            className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all duration-500"
                                            style={{ width: `${percentage}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-6">Value by Category</h3>
                    <div className="space-y-4">
                        {Object.entries(valueByCategory).map(([category, value]) => {
                            const percentage = ((value / totalValue) * 100).toFixed(1);

                            return (
                                <div key={category}>
                                    <div className="flex justify-between mb-2">
                                        <span className="font-medium text-gray-700">{category}</span>
                                        <span className="text-gray-600">${value.toFixed(2)} ({percentage}%)</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-3">
                                        <div
                                            className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-500"
                                            style={{ width: `${percentage}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Top Products */}
            <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Top Products by Value</h3>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 px-4 font-semibold text-gray-700">Product</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                                <th className="text-right py-3 px-4 font-semibold text-gray-700">Quantity</th>
                                <th className="text-right py-3 px-4 font-semibold text-gray-700">Price</th>
                                <th className="text-right py-3 px-4 font-semibold text-gray-700">Total Value</th>
                            </tr>
                        </thead>
                        <tbody>
                            {inventory
                                .sort((a, b) => (b.price * b.quantity) - (a.price * a.quantity))
                                .slice(0, 10)
                                .map((item) => (
                                    <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                                        <td className="py-3 px-4">
                                            <div className="flex items-center">
                                                <span className="font-medium text-gray-800">{item.name}</span>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className="text-sm bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                                                {item.category}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-right text-gray-700">{item.quantity}</td>
                                        <td className="py-3 px-4 text-right text-gray-700">${item.price.toFixed(2)}</td>
                                        <td className="py-3 px-4 text-right font-semibold text-green-600">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Reports;