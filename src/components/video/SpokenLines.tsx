// ui-components/src/components/video/SpokenLines.tsx
//
// What was said in a call, for a page that gives its room to the work.
//
//   SpokenLine   the one line being said now, in a bar's height: the picture,
//                the name and the words on up to two lines of small text. Its
//                size is the bar's whatever is said, so nothing moves
//                (`HuddleBar` `context`). A press opens the whole list.
//   SpokenLines  everything that was said, whole, the newest first, with the
//                time, narrow enough for a 176px strip (`CallStrip`). A file
//                somebody sent is a line with Open.
//
// `SpokenCaption` is a card of its own under a stage; these two are lines in
// something else. Neither is a live region: say each line once from a
// `LiveRegion` that stays mounted, because these come, go and are redrawn.

import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Avatar } from '../shared/Avatar';
import Chip from '../shared/Chip';
import { T } from '../shared/Text';
import { Button } from '../ui/Button';

export interface SpokenLineItem {
  id: string;
  /** Who said it. */
  name: string;
  /** Their picture; absent: `mark`, else the initials. */
  portrait?: string;
  /** Drawn in place of the picture (an `AssistantMark`). */
  mark?: ReactNode;
  /** When, in words ("2:05 PM"). */
  time?: string;
  /** The words. */
  text?: string;
  /** A question to answer: marked as one. */
  question?: boolean;
  /** It is being said now. */
  speaking?: boolean;
  /** A file that came with it, or instead of words. */
  file?: { title: string; onOpen: () => void; /** Nobody has opened it yet. */ isNew?: boolean; /** `data-testid` of its button. Default `<testId>-file`. */ testId?: string };
  /** `data-testid` of the line. Default `<testId>-line`. */
  testId?: string;
}

const Picture = ({ line, size }: { line: SpokenLineItem; size: number }) => <>{line.mark ?? <Avatar name={line.name} {...(line.portrait ? { src: line.portrait } : {})} size={size} showTitle={false} />}</>;

export interface SpokenLineProps {
  line: SpokenLineItem;
  /** Opens the list with every line whole. */
  onOpen?: () => void;
  /** The press's name. Default "Show everything that was said". */
  openLabel?: string;
  /** The button of a line's file. Default "Open". */
  openFileLabel?: string;
  className?: string;
  'data-testid'?: string;
}

export function SpokenLine({ line, onOpen, openLabel = 'Show everything that was said', openFileLabel = 'Open', className, 'data-testid': testId = 'spoken-line' }: SpokenLineProps) {
  const words = line.text ?? (line.file ? `sent you ${line.file.title}` : '');
  const body = (
    <>
      <span className={cn('inline-flex shrink-0 rounded-full', line.speaking && 'ring-2 ring-success ring-offset-1 ring-offset-surface')} data-speaking={line.speaking ? 'true' : 'false'}>
        <Picture line={line} size={28} />
      </span>
      <span className="line-clamp-2 min-w-0 text-left text-xs leading-4 text-text-primary" data-testid={`${testId}-words`}>
        <span className="font-semibold">{line.name}</span>
        {line.question && <span className="ml-1.5 font-medium text-info-fg">Question</span>}
        <span className="ml-1.5">{words}</span>
      </span>
    </>
  );
  const row = 'flex min-w-0 items-center gap-2.5';
  return (
    <div className={cn('flex h-9 min-w-0 max-w-full items-center gap-3', className)} data-testid={testId}>
      {onOpen
        ? <button data-ui-part="" type="button" onClick={onOpen} title={openLabel} className={cn(row, 'cursor-pointer rounded-md border-0 bg-transparent px-1 py-0.5 hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-primary')} data-testid={`${testId}-open`}>{body}</button>
        : <div className={cn(row, 'px-1')}>{body}</div>}
      {line.file && <Button variant="secondary" size="sm" onClick={line.file.onOpen} aria-label={`${openFileLabel} ${line.file.title}`} className="shrink-0" data-testid={line.file.testId ?? `${testId}-file`}>{openFileLabel}</Button>}
    </div>
  );
}

export interface SpokenLinesProps {
  /** Newest first. */
  lines: readonly SpokenLineItem[];
  /** Shown while nothing was said. */
  emptyText?: string;
  'aria-label'?: string;
  openFileLabel?: string;
  className?: string;
  'data-testid'?: string;
}

export function SpokenLines({ lines, emptyText, 'aria-label': ariaLabel = 'What was said', openFileLabel = 'Open', className, 'data-testid': testId = 'spoken-lines' }: SpokenLinesProps) {
  return (
    <ol aria-label={ariaLabel} className={cn('m-0 flex list-none flex-col gap-3 p-0', className)} data-testid={testId}>
      {lines.length === 0 && emptyText && <T as="li" size="xs" tone="tertiary" wrap>{emptyText}</T>}
      {lines.map((line) => (
        <li key={line.id} className="flex min-w-0 flex-col gap-1" data-testid={line.testId ?? `${testId}-line`} data-speaking={line.speaking ? 'true' : 'false'}>
          <span className="flex min-w-0 items-center gap-1.5">
            <span className={cn('inline-flex shrink-0 rounded-full', line.speaking && 'ring-2 ring-success ring-offset-1 ring-offset-surface')}><Picture line={line} size={20} /></span>
            <T size="xs" weight="semibold" truncate>{line.name}</T>
            {line.time && <T size="xs" tone="tertiary" tabular className="ml-auto whitespace-nowrap">{line.time}</T>}
          </span>
          {line.question && <span className="flex"><Chip size="xs" tone="info">Question</Chip></span>}
          {line.text && <T size="xs" wrap className="leading-[1.125rem]" data-testid={`${testId}-words`}>{line.text}</T>}
          {line.file && (
            <span className="flex min-w-0 flex-col items-start gap-1.5">
              <T size="xs" weight="medium" wrap>{line.file.title}</T>
              <span className="flex items-center gap-2">
                <Button variant="secondary" size="sm" onClick={line.file.onOpen} aria-label={`${openFileLabel} ${line.file.title}`} data-testid={line.file.testId ?? `${testId}-file`}>{openFileLabel}</Button>
                {line.file.isNew && <Chip size="xs" tone="accent">New</Chip>}
              </span>
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

export default SpokenLines;
