import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
            <div className="container mx-auto px-4 py-6">
                <div className="flex flex-col md:flex-row items-center justify-between space-y-2 md:space-y-0">
                    <p className="text-gray-600 text-sm">
                        © 2025 <span className="font-semibold text-primary">Oliver Musca Jr.</span> - All Rights Reserved
                    </p>
                    <p className="flex items-center text-gray-600 text-sm">
                        Made with <Heart size={16} className="mx-1 text-red-500 fill-current" /> by Oliver Musca Jr.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;