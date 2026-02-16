import { useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile, useGetGroups } from '../hooks/useQueries';
import { Users, AlertTriangle, Shield, Info } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import GroupList from '../components/community/GroupList';
import MessageFeed from '../components/community/MessageFeed';
import MessageComposer from '../components/community/MessageComposer';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function CommunityGroupsPage() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const { data: groups, isLoading: groupsLoading } = useGetGroups();
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);

  const isAuthenticated = !!identity;

  // Check if verification is needed
  const needsVerification = isAuthenticated && 
    !profileLoading && 
    isFetched && 
    userProfile !== null && 
    userProfile !== undefined &&
    userProfile.verificationStatus.verifiedBy === 'Pending';

  // Check if nickname is needed
  const needsNickname = isAuthenticated && 
    !profileLoading && 
    isFetched && 
    userProfile !== null && 
    userProfile !== undefined &&
    userProfile.verificationStatus.verifiedBy !== 'Pending' &&
    (!userProfile.publicProfile.displayName || userProfile.publicProfile.displayName === '');

  const selectedGroup = groups?.find(g => g.groupId === selectedGroupId);
  const senderNickname = userProfile?.publicProfile.displayName || '';

  if (!isAuthenticated) {
    return (
      <div className="container py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-warning/10 flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-8 h-8 text-warning" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-4">Authentication Required</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Please sign in to access community groups and connect with other travelers.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  if (needsVerification) {
    return (
      <div className="container py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-4">Verification Required</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Please complete identity verification to access community features.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-12">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">Community Groups</h1>
              <p className="text-muted-foreground mt-1">Connect with fellow travelers</p>
            </div>
          </div>

          <Alert className="mt-6">
            <Info className="h-4 w-4" />
            <AlertDescription>
              <p className="font-medium mb-1">Privacy Reminder</p>
              <p className="text-sm">
                Use your nickname only. <strong>Never share government IDs, exact addresses, or sensitive personal information</strong> in group chats.
              </p>
            </AlertDescription>
          </Alert>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <GroupList
              groups={groups || []}
              selectedGroupId={selectedGroupId}
              onSelectGroup={setSelectedGroupId}
              isLoading={groupsLoading}
            />
          </div>

          <div className="lg:col-span-2">
            {selectedGroup && selectedGroupId ? (
              <div className="bg-card border border-border rounded-lg overflow-hidden flex flex-col h-[600px]">
                <div className="p-4 border-b border-border bg-muted/30">
                  <h2 className="font-semibold text-lg text-foreground">{selectedGroup.name}</h2>
                  <p className="text-sm text-muted-foreground">{selectedGroup.description}</p>
                </div>

                <div className="flex-1 overflow-hidden">
                  <MessageFeed groupId={selectedGroupId} />
                </div>

                {needsNickname ? (
                  <div className="p-4 border-t border-border bg-muted/30">
                    <Alert>
                      <AlertDescription className="text-sm">
                        Please set your nickname to send messages.
                      </AlertDescription>
                    </Alert>
                  </div>
                ) : (
                  <MessageComposer groupId={selectedGroupId} senderNickname={senderNickname} />
                )}
              </div>
            ) : (
              <div className="bg-card border border-border rounded-lg p-12 text-center h-[600px] flex items-center justify-center">
                <div>
                  <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">Select a Group</h3>
                  <p className="text-muted-foreground">Choose a group from the list to view messages and participate</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
