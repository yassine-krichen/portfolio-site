import { StackIcon, techIconKey } from './stack-icon';

/** A stack tag with its mark when one exists; same box as the plain tags. */
export function TechTag({ name }: { name: string }) {
  const icon = techIconKey(name);
  return (
    <li className="inline-flex items-center gap-1.5 border border-hairline px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-muted hover:text-text">
      {icon && <StackIcon icon={icon} className="h-3 w-3 shrink-0" />}
      {name}
    </li>
  );
}
