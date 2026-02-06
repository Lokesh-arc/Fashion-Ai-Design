import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Preferences, VisualInput, Recommendation, RecommendationInput } from '../backend';
import { ExternalBlob } from '../backend';

// Preferences hooks
export function useGetPreferences() {
  const { actor, isFetching } = useActor();

  return useQuery<Preferences | null>({
    queryKey: ['preferences'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPreferences();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSavePreferences() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (preferences: Preferences) => {
      if (!actor) throw new Error('Actor not available');
      return actor.savePreferences(preferences);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['preferences'] });
    },
  });
}

// Visual Inputs hooks
export function useListVisualInputs() {
  const { actor, isFetching } = useActor();

  return useQuery<VisualInput[]>({
    queryKey: ['visualInputs'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listVisualInputs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUploadVisualInput() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      blob,
      name,
      contentType,
      size,
      notes,
    }: {
      blob: ExternalBlob;
      name: string;
      contentType: string;
      size: bigint;
      notes: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.uploadVisualInput(blob, name, contentType, size, notes);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['visualInputs'] });
    },
  });
}

export function useDeleteVisualInput() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteVisualInput(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['visualInputs'] });
    },
  });
}

// Recommendations hooks
export function useGenerateRecommendation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: RecommendationInput) => {
      if (!actor) throw new Error('Actor not available');
      return actor.generateRecommendation(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recommendationHistory'] });
    },
  });
}

export function useGetRecommendationHistory() {
  const { actor, isFetching } = useActor();

  return useQuery<Recommendation[]>({
    queryKey: ['recommendationHistory'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRecommendationHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

