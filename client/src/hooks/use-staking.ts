import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type StatsResponse, type StakeResponse } from "@shared/routes";

// GET /api/stats/:address
export function useUserStats(address: string | null) {
  return useQuery({
    queryKey: [api.stats.get.path, address],
    queryFn: async () => {
      if (!address) return null;
      const url = api.stats.get.path.replace(':address', address);
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error('Failed to fetch stats');
      return api.stats.get.responses[200].parse(await res.json());
    },
    enabled: !!address,
    refetchInterval: 5000, // Poll every 5s for rewards update
  });
}

// POST /api/stake
export function useStake() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { address: string; amount: string }) => {
      const validated = api.stake.create.input.parse(data);
      const res = await fetch(api.stake.create.path, {
        method: api.stake.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Staking failed');
      }
      return api.stake.create.responses[200].parse(await res.json());
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [api.stats.get.path, variables.address] });
    },
  });
}

// POST /api/unstake
export function useUnstake() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { address: string; amount: string }) => {
      const validated = api.unstake.create.input.parse(data);
      const res = await fetch(api.unstake.create.path, {
        method: api.unstake.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Unstaking failed');
      }
      return api.unstake.create.responses[200].parse(await res.json());
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [api.stats.get.path, variables.address] });
    },
  });
}

// POST /api/claim
export function useClaim() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { address: string }) => {
      const validated = api.claim.create.input.parse(data);
      const res = await fetch(api.claim.create.path, {
        method: api.claim.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Claim failed');
      }
      return api.claim.create.responses[200].parse(await res.json());
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [api.stats.get.path, variables.address] });
    },
  });
}
