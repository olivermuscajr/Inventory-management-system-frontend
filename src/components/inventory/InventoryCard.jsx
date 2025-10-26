import { Edit2, Trash2, Package } from 'lucide-react';

const InventoryCard = ({ item, onEdit, onDelete }) => {
    const isLowStock = item.quantity < 10;

    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6 border-t-4 border-primary">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                    <div className="bg-orange-100 p-3 rounded-lg">
                        <Package className="text-primary" size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                            {item.category}
                        </span>
                    </div>
                </div>
            </div>

            {item.description && (
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
            )}

            <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                    <p className="text-gray-500 text-xs mb-1">Quantity</p>
                    <p className={`font-bold text-lg ${isLowStock ? 'text-red-500' : 'text-gray-800'}`}>
                        {item.quantity}
                        {isLowStock && <span className="text-xs ml-1">(Low)</span>}
                    </p>
                </div>
                <div>
                    <p className="text-gray-500 text-xs mb-1">Price</p>
                    <p className="font-bold text-lg text-gray-800">${item.price.toFixed(2)}</p>
                </div>
            </div>

            <div className="flex space-x-2 pt-4 border-t border-gray-100">
                <button
                    onClick={() => onEdit(item)}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                    <Edit2 size={16} />
                    <span>Edit</span>
                </button>
                <button
                    onClick={() => onDelete(item.id)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                    <Trash2 size={16} />
                    <span>Delete</span>
                </button>
            </div>
        </div>
    );
};

export default InventoryCard;