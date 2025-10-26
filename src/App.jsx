import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layouts/Sidebar';
import Header from './components/layouts/Header';
import Footer from './components/layouts/Footer';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import About from './pages/About';

function App() {
  const [inventory, setInventory] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Load inventory from localStorage on mount
  useEffect(() => {
    const savedInventory = localStorage.getItem('inventory');
    if (savedInventory) {
      setInventory(JSON.parse(savedInventory));
    } else {
      // Add sample data
      const sampleData = [
        {
          id: Date.now() + 1,
          name: 'Laptop',
          category: 'Electronics',
          quantity: 15,
          price: 899.99,
          description: 'High-performance laptop for professionals'
        },
        {
          id: Date.now() + 2,
          name: 'Office Chair',
          category: 'Furniture',
          quantity: 8,
          price: 249.50,
          description: 'Ergonomic office chair with lumbar support'
        },
        {
          id: Date.now() + 3,
          name: 'Wireless Mouse',
          category: 'Electronics',
          quantity: 5,
          price: 29.99,
          description: 'Bluetooth wireless mouse'
        },
        {
          id: Date.now() + 4,
          name: 'Desk Lamp',
          category: 'Furniture',
          quantity: 12,
          price: 45.99,
          description: 'LED desk lamp with adjustable brightness'
        },
        {
          id: Date.now() + 5,
          name: 'Notebook Set',
          category: 'Books',
          quantity: 25,
          price: 15.99,
          description: 'Set of 5 premium notebooks'
        }
      ];
      setInventory(sampleData);
      localStorage.setItem('inventory', JSON.stringify(sampleData));
    }
  }, []);

  // Save inventory to localStorage whenever it changes
  useEffect(() => {
    if (inventory.length > 0) {
      localStorage.setItem('inventory', JSON.stringify(inventory));
    }
  }, [inventory]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <Router>
      <div className="min-h-screen flex bg-gray-50">
        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

        <div className="flex-1 flex flex-col lg:ml-64 transition-all duration-300">
          <Header onMenuClick={toggleSidebar} />

          <main className="flex-grow container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Dashboard inventory={inventory} />} />
              <Route path="/inventory" element={<Inventory inventory={inventory} setInventory={setInventory} />} />
              <Route path="/reports" element={<Reports inventory={inventory} />} />
              <Route path="/settings" element={<Settings inventory={inventory} setInventory={setInventory} />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;