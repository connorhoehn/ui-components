import type { ReactNode } from 'react';

/** A command that breaks between its words: "--" and its flag on two lines read as two things. */
export function commandWords(command: string): ReactNode {
  return command.split(/(\s+)/).map((part, i) => (i % 2 ? part : <span key={i} className="inline-block max-w-full break-words">{part}</span>));
}
