import { Edit2, Trash2 } from 'lucide-react';

const InventoryTable = ({ inventory, onEdit, onDelete }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gradient-to-r from-primary to-secondary text-white">
                        <tr>
                            <th className="px-6 py-4 text-left text-sm font-semibold">Product</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold">Category</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold">Quantity</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold">Price</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold">Total Value</th>
                            <th className="px-6 py-4 text-center text-sm font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {inventory.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div>
                                        <p className="font-medium text-gray-900">{item.name}</p>
                                        {item.description && (
                                            <p className="text-sm text-gray-500 truncate max-w-xs">{item.description}</p>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
                                        {item.category}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`font-semibold ${item.quantity < 10 ? 'text-red-500' : 'text-gray-900'}`}>
                                        {item.quantity}
                                        {item.quantity < 10 && <span className="text-xs ml-1">(Low)</span>}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-medium text-gray-900">
                                    ${item.price.toFixed(2)}
                                </td>
                                <td className="px-6 py-4 font-semibold text-green-600">
                                    ${(item.quantity * item.price).toFixed(2)}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex justify-center space-x-2">
                                        <button
                                            onClick={() => onEdit(item)}
                                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                            title="Edit"
                                        >
                                            <Edit2 size={18} />
                                        </button>
                                        <button
                                            onClick={() => onDelete(item.id)}
                                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                            title="Delete"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InventoryTable;