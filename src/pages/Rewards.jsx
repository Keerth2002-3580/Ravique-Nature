import { useState } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../context/UserContext';
import useWalletStore from '../store/useWalletStore';

const Rewards = () => {
  const { user } = useUser();
  const { addToWallet } = useWalletStore();
  const [points, setPoints] = useState(1250);

  const rewards = [
    { id: 1, name: 'LKR 100 Cashback', points: 500, value: 100 },
    { id: 2, name: 'LKR 250 Cashback', points: 1000, value: 250 },
    { id: 3, name: 'LKR 500 Cashback', points: 2000, value: 500 },
    { id: 4, name: 'LKR 1000 Cashback', points: 4000, value: 1000 },
    { id: 5, name: 'Free Shipping Voucher', points: 300, value: 0 },
    { id: 6, name: '20% Off Coupon', points: 800, value: 0 }
  ];

  const handleRedeem = (reward) => {
    if (points >= reward.points) {
      setPoints(points - reward.points);
      if (reward.value > 0) {
        addToWallet(reward.value);
      }
      alert('Successfully redeemed ' + reward.name + '!');
    } else {
      alert('Not enough points!');
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4"></div>
          <h2 className="text-2xl font-bold mb-4 dark:text-white">Login to view rewards</h2>
          <a href="/login" className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
            Login Now
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4 dark:text-white">Rewards Center</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Redeem your points for amazing rewards</p>
          
          <div className="inline-block bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-2xl shadow-lg">
            <p className="text-sm opacity-90 mb-1">Your Points</p>
            <p className="text-4xl font-bold">{points}</p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rewards.map((reward, index) => (
            <motion.div
              key={reward.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-xl transition"
            >
              <div className="text-center mb-4">
                <div className="text-4xl mb-3"></div>
                <h3 className="text-xl font-bold mb-2 dark:text-white">{reward.name}</h3>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">{reward.points} Points</p>
              </div>

              <button
                onClick={() => handleRedeem(reward)}
                disabled={points < reward.points}
                className={'w-full py-3 rounded-lg font-semibold transition ' + (
                  points >= reward.points
                    ? 'bg-green-600 text-white hover:bg-green-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                )}
              >
                {points >= reward.points ? 'Redeem Now' : 'Not Enough Points'}
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-8"
        >
          <h2 className="text-2xl font-bold mb-4 dark:text-white">How to Earn Points</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-2"></div>
              <h3 className="font-semibold mb-1 dark:text-white">Shop</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Earn 1 point per LKR 100 spent</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2"></div>
              <h3 className="font-semibold mb-1 dark:text-white">Review</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Get 50 points per review</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2"></div>
              <h3 className="font-semibold mb-1 dark:text-white">Refer</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Earn 200 points per referral</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Rewards;
