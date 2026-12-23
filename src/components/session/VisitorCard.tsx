// VisitorCard — somebody simulated wants to join, or to speak, or is in: one small card over the page, for whoever runs the round. Waiting:
// the face, the name and role, why they come or what they will say, Let in, Later. In: what they still have to raise, one line to steer them, Thank them.
//
// It floats (`FloatingPanel bare`): it takes nothing from the page, it can be dragged or moved with the arrow keys, and where it was put is
// kept under `persistKey`. It never takes focus. Somebody waiting is said once, politely; keep the card mounted, with `visitor` null while
// there is nobody, so that there is a region to say it.

import type { ReactNode } from 'react';
import { Avatar } from '../shared/Avatar';
import { FloatingPanel, type FloatingPanelProps } from '../shared/FloatingPanel';
import LiveRegion from '../shared/LiveRegion';
import { T } from '../shared/Text';
import { Button } from '../ui/Button';
import { Refused, type Act } from './scenarioParts';
import { VisitorDesk, firstName, type Visitor, type VisitorDeskProps } from './VisitorDesk';
import { usePendingKeys } from './usePendingKeys';

export interface VisitorCardProps extends Pick<VisitorDeskProps, 'points' | 'onSteer' | 'steerMax' | 'onThank'>, Pick<FloatingPanelProps, 'persistKey' | 'topInset' | 'defaultPosition'> {
  /** Who it is about, and whether they wait or are in. Null: nobody, and no card. */
  visitor: (Visitor & { state: 'waiting' | 'in' }) | null;
  /** Why they want to join, or the words they want to say: three lines at most. */
  reason?: string;
  /** What somebody waiting wants. Default "wants to join". */
  wants?: string;
  onLetIn?: () => Act;
  /** They ask again after a while. */
  onLater?: () => Act;
  /** What Later does, as its tooltip: "Asks again in 2 minutes". */
  laterTitle?: string;
  /** Default "Later". */
  laterLabel?: string;
  /** What the card has is on the page in front already (the run sheet's own row): it is not drawn, and somebody waiting is still said. */
  elsewhere?: boolean;
  className?: string;
  'data-testid'?: string;
}

/** The card's own controls: a press or an arrow key on them is theirs, and never moves the card. */
function Controls({ children }: { children: ReactNode }) {
  return <div className="cursor-auto" onPointerDown={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>{children}</div>;
}

export function VisitorCard({
  visitor, reason, wants = 'wants to join', onLetIn, onLater, laterTitle, laterLabel, points, onSteer, steerMax, onThank, elsewhere = false,
  persistKey, topInset, defaultPosition = 'top-right', className, 'data-testid': testId = 'visitor-card',
}: VisitorCardProps) {
  const waiting = visitor?.state === 'waiting';
  return (
    <>
      <LiveRegion politeness="polite" message={visitor && waiting ? `${visitor.name}${visitor.role ? `, ${visitor.role}` : ''}, ${wants}. ${reason ?? ''}`.trim() : ''} data-testid={`${testId}-said`} />
      {visitor && !elsewhere && (
        <FloatingPanel open bare title={waiting ? `${visitor.name} ${wants}` : `${visitor.name} is in the room`} defaultPosition={defaultPosition} widthClassName="w-72"
          {...(persistKey ? { persistKey } : {})} {...(topInset === undefined ? {} : { topInset })} {...(className ? { className } : {})} data-testid={testId}>
          <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-3.5 shadow-lg" data-state={visitor.state} data-visitor={visitor.id}>
            <div className="flex min-w-0 items-center gap-3">
              <Avatar name={visitor.name} {...(visitor.pictureUrl ? { src: visitor.pictureUrl } : {})} size={40} showTitle={false} />
              <div className="min-w-0 flex-1">
                <T as="p" size="sm" weight="semibold" truncate>{visitor.name}</T>
                <T as="p" size="xs" tone="secondary" truncate>{[waiting ? wants : 'in the room', visitor.role].filter(Boolean).join(' · ')}</T>
              </div>
            </div>
            {waiting && reason && <T as="p" size="sm" clamp={3} title={reason} data-testid={`${testId}-reason`}>{reason}</T>}
            <Controls>
              {waiting
                ? <Doors key={visitor.id} name={firstName(visitor.name)} onLetIn={onLetIn} onLater={onLater} laterTitle={laterTitle} laterLabel={laterLabel} testId={testId} />
                : <VisitorDesk key={visitor.id} visitor={visitor} points={points} onSteer={onSteer} steerMax={steerMax} onThank={onThank} data-testid={`${testId}-desk`} />}
            </Controls>
          </div>
        </FloatingPanel>
      )}
    </>
  );
}

/** Let in and Later. `RunSheet` has the same two on the visit's row. */
export function Doors({ name, onLetIn, onLater, laterTitle, laterLabel = 'Later', testId }: { name: string; onLetIn?: () => Act; onLater?: () => Act; laterTitle?: string; laterLabel?: string; testId: string }) {
  const { pending, refused, run } = usePendingKeys();
  const busy = pending.size > 0;
  if (!onLetIn && !onLater) return null;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        {onLetIn && <Button variant="primary" size="sm" disabled={busy} aria-label={`Let in ${name}`} onClick={() => run('let-in', onLetIn)} data-testid={`${testId}-let-in`}>Let in</Button>}
        {onLater && <Button variant="ghost" size="sm" disabled={busy} aria-label={`${laterLabel}, ${name}`} title={laterTitle} onClick={() => run('later', onLater)} data-testid={`${testId}-later`}>{laterLabel}</Button>}
      </div>
      <Refused sentence={refused?.sentence} />
    </div>
  );
}

export default VisitorCard;
