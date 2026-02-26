import { useState } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../context/UserContext';
import useWalletStore from '../store/useWalletStore';

const Wallet = () => {
  const { user } = useUser();
  const { walletBalance, addToWallet } = useWalletStore();
  const [amount, setAmount] = useState('');

  const transactions = [
    { id: 1, type: 'credit', amount: 500, description: 'Reward Redemption', date: '2024-01-15' },
    { id: 2, type: 'debit', amount: 250, description: 'Order Payment', date: '2024-01-14' },
    { id: 3, type: 'credit', amount: 1000, description: 'Wallet Top-up', date: '2024-01-13' },
    { id: 4, type: 'debit', amount: 150, description: 'Order Payment', date: '2024-01-12' },
    { id: 5, type: 'credit', amount: 300, description: 'Cashback', date: '2024-01-11' }
  ];

  const handleAddMoney = (e) => {
    e.preventDefault();
    const value = parseFloat(amount);
    if (value > 0) {
      addToWallet(value);
      setAmount('');
      alert('Successfully added LKR ' + value + ' to your wallet!');
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4"></div>
          <h2 className="text-2xl font-bold mb-4 dark:text-white">Login to view wallet</h2>
          <a href="/login" className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
            Login Now
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2 dark:text-white">My Wallet</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your wallet balance and transactions</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-8 mb-8 text-white shadow-xl"
        >
          <p className="text-sm opacity-90 mb-2">Available Balance</p>
          <p className="text-5xl font-bold mb-6">LKR {walletBalance.toFixed(2)}</p>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <p className="text-xs opacity-90 mb-1">This Month</p>
              <p className="text-xl font-bold">LKR 1,550</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <p className="text-xs opacity-90 mb-1">Spent</p>
              <p className="text-xl font-bold">LKR 400</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <p className="text-xs opacity-90 mb-1">Saved</p>
              <p className="text-xl font-bold">LKR 1,150</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-8"
        >
          <h2 className="text-2xl font-bold mb-4 dark:text-white">Add Money</h2>
          <form onSubmit={handleAddMoney} className="flex gap-4">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              min="1"
              step="0.01"
              className="flex-1 px-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-green-500 focus:outline-none dark:bg-gray-700 dark:text-white"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
            >
              Add Money
            </button>
          </form>
          <div className="flex gap-2 mt-4">
            {[100, 500, 1000, 2000].map(value => (
              <button
                key={value}
                onClick={() => setAmount(value.toString())}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition text-sm font-medium dark:text-white"
              >
                +LKR {value}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6"
        >
          <h2 className="text-2xl font-bold mb-6 dark:text-white">Transaction History</h2>
          <div className="space-y-4">
            {transactions.map((transaction, index) => (
              <motion.div
                key={transaction.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className={'w-12 h-12 rounded-full flex items-center justify-center ' + (
                    transaction.type === 'credit' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
                  )}>
                    <span className="text-2xl">
                      {transaction.type === 'credit' ? '' : ''}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold dark:text-white">{transaction.description}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{transaction.date}</p>
                  </div>
                </div>
                <div className={'text-lg font-bold ' + (
                  transaction.type === 'credit' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                )}>
                  {transaction.type === 'credit' ? '+' : '-'}LKR {transaction.amount}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Wallet;
