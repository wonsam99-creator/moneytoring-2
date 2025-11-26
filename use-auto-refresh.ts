"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

export function useAutoRefresh(queryKey: unknown[], interval = 15000) {
  const queryClient = useQueryClient();

  useEffect(() => {
    const id = setInterval(() => {
      void queryClient.invalidateQueries({ queryKey });
    }, interval);

    return () => clearInterval(id);
  }, [interval, queryClient, queryKey]);
}
