import { useState, useEffect } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../hooks/useQueries';

export default function ProfileSetupModal() {
  // This modal is now replaced by the verification gate and nickname setup flow
  // Keep it as a no-op to avoid breaking existing imports
  return null;
}
