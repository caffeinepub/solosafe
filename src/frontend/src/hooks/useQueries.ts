import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { PersistentUserProfile, Coordinates, LocationSharingStatus, SosEvent, LocalGuide, CommunityGroup, ChatMessage, LocalStay } from '../backend';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<PersistentUserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: PersistentUserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Verification Queries
export function useSubmitVerification() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ hashReference }: { hashReference: string }) => {
      if (!actor) throw new Error('Actor not available');
      
      // Get current profile
      const profile = await actor.getCallerUserProfile();
      if (!profile) throw new Error('Profile not found');

      // Update verification status
      const updatedProfile: PersistentUserProfile = {
        ...profile,
        verificationStatus: {
          ...profile.verificationStatus,
          verifiedBy: 'Submitted',
          verificationTimestamp: BigInt(Date.now() * 1000000),
          uniqueHash: hashReference,
          ageConfirmed: true,
        },
      };

      return actor.saveCallerUserProfile(updatedProfile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useSetNickname() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (nickname: string) => {
      if (!actor) throw new Error('Actor not available');
      
      // Get current profile
      const profile = await actor.getCallerUserProfile();
      if (!profile) throw new Error('Profile not found');

      // Update public profile with nickname
      const updatedProfile: PersistentUserProfile = {
        ...profile,
        publicProfile: {
          ...profile.publicProfile,
          displayName: nickname,
          username: nickname.toLowerCase().replace(/\s+/g, '_'),
        },
      };

      return actor.saveCallerUserProfile(updatedProfile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Location Sharing Queries
export function useStartLocationSharing() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.startLocationSharing();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentLocation'] });
    },
  });
}

export function useStopLocationSharing() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.stopLocationSharing();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentLocation'] });
    },
  });
}

export function useUpdateLocation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ latitude, longitude, accuracy }: { latitude: number; longitude: number; accuracy: number | null }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateLocation(latitude, longitude, accuracy);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentLocation'] });
    },
  });
}

export function useGetCurrentLocation() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<LocationSharingStatus>({
    queryKey: ['currentLocation'],
    queryFn: async () => {
      if (!actor) return { __kind__: 'ended', ended: null };
      return actor.getCurrentLocation();
    },
    enabled: !!actor && !actorFetching,
    refetchInterval: 30000, // Refetch every 30 seconds
  });
}

// SOS Queries
export function useTriggerSos() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ latitude, longitude }: { latitude: number; longitude: number }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.triggerSos(latitude, longitude);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sosStatus'] });
    },
  });
}

export function useGetSosStatus() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<SosEvent | null>({
    queryKey: ['sosStatus'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getSosStatus();
    },
    enabled: !!actor && !actorFetching,
    refetchInterval: 10000, // Refetch every 10 seconds
  });
}

// Local Guides Queries
export function useGetLocalGuides() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<LocalGuide[]>({
    queryKey: ['localGuides'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLocalGuides();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetVerifiedGuides() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<LocalGuide[]>({
    queryKey: ['verifiedGuides'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getVerifiedGuides();
    },
    enabled: !!actor && !actorFetching,
  });
}

// Community Groups Queries
export function useGetGroups() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<CommunityGroup[]>({
    queryKey: ['communityGroups'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getGroups();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useJoinGroup() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (groupId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.joinGroup(groupId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['communityGroups'] });
    },
  });
}

export function useGetMessages(groupId: string | null, limit: number = 50) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ChatMessage[]>({
    queryKey: ['groupMessages', groupId],
    queryFn: async () => {
      if (!actor || !groupId) return [];
      return actor.getMessages(groupId, BigInt(limit));
    },
    enabled: !!actor && !actorFetching && !!groupId,
    refetchInterval: 5000, // Poll every 5 seconds for new messages
  });
}

export function useAddMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ groupId, content, senderNickname }: { groupId: string; content: string; senderNickname: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addMessage(groupId, content, senderNickname);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['groupMessages', variables.groupId] });
    },
  });
}

// Local Stays Queries
export function useGetLocalStays() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<LocalStay[]>({
    queryKey: ['localStays'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLocalStays();
    },
    enabled: !!actor && !actorFetching,
  });
}
