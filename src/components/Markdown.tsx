import ReactMarkdown, { type ExtraProps } from 'react-markdown';
import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import remarkGfm from 'remark-gfm';

interface MarkdownProps {
  children: string;
}

export function Markdown({ children }: MarkdownProps) {
  return (
    <div className="prose prose-sm dark:prose-invert max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          p: ({ children: nodeChildren }) => (
            <p className="mb-2 last:mb-0">{nodeChildren}</p>
          ),
          code: (
            props: DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & ExtraProps
          ) => {
            const { children: codeChildren, className } = props;
            const lang = /language-(\w+)/.exec(className || '')?.[1];
            const text = String(codeChildren ?? '');
            const isMultiLine = text.includes('\n');

            if (!isMultiLine) {
              return (
                <code className="rounded bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 text-[0.85em] font-mono">
                  {text}
                </code>
              );
            }

            return (
              <pre className="rounded-lg bg-zinc-900 text-zinc-100 p-3 text-xs overflow-x-auto">
                <code className={lang ? `language-${lang}` : undefined}>
                  {text}
                </code>
              </pre>
            );
          },
          ul: ({ children: nodeChildren }) => (
            <ul className="list-disc pl-5 space-y-1">{nodeChildren}</ul>
          ),
          ol: ({ children: nodeChildren }) => (
            <ol className="list-decimal pl-5 space-y-1">{nodeChildren}</ol>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

