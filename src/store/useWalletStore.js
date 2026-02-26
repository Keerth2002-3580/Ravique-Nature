import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Wallet Store - Backend-ready architecture
const useWalletStore = create(
  persist(
    (set, get) => ({
      // Wallet balance (real money value)
      walletBalance: 0,
      
      // Transaction history
      transactions: [],
      
      // User stats
      totalCashbackEarned: 0,
      completedOrdersCount: 0,
      firstOrderBonusUsed: false,
      
      // Cashback rules (can be fetched from backend)
      cashbackRules: {
        baseCashbackPercent: 5, // 5% base cashback
        firstOrderBonus: {
          type: 'fixed', // 'fixed' or 'percent'
          value: 500 // LKR 500 or 10%
        },
        activeCampaigns: [] // Festival campaigns
      },
      
      // Add cashback to wallet
      addCashback: (orderId, orderAmount, breakdown) => {
        const { baseCashback, firstOrderBonus, festivalBonus } = breakdown
        const totalCashback = baseCashback + firstOrderBonus + festivalBonus
        
        const newBalance = get().walletBalance + totalCashback
        const newTotal = get().totalCashbackEarned + totalCashback
        
        // Create transaction record
        const transaction = {
          id: Date.now(),
          orderId,
          type: 'CASHBACK_EARNED',
          amount: totalCashback,
          breakdown: {
            base: baseCashback,
            firstOrder: firstOrderBonus,
            festival: festivalBonus
          },
          balanceAfter: newBalance,
          createdAt: new Date().toISOString()
        }
        
        set({
          walletBalance: newBalance,
          totalCashbackEarned: newTotal,
          transactions: [transaction, ...get().transactions],
          completedOrdersCount: get().completedOrdersCount + 1,
          firstOrderBonusUsed: firstOrderBonus > 0 ? true : get().firstOrderBonusUsed
        })
        
        return { totalCashback, newBalance }
      },
      
      // Use wallet balance at checkout
      useWallet: (orderId, amount) => {
        const currentBalance = get().walletBalance
        
        if (currentBalance < amount) {
          throw new Error('Insufficient wallet balance')
        }
        
        const newBalance = currentBalance - amount
        
        const transaction = {
          id: Date.now(),
          orderId,
          type: 'WALLET_USED',
          amount: -amount,
          balanceAfter: newBalance,
          createdAt: new Date().toISOString()
        }
        
        set({
          walletBalance: newBalance,
          transactions: [transaction, ...get().transactions]
        })
        
        return newBalance
      },
      
      // Calculate cashback for an order
      calculateCashback: (orderAmount, orderData = {}) => {
        const rules = get().cashbackRules
        const isFirstOrder = get().completedOrdersCount === 0
        
        // Base cashback
        const baseCashback = (orderAmount * rules.baseCashbackPercent) / 100
        
        // First order bonus
        let firstOrderBonus = 0
        if (isFirstOrder && !get().firstOrderBonusUsed) {
          if (rules.firstOrderBonus.type === 'fixed') {
            firstOrderBonus = rules.firstOrderBonus.value
          } else {
            firstOrderBonus = (orderAmount * rules.firstOrderBonus.value) / 100
          }
        }
        
        // Festival bonus (check active campaigns)
        let festivalBonus = 0
        const now = new Date()
        
        for (const campaign of rules.activeCampaigns) {
          if (!campaign.isActive) continue
          
          const startDate = new Date(campaign.startDate)
          const endDate = new Date(campaign.endDate)
          
          if (now >= startDate && now <= endDate) {
            // Check min order amount
            if (campaign.minOrderAmount && orderAmount < campaign.minOrderAmount) {
              continue
            }
            
            // Calculate campaign bonus
            let campaignBonus = 0
            if (campaign.cashbackPercentBoost) {
              campaignBonus = (orderAmount * campaign.cashbackPercentBoost) / 100
            } else if (campaign.fixedBonusAmount) {
              campaignBonus = campaign.fixedBonusAmount
            }
            
            // Apply max cap if exists
            if (campaign.maxCashbackCap && campaignBonus > campaign.maxCashbackCap) {
              campaignBonus = campaign.maxCashbackCap
            }
            
            // Take highest bonus (or stack if enabled)
            if (campaign.allowStacking) {
              festivalBonus += campaignBonus
            } else {
              festivalBonus = Math.max(festivalBonus, campaignBonus)
            }
          }
        }
        
        return {
          baseCashback: Math.round(baseCashback * 100) / 100,
          firstOrderBonus: Math.round(firstOrderBonus * 100) / 100,
          festivalBonus: Math.round(festivalBonus * 100) / 100,
          total: Math.round((baseCashback + firstOrderBonus + festivalBonus) * 100) / 100
        }
      },
      
      // Admin: Update cashback rules
      updateCashbackRules: (newRules) => {
        set({
          cashbackRules: { ...get().cashbackRules, ...newRules }
        })
      },
      
      // Admin: Add/Remove wallet balance
      adminAdjustWallet: (amount, reason) => {
        const newBalance = get().walletBalance + amount
        
        const transaction = {
          id: Date.now(),
          type: 'ADMIN_ADJUSTMENT',
          amount,
          reason,
          balanceAfter: newBalance,
          createdAt: new Date().toISOString()
        }
        
        set({
          walletBalance: newBalance,
          transactions: [transaction, ...get().transactions]
        })
      },
      
      // Get active campaigns
      getActiveCampaigns: () => {
        const now = new Date()
        return get().cashbackRules.activeCampaigns.filter(campaign => {
          if (!campaign.isActive) return false
          const startDate = new Date(campaign.startDate)
          const endDate = new Date(campaign.endDate)
          return now >= startDate && now <= endDate
        })
      },
      
      // Reset wallet (for testing)
      resetWallet: () => {
        set({
          walletBalance: 0,
          transactions: [],
          totalCashbackEarned: 0,
          completedOrdersCount: 0,
          firstOrderBonusUsed: false
        })
      }
    }),
    {
      name: 'wallet-storage'
    }
  )
)

export default useWalletStore
