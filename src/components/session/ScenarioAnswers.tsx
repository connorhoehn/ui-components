// The prepared answers behind one button of `ScenarioDesk`: a search field and the few that fit best. What somebody would ask about to
// hear an answer is searched and never shown.

import { useMemo, useState, type KeyboardEvent } from 'react';
import { Button } from '../ui/Button';
import { IconButton } from '../ui/IconButton';
import { CheckIcon, CloseIcon } from '../ui/Icons';
import { Avatar } from '../shared/Avatar';
import { SearchInput } from '../shared/SearchInput';
import { T } from '../shared/Text';
import { deflectKey, factKey, type ScenarioControlFact } from './ScenarioControls';
import { Refused } from './scenarioParts';

/** How many answers show before somebody asks for all of them. */
const FEW = 4;

const wordsOf = (text: string): string[] => text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((word) => word.length > 1);

/** The facts with the most of the typed words in them, best first; all of them, in the order given, for no words. */
export function matchingFacts(facts: readonly ScenarioControlFact[], query: string): readonly ScenarioControlFact[] {
  const words = [...new Set(wordsOf(query))];
  if (words.length === 0) return facts;
  const scored = facts.map((fact) => {
    const text = [fact.text, ...(fact.topics ?? []), fact.holder.name, fact.holder.role ?? ''].join(' ').toLowerCase();
    return { fact, score: words.filter((word) => text.includes(word)).length };
  });
  const best = Math.max(...scored.map(({ score }) => score), 0);
  // Every word found somewhere: nothing that lacks one of them is a match. Else what has most of what the best one has.
  const least = best === words.length ? best : Math.max(1, Math.ceil(best * 0.6));
  return scored.filter(({ score }) => score >= least).sort((a, b) => b.score - a.score).map(({ fact }) => fact);
}

export function ScenarioAnswers({ facts, busy, refusalOf, onSay, onDeflect, onClose, testId }: {
  /** The best for what was last asked first. */
  facts: readonly ScenarioControlFact[];
  busy: (key: string) => boolean;
  refusalOf: (key: string) => string | undefined;
  onSay?: (factId: string) => void;
  onDeflect?: (holderId: string) => void;
  onClose: () => void;
  testId: string;
}) {
  const [query, setQuery] = useState('');
  const [all, setAll] = useState(false);
  const found = useMemo(() => matchingFacts(facts, query), [facts, query]);
  const holders = useMemo(() => [...new Map(facts.map(({ holder }) => [holder.id, holder])).values()], [facts]);
  const shown = all ? found : found.slice(0, FEW);
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || query) return;
    event.stopPropagation();
    onClose();
  };
  return (
    <section aria-label="Answer for a teammate" className="border-b border-border bg-surface-inset py-2" onKeyDown={onKeyDown} data-testid={`${testId}-answers`}>
      <div className="flex items-center gap-2 px-3">
        <SearchInput autoFocus value={query} onChange={setQuery} placeholder="What did they ask?" aria-label="Search the prepared answers" className="flex-1" data-testid={`${testId}-fact-search`} />
        <IconButton size="sm" icon={<CloseIcon />} aria-label="Close the answers" onClick={onClose} data-testid={`${testId}-answers-close`} />
      </div>
      <ul className="m-0 list-none p-0 pt-1">
        {shown.map((fact) => (
          <li key={fact.id} className="flex items-start gap-2 px-3 py-1.5" data-said={fact.said ? 'true' : undefined} data-testid={`${testId}-fact-${fact.id}`}>
            <Avatar name={fact.holder.name} src={fact.holder.portrait} size={24} showTitle={false} />
            <div className="min-w-0 flex-1">
              <T as="p" size="sm" tone={fact.said ? 'secondary' : 'primary'} clamp={3}>
                <span className="font-medium">{fact.holder.name}</span>{` ${fact.text}`}
              </T>
              <Refused sentence={refusalOf(factKey(fact.id))} />
            </div>
            {fact.said && <span className="mt-1 inline-flex shrink-0 items-center gap-0.5 text-success-fg"><CheckIcon size={12} /><T size="xs" weight="medium" tone="inherit">Said</T></span>}
            {onSay && (
              <Button size="sm" variant={fact.said ? 'ghost' : 'secondary'} className="shrink-0" disabled={busy(factKey(fact.id))} aria-label={`${fact.said ? 'Say again' : 'Say it'}: ${fact.text}`} onClick={() => onSay(fact.id)} data-testid={`${testId}-fact-${fact.id}-say`}>
                {fact.said ? 'Say again' : 'Say it'}
              </Button>
            )}
          </li>
        ))}
        {found.length === 0 && <li className="px-3 py-2"><T size="sm" tone="secondary">{`Nobody has an answer about “${query.trim()}”.`}</T></li>}
      </ul>
      <div className="flex flex-wrap items-center gap-x-1 gap-y-1 px-3 pt-1">
        {onDeflect && holders.length > 0 && <>
          <T size="xs" tone="secondary" className="mr-1">Doesn’t know</T>
          {holders.map(({ id, name }) => (
            <Button key={id} size="sm" variant="ghost" disabled={busy(deflectKey(id))} aria-label={`${name} doesn’t know`} onClick={() => onDeflect(id)} data-testid={`${testId}-deflect-${id}`}>{name.split(' ')[0]}</Button>
          ))}
        </>}
        {found.length > FEW && (
          <Button size="sm" variant="link" className="ml-auto" aria-expanded={all} onClick={() => setAll((on) => !on)} data-testid={`${testId}-answers-all`}>
            {all ? 'Show the best' : `Show all ${found.length}`}
          </Button>
        )}
      </div>
      {holders.map(({ id }) => <Refused key={id} sentence={refusalOf(deflectKey(id))} className="px-3" />)}
    </section>
  );
}
