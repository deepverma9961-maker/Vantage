import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "./client";

export interface ConnectionStatus {
  connected: boolean;
  source: "live" | "fallback";
  reason?: string;
  row_count?: number;
  propensity_model?: "live" | "fallback";
  ai_messaging?: "live" | "fallback";
}

export function useConnectionStatus() {
  return useQuery<ConnectionStatus>({
    queryKey: ["connection-status"],
    queryFn: () => apiFetch("/api/connection-status"),
    staleTime: 30 * 1000,
    refetchInterval: 30 * 1000,
  });
}
