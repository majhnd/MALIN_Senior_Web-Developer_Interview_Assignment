import { Fragment } from 'react';

export function Lines({ text }: { text: string | null | undefined }) {
  if (!text) return null;
  const parts = text.split('\n');
  return (
    <>
      {parts.map((line, i) => (
        <Fragment key={i}>
          {line}
          {i < parts.length - 1 && <br />}
        </Fragment>
      ))}
    </>
  );
}

export function flatten(text: string | null | undefined): string {
  return (text ?? '').replace(/\s*\n\s*/g, ' ');
}
