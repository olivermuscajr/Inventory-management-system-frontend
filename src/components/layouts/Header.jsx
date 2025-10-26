import { Menu } from 'lucide-react';

const Header = ({ onMenuClick }) => {
    return (
        <header className="bg-gradient-to-r from-primary to-secondary text-white shadow-lg sticky top-0 z-30">
            <div className="px-4 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={onMenuClick}
                            className="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
                        >
                            <Menu size={24} />
                        </button>
                        <div className="hidden lg:block">
                            <h1 className="text-xl md:text-2xl font-bold">Inventory Management System</h1>
                            <p className="text-sm text-white/90">Manage your products efficiently</p>
                        </div>
                        <div className="lg:hidden">
                            <h1 className="text-lg font-bold">Inventory Manager</h1>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <div className="hidden sm:block text-right">
                            <p className="text-sm font-medium">Oliver Musca Jr.</p>
                            <p className="text-xs text-white/80">Administrator</p>
                        </div>
                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold">
                            OM
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;