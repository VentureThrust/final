import { type ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <div className="flex flex-col items-start justify-between gap-4 border-b pb-4 md:flex-row md:items-center">
      <div className="space-y-1">
        <h1 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
          {title}
        </h1>
        <p className="text-muted-foreground">{description}</p>
      </div>
      {children && <div className="flex shrink-0 items-center gap-2 self-end md:self-auto">{children}</div>}
    </div>
  );
}
