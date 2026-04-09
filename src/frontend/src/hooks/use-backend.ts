import { createActor } from "@/backend";
import { useAuthStore } from "@/store/auth";
import type { AuthUser } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

/**
 * Backend is a thin stub — the IoT simulation runs fully client-side.
 * These hooks mirror what the real actor would expose.
 */

export function useBackendActor() {
  const { actor, isFetching } = useActor(createActor);
  return { actor, isFetching };
}

// Profile
export function useGetProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<AuthUser | null>({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) return null;
      // Actor stub: real call would be actor.getProfile()
      return null;
    },
    enabled: !!actor && !isFetching,
  });
}

// Simulate login mutation — returns a mock user
export function useLoginMutation() {
  const login = useAuthStore((s) => s.login);
  return useMutation<AuthUser, Error, { email: string; password: string }>({
    mutationFn: async ({ email }) => {
      // Simulate network delay
      await new Promise((r) => setTimeout(r, 800));
      const name = email.split("@")[0].replace(/[^a-zA-Z]/g, " ");
      return {
        id: `user-${Date.now()}`,
        email,
        name: name.charAt(0).toUpperCase() + name.slice(1),
        createdAt: Date.now(),
      };
    },
    onSuccess: (user) => login(user),
  });
}

// Simulate signup mutation
export function useSignupMutation() {
  const login = useAuthStore((s) => s.login);
  return useMutation<
    AuthUser,
    Error,
    { email: string; password: string; name?: string }
  >({
    mutationFn: async ({ email, name }) => {
      await new Promise((r) => setTimeout(r, 1000));
      return {
        id: `user-${Date.now()}`,
        email,
        name: name ?? email.split("@")[0],
        createdAt: Date.now(),
      };
    },
    onSuccess: (user) => login(user),
  });
}

// Simulate forgot-password (sends reset email)
export function useForgotPasswordMutation() {
  return useMutation<void, Error, { email: string }>({
    mutationFn: async () => {
      await new Promise((r) => setTimeout(r, 700));
    },
  });
}

// Valve toggle
export function useToggleValve() {
  const qc = useQueryClient();
  return useMutation<void, Error, { deviceId: string; close: boolean }>({
    mutationFn: async () => {
      await new Promise((r) => setTimeout(r, 400));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["devices"] });
    },
  });
}
