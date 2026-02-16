import { Users, Shield, Loader2 } from 'lucide-react';
import type { CommunityGroup } from '../../backend';
import { useJoinGroup } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface GroupListProps {
  groups: CommunityGroup[];
  isLoading: boolean;
  selectedGroupId: string | null;
  onSelectGroup: (groupId: string) => void;
}

export default function GroupList({ groups, isLoading, selectedGroupId, onSelectGroup }: GroupListProps) {
  const joinGroupMutation = useJoinGroup();
  const [joiningGroupId, setJoiningGroupId] = useState<string | null>(null);

  const handleJoinGroup = async (groupId: string) => {
    setJoiningGroupId(groupId);
    try {
      await joinGroupMutation.mutateAsync(groupId);
      onSelectGroup(groupId);
    } catch (error: any) {
      console.error('Failed to join group:', error);
    } finally {
      setJoiningGroupId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-6 h-6 text-primary animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="p-4 border-b border-border bg-muted/30">
        <h2 className="font-bold text-foreground">Available Groups</h2>
        <p className="text-xs text-muted-foreground mt-1">Join groups to start chatting</p>
      </div>

      <div className="divide-y divide-border max-h-[600px] overflow-y-auto">
        {groups.length === 0 ? (
          <div className="p-6 text-center">
            <Users className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No groups available</p>
          </div>
        ) : (
          groups.map((group) => (
            <div
              key={group.groupId}
              className={`p-4 cursor-pointer transition-colors hover:bg-accent/50 ${
                selectedGroupId === group.groupId ? 'bg-accent' : ''
              }`}
              onClick={() => onSelectGroup(group.groupId)}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-foreground text-sm truncate">{group.name}</h3>
                    {group.verified && (
                      <Shield className="w-3.5 h-3.5 text-success shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                    {group.description}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {group.members.length} members
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
