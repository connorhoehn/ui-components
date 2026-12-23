// What an agent made, in a pane beside it: a page, images, a report.
//
// A PAGE IS UNTRUSTED CODE. It runs in a frame whose sandbox allows scripts and
// nothing else. Without `allow-same-origin` it has an origin of its own, so it
// reaches no cookie, storage or API of the application, wherever it is served
// from; and no referrer is sent. Neither can be changed from outside. Not
// `EmbeddedToolFrame`: that is for a trusted tool, keeps one frame for good and
// may be given its own origin.

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '../../../lib/cn';
import { safeDownloadHref, safeHref } from '../../../lib/safeHref';
import { ImageFilmstrip } from '../../shared/ImageFilmstrip';
import { MarkdownView } from '../../shared/MarkdownView';
import { outputsOf, type AgentOutput } from '../lib/agentRun';
import type { PanePreview } from '../lib/labView';
import type { PaneKind } from '../lib/paneKinds';
import { GlobeIcon } from '../../ui/Icons';

/** No forms, pop-ups, downloads or top navigation, and never the origin. */
const PAGE_SANDBOX = 'allow-scripts';

function Note({ children, alert = false }: { children: ReactNode; alert?: boolean }) {
  return <p role={alert ? 'alert' : 'status'} className="m-0 p-4 text-sm text-text-secondary">{children}</p>;
}

interface Frame { key: string; src: string }

/** The page as it was stays until the next one has loaded, so a change is not a blink. */
function PagePreview({ output, reloads }: { output: AgentOutput; reloads: number }) {
  const src = safeHref(output.url);
  const key = `${src}|${output.version ?? ''}|${reloads}`;
  const [shown, setShown] = useState<Frame | null>(null);
  const [next, setNext] = useState<Frame | null>(null);
  useEffect(() => {
    // One at a time: a page that changes faster than it loads still gets there.
    if (src && !next && shown?.key !== key) setNext({ key, src });
  }, [src, key, shown, next]);
  if (!src) return <Note>No page to show yet.</Note>;
  const frames = [shown, next].filter((f): f is Frame => f !== null);
  return (
    <div className="relative h-full bg-white">
      {frames.map((frame) => {
        const waits = frame === next;
        return (
          <iframe
            key={frame.key}
            title={waits && shown ? `${output.title}, loading` : output.title}
            src={safeHref(frame.src) ?? undefined}
            sandbox={PAGE_SANDBOX}
            allow=""
            referrerPolicy="no-referrer"
            data-testid="preview-page"
            data-loading={waits || undefined}
            {...(waits ? { 'aria-hidden': true, tabIndex: -1 } : {})}
            onLoad={() => { if (waits) { setShown(frame); setNext(null); } }}
            className={cn('absolute inset-0 block h-full w-full border-0', waits && 'invisible')}
          />
        );
      })}
    </div>
  );
}

const clock = (iso: string | null | undefined) => {
  const at = new Date(iso ?? '');
  return Number.isNaN(at.getTime()) ? null : at.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

function ImagePreview({ output, outputs, reloads, onPick }: { output: AgentOutput; outputs: readonly AgentOutput[]; reloads: number; onPick: (id: string | null) => void }) {
  const items = outputs.flatMap((o) => {
    // An image may also be one the host fetched itself (`blob:`): drawn as an <img> it runs nothing.
    const src = safeDownloadHref(o.url);
    return src ? [{ id: o.id, src, label: [o.title, clock(o.updatedAt)].filter(Boolean).join(', '), alt: o.title }] : [];
  });
  if (!items.length) return <Note>No image to show yet.</Note>;
  return (
    <ImageFilmstrip
      // A reload asks again for one that failed.
      key={reloads} fill label="Images, newest first" maxThumbs={items.length}
      items={items} value={output.id} onValueChange={(id) => onPick(id === outputs[0]?.id ? null : id)}
      className="p-3" data-testid="preview-image"
    />
  );
}

function ReportPreview({ output, reloads, load }: { output: AgentOutput; reloads: number; load: PanePreview['load'] }) {
  const [text, setText] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const latest = useRef({ load, output });
  latest.current = { load, output };
  const canLoad = !!load;
  useEffect(() => {
    const { load: read, output: which } = latest.current;
    if (!read) return;
    const stop = new AbortController();
    void Promise.resolve().then(() => read(which, stop.signal)).then(
      (markdown) => { if (!stop.signal.aborted) { setText(markdown); setFailed(false); } },
      () => { if (!stop.signal.aborted) setFailed(true); },
    );
    return () => stop.abort();
  }, [output.version, reloads, canLoad]);
  if (!canLoad) return <Note>No report to show yet.</Note>;
  return (
    <div tabIndex={0} role="document" aria-label={output.title} data-testid="preview-report" className="h-full overflow-y-auto outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-border-field">
      {failed && <Note alert>{text === null ? 'The report did not load.' : 'The newer version did not load.'}</Note>}
      {text !== null ? <MarkdownView markdown={text} images={false} headingOffset={1} className="max-w-[72ch] px-5 py-4" /> : !failed && <Note>Loading the report</Note>}
    </div>
  );
}

export interface PreviewPaneProps {
  preview: PanePreview;
  output: AgentOutput | null;
  /** Counts the times a person asked to load it again. */
  reloads: number;
  onPick: (outputId: string | null) => void;
}

export function PreviewPane({ preview, output, reloads, onPick }: PreviewPaneProps) {
  let body: ReactNode;
  // Another output is another document: the old one must not stand under the new title.
  if (!output) body = <Note>Nothing to show yet.</Note>;
  else if (preview.kind === 'page') body = <PagePreview key={output.id} output={output} reloads={reloads} />;
  else if (preview.kind === 'image') body = <ImagePreview output={output} outputs={outputsOf(preview.outputs, 'image')} reloads={reloads} onPick={onPick} />;
  else body = <ReportPreview key={output.id} output={output} reloads={reloads} load={preview.load} />;
  return <div data-testid="preview-pane" data-preview={preview.kind} className="h-full min-h-0 overflow-hidden bg-surface text-text-primary">{body}</div>;
}

/** The kind of every pane with a `preview`. The lab draws its body itself, so it is not in a registry or a kind menu. */
export const PREVIEW_PANE_KIND: PaneKind = {
  id: 'preview',
  label: 'preview',
  title: 'Preview',
  description: 'What an agent made.',
  statusMode: 'read-only',
  icon: <GlobeIcon size={14} />,
  render: () => null,
};
