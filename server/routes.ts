import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { randomBytes } from "crypto";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Helper to calculate pending rewards
  function calculatePendingRewards(user: any): string {
    const staked = parseFloat(user.stakedAmount);
    if (staked === 0) return "0";
    
    const lastClaimed = new Date(user.lastClaimed || new Date()).getTime();
    const now = Date.now();
    const secondsElapsed = (now - lastClaimed) / 1000;
    
    // 500% APY
    const apy = 5.0;
    const ratePerSecond = apy / (365 * 24 * 60 * 60);
    const rewards = staked * ratePerSecond * secondsElapsed;
    
    return (parseFloat(user.rewards) + rewards).toFixed(6);
  }

  // Helper to create mock tx hash
  function generateTxHash() {
    return '0x' + randomBytes(32).toString('hex');
  }

  app.get(api.stats.get.path, async (req, res) => {
    const address = req.params.address;
    let user = await storage.getUserByAddress(address);
    
    if (!user) {
      user = await storage.createUser({
        address,
        balance: "1000", // Start with 1000 mock tokens
        stakedAmount: "0",
        rewards: "0",
        lastClaimed: new Date() // Fix: explicitly passing Date object
      });
    }

    const pendingRewards = calculatePendingRewards(user);

    res.json({
      balance: user.balance,
      staked: user.stakedAmount,
      rewards: pendingRewards,
      apy: 500,
      tvl: "48,291,023.44" // Mock TVL
    });
  });

  app.post(api.stake.create.path, async (req, res) => {
    try {
      const { address, amount } = api.stake.create.input.parse(req.body);
      const user = await storage.getUserByAddress(address);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const stakeAmount = parseFloat(amount);
      const currentBalance = parseFloat(user.balance);
      
      if (stakeAmount > currentBalance) {
        return res.status(400).json({ message: "Insufficient balance" });
      }

      // Claim pending rewards before staking more (auto-compound or just claim to wallet logic)
      // For simplicity: Add pending rewards to current rewards balance, reset timer
      const pending = parseFloat(calculatePendingRewards(user));
      
      // Update User
      const newStaked = parseFloat(user.stakedAmount) + stakeAmount;
      const newBalance = currentBalance - stakeAmount;
      
      await storage.updateUser(user.id, {
        stakedAmount: newStaked.toString(),
        balance: newBalance.toString(),
        rewards: pending.toString(), // Store pending rewards
        lastClaimed: new Date() // Reset timer
      });

      await storage.createTransaction({
        userId: user.id,
        type: 'stake',
        amount: amount,
        hash: generateTxHash()
      });

      res.json({
        success: true,
        txHash: generateTxHash(),
        newStakedAmount: newStaked.toString()
      });

    } catch (err) {
      res.status(400).json({ message: "Invalid input" });
    }
  });

  app.post(api.unstake.create.path, async (req, res) => {
    try {
      const { address, amount } = api.unstake.create.input.parse(req.body);
      const user = await storage.getUserByAddress(address);
      
      if (!user) return res.status(404).json({ message: "User not found" });

      const unstakeAmount = parseFloat(amount);
      const currentStaked = parseFloat(user.stakedAmount);

      if (unstakeAmount > currentStaked) {
        return res.status(400).json({ message: "Insufficient staked balance" });
      }

      const pending = parseFloat(calculatePendingRewards(user));
      
      const newStaked = currentStaked - unstakeAmount;
      const newBalance = parseFloat(user.balance) + unstakeAmount;

      await storage.updateUser(user.id, {
        stakedAmount: newStaked.toString(),
        balance: newBalance.toString(),
        rewards: pending.toString(),
        lastClaimed: new Date()
      });

      await storage.createTransaction({
        userId: user.id,
        type: 'unstake',
        amount: amount,
        hash: generateTxHash()
      });

      res.json({
        success: true,
        txHash: generateTxHash(),
        newStakedAmount: newStaked.toString()
      });

    } catch (err) {
      res.status(400).json({ message: "Invalid input" });
    }
  });

  app.post(api.claim.create.path, async (req, res) => {
    try {
      const { address } = api.claim.create.input.parse(req.body);
      const user = await storage.getUserByAddress(address);
      
      if (!user) return res.status(404).json({ message: "User not found" });

      const pending = parseFloat(calculatePendingRewards(user));
      if (pending <= 0) {
        return res.status(400).json({ message: "No rewards to claim" });
      }

      const newBalance = parseFloat(user.balance) + pending;

      await storage.updateUser(user.id, {
        balance: newBalance.toString(),
        rewards: "0",
        lastClaimed: new Date()
      });

      await storage.createTransaction({
        userId: user.id,
        type: 'claim',
        amount: pending.toString(),
        hash: generateTxHash()
      });

      res.json({
        success: true,
        txHash: generateTxHash(),
        claimedAmount: pending.toString()
      });

    } catch (err) {
      res.status(400).json({ message: "Invalid input" });
    }
  });

  return httpServer;
}
