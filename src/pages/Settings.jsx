import { Save, Trash2, Database, Bell, User } from 'lucide-react';
import { useState } from 'react';

const Settings = ({ inventory, setInventory }) => {
    const [settings, setSettings] = useState({
        lowStockThreshold: 10,
        notifications: true,
        autoBackup: false,
    });

    const handleClearData = () => {
        if (window.confirm('Are you sure you want to clear all inventory data? This action cannot be undone.')) {
            setInventory([]);
            localStorage.removeItem('inventory');
            alert('All data has been cleared successfully!');
        }
    };

    const handleExportData = () => {
        const dataStr = JSON.stringify(inventory, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `inventory-backup-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
    };

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Settings</h1>
                <p className="text-gray-600">Manage your application preferences and data.</p>
            </div>

            {/* Profile Section */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                <div className="flex items-center space-x-3 mb-6">
                    <User className="text-primary" size={24} />
                    <h2 className="text-xl font-bold text-gray-800">Profile Information</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        <input
                            type="text"
                            defaultValue="Oliver Musca Jr."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                            type="email"
                            defaultValue="oliver.musca@example.com"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                        <input
                            type="text"
                            defaultValue="Administrator"
                            disabled
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                        <input
                            type="text"
                            defaultValue="Inventory Management"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                        />
                    </div>
                </div>
                <button className="mt-4 bg-primary hover:bg-secondary text-white font-semibold py-2 px-6 rounded-lg transition-colors flex items-center space-x-2">
                    <Save size={18} />
                    <span>Save Profile</span>
                </button>
            </div>
            {/* Notifications Section */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                <div className="flex items-center space-x-3 mb-6">
                    <Bell className="text-primary" size={24} />
                    <h2 className="text-xl font-bold text-gray-800">Notifications</h2>
                </div>
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-800">Low Stock Alerts</p>
                            <p className="text-sm text-gray-600">Get notified when products are running low</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={settings.notifications}
                                onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-800">Auto Backup</p>
                            <p className="text-sm text-gray-600">Automatically backup data daily</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={settings.autoBackup}
                                onChange={(e) => setSettings({ ...settings, autoBackup: e.target.checked })}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Low Stock Threshold</label>
                        <input
                            type="number"
                            value={settings.lowStockThreshold}
                            onChange={(e) => setSettings({ ...settings, lowStockThreshold: parseInt(e.target.value) })}
                            className="w-full md:w-1/3 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                            min="1"
                        />
                        <p className="text-sm text-gray-600 mt-1">Alert when quantity falls below this number</p>
                    </div>
                </div>
            </div>

            {/* Data Management Section */}
            <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center space-x-3 mb-6">
                    <Database className="text-primary" size={24} />
                    <h2 className="text-xl font-bold text-gray-800">Data Management</h2>
                </div>

                <div className="space-y-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h3 className="font-semibold text-blue-900 mb-2">Export Data</h3>
                        <p className="text-sm text-blue-700 mb-3">Download a backup of all your inventory data as JSON file.</p>
                        <button
                            onClick={handleExportData}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center space-x-2"
                        >
                            <Database size={18} />
                            <span>Export Backup</span>
                        </button>
                    </div>

                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <h3 className="font-semibold text-red-900 mb-2">Clear All Data</h3>
                        <p className="text-sm text-red-700 mb-3">Permanently delete all inventory data. This action cannot be undone.</p>
                        <button
                            onClick={handleClearData}
                            className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center space-x-2"
                        >
                            <Trash2 size={18} />
                            <span>Clear Data</span>
                        </button>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                        <h3 className="font-semibold text-gray-900 mb-2">Storage Information</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                            <div>
                                <p className="text-gray-600">Total Products</p>
                                <p className="text-xl font-bold text-gray-800">{inventory.length}</p>
                            </div>
                            <div>
                                <p className="text-gray-600">Data Size</p>
                                <p className="text-xl font-bold text-gray-800">
                                    {(new Blob([JSON.stringify(inventory)]).size / 1024).toFixed(2)} KB
                                </p>
                            </div>
                            <div>
                                <p className="text-gray-600">Last Updated</p>
                                <p className="text-xl font-bold text-gray-800">Today</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Settings;
