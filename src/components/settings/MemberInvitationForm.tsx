import { cn } from '@/lib/utils';

export interface MemberInvitationFormProps {
  className?: string;
}

export function MemberInvitationForm({ className }: MemberInvitationFormProps) {
  return (
    <div className={cn('rounded-lg border bg-card p-4', className)}>
      <h3 className="text-sm font-semibold">MemberInvitationForm</h3>
      <p className="mt-1 text-xs text-muted-foreground">Invite teammates</p>
    </div>
  );
}
