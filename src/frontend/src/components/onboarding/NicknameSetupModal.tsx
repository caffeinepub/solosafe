import { useState } from 'react';
import { User, Info } from 'lucide-react';
import { useSetNickname } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function NicknameSetupModal() {
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const setNicknameMutation = useSetNickname();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedNickname = nickname.trim();
    if (!trimmedNickname) {
      setError('Please enter a nickname.');
      return;
    }

    if (trimmedNickname.length < 2) {
      setError('Nickname must be at least 2 characters.');
      return;
    }

    if (trimmedNickname.length > 30) {
      setError('Nickname must be less than 30 characters.');
      return;
    }

    try {
      setError('');
      await setNicknameMutation.mutateAsync(trimmedNickname);
    } catch (err: any) {
      console.error('Failed to set nickname:', err);
      setError(err.message || 'Failed to save nickname. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-xl shadow-medium w-full max-w-md mx-4 p-6 animate-fade-in">
        <div className="flex items-start gap-3 mb-6">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <User className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Choose Your Nickname</h2>
            <p className="text-sm text-muted-foreground mt-1">How others will see you</p>
          </div>
        </div>

        <Alert className="mb-6">
          <Info className="h-4 w-4" />
          <AlertDescription className="text-sm">
            <p className="font-medium mb-1">Public Display Name</p>
            <p>This nickname will be visible to other community members. <strong>Do not use your legal name</strong> - choose a friendly alias that protects your privacy.</p>
          </AlertDescription>
        </Alert>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="nickname">
              Nickname <span className="text-destructive">*</span>
            </Label>
            <Input
              id="nickname"
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="e.g., TravelBuddy, Explorer123"
              className="mt-2"
              autoFocus
              disabled={setNicknameMutation.isPending}
              maxLength={30}
            />
            <p className="text-xs text-muted-foreground mt-2">
              2-30 characters. Use a friendly alias, not your real name.
            </p>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={!nickname.trim() || setNicknameMutation.isPending}
          >
            {setNicknameMutation.isPending ? 'Saving...' : 'Continue'}
          </Button>
        </form>
      </div>
    </div>
  );
}
