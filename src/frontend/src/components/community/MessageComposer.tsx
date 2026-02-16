import { useState } from 'react';
import { Send, Loader2, AlertCircle } from 'lucide-react';
import { useAddMessage } from '../../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface MessageComposerProps {
  groupId: string;
  senderNickname: string;
}

export default function MessageComposer({ groupId, senderNickname }: MessageComposerProps) {
  const [message, setMessage] = useState('');
  const addMessageMutation = useAddMessage();

  const canSend = message.trim() && senderNickname && !addMessageMutation.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSend) return;

    try {
      await addMessageMutation.mutateAsync({
        groupId,
        content: message.trim(),
        senderNickname,
      });
      setMessage('');
    } catch (error: any) {
      console.error('Failed to send message:', error);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (canSend) {
        handleSubmit(e);
      }
    }
  };

  if (!senderNickname) {
    return (
      <div className="p-4 border-t border-border bg-muted/30">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-sm">
            Please set your public nickname before sending messages.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 border-t border-border bg-muted/30">
      <div className="flex gap-2">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message... (Press Enter to send, Shift+Enter for new line)"
          className="flex-1 min-h-[60px] max-h-[120px] resize-none"
          disabled={addMessageMutation.isPending}
        />
        <Button
          type="submit"
          size="icon"
          disabled={!canSend}
          className="h-[60px] w-[60px] shrink-0"
        >
          {addMessageMutation.isPending ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Send className="w-5 h-5" />
          )}
        </Button>
      </div>
    </form>
  );
}
