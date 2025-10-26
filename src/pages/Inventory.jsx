import { useState } from 'react';
import { Plus, Grid, List, Search } from 'lucide-react';
import Stats from '../components/Stats';
import InventoryForm from '../components/inventory/InventoryForm';
import InventoryCard from '../components/inventory/InventoryCard';
import InventoryTable from '../components/inventory/InventoryTable';
import Modal from '../components/Modal';

const Inventory = ({ inventory, setInventory }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editItem, setEditItem] = useState(null);
    const [viewMode, setViewMode] = useState('grid');
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');

    const handleAddProduct = (formData) => {
        const newProduct = {
            ...formData,
            id: Date.now()
        };
        setInventory([...inventory, newProduct]);
        setIsModalOpen(false);
    };

    const handleUpdateProduct = (formData) => {
        setInventory(inventory.map(item =>
            item.id === formData.id ? formData : item
        ));
        setEditItem(null);
        setIsModalOpen(false);
    };

    const handleDeleteProduct = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            setInventory(inventory.filter(item => item.id !== id));
        }
    };

    const handleEditProduct = (item) => {
        setEditItem(item);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditItem(null);
    };

    // Filter and search logic
    const filteredInventory = inventory.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
        return matchesSearch && matchesCategory;
    });

    const categories = ['all', ...new Set(inventory.map(item => item.category))];

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Inventory Management</h1>
                <p className="text-gray-600">Manage and track all your products in one place.</p>
            </div>

            <Stats inventory={inventory} />

            {/* Search and Filter */}
            <div className="bg-white rounded-lg shadow-md p-4 mb-6">
                <div className="flex flex-col lg:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                        />
                    </div>
                    <select
                        value={filterCategory}
                        onChange={(e) => setFilterCategory(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    >
                        {categories.map(category => (
                            <option key={category} value={category}>
                                {category === 'all' ? 'All Categories' : category}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
                <h2 className="text-2xl font-bold text-gray-800">
                    Products ({filteredInventory.length})
                </h2>

                <div className="flex space-x-3">
                    <div className="flex bg-white rounded-lg shadow-sm border border-gray-200">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-l-lg transition-colors ${viewMode === 'grid'
                                    ? 'bg-primary text-white'
                                    : 'text-gray-600 hover:bg-gray-100'
                                }`}
                            title="Grid View"
                        >
                            <Grid size={20} />
                        </button>
                        <button
                            onClick={() => setViewMode('table')}
                            className={`p-2 rounded-r-lg transition-colors ${viewMode === 'table'
                                    ? 'bg-primary text-white'
                                    : 'text-gray-600 hover:bg-gray-100'
                                }`}
                            title="Table View"
                        >
                            <List size={20} />
                        </button>
                    </div>

                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center space-x-2"
                    >
                        <Plus size={20} />
                        <span>Add Product</span>
                    </button>
                </div>
            </div>

            {/* Inventory Display */}
            {filteredInventory.length === 0 ? (
                <div className="bg-white rounded-lg shadow-md p-12 text-center">
                    <div className="max-w-sm mx-auto">
                        <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Plus className="text-primary" size={40} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                            {inventory.length === 0 ? 'No Products Yet' : 'No Products Found'}
                        </h3>
                        <p className="text-gray-600 mb-6">
                            {inventory.length === 0
                                ? 'Start building your inventory by adding your first product.'
                                : 'Try adjusting your search or filter criteria.'}
                        </p>
                        {inventory.length === 0 && (
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="bg-primary hover:bg-secondary text-white font-semibold py-3 px-8 rounded-lg transition-colors inline-flex items-center space-x-2"
                            >
                                <Plus size={20} />
                                <span>Add Your First Product</span>
                            </button>
                        )}
                    </div>
                </div>
            ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredInventory.map(item => (
                        <InventoryCard
                            key={item.id}
                            item={item}
                            onEdit={handleEditProduct}
                            onDelete={handleDeleteProduct}
                        />
                    ))}
                </div>
            ) : (
                <InventoryTable
                    inventory={filteredInventory}
                    onEdit={handleEditProduct}
                    onDelete={handleDeleteProduct}
                />
            )}

            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editItem ? 'Edit Product' : 'Add New Product'}
            >
                <InventoryForm
                    onSubmit={editItem ? handleUpdateProduct : handleAddProduct}
                    onCancel={handleCloseModal}
                    editItem={editItem}
                />
            </Modal>
        </div>
    );
};

export default Inventory;