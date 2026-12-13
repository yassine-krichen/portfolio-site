import {
  siAngular,
  siClaudecode,
  siDocker,
  siDotnet,
  siExpress,
  siFastapi,
  siGithubactions,
  siGitlab,
  siGraphql,
  siJavascript,
  siLangchain,
  siLanggraph,
  siModelcontextprotocol,
  siMongodb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siOllama,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siRedis,
  siSharp,
  siSpringboot,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons';

const ICONS: Record<string, SimpleIcon> = {
  siAngular,
  siClaudecode,
  siDocker,
  siDotnet,
  siExpress,
  siFastapi,
  siGithubactions,
  siGitlab,
  siGraphql,
  siJavascript,
  siLangchain,
  siLanggraph,
  siModelcontextprotocol,
  siMongodb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siOllama,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siRedis,
  siSharp,
  siSpringboot,
  siTypescript,
};

type StackIconProps = {
  icon: string;
  className?: string;
};

/**
 * Brand mark from simple-icons path data, tinted via currentColor.
 * Decorative: the item's name is always rendered next to it.
 */
export function StackIcon({ icon, className }: StackIconProps) {
  const data = ICONS[icon];
  if (!data) return null;

  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
    >
      <path d={data.path} />
    </svg>
  );
}
