import type { ReactNode } from 'react';
import {
  siAngular,
  siClaudecode,
  siCplusplus,
  siDocker,
  siDotnet,
  siExpress,
  siFastapi,
  siFfmpeg,
  siFramer,
  siGithubactions,
  siGitlab,
  siGraphql,
  siHuggingface,
  siJavascript,
  siLangchain,
  siLanggraph,
  siLatex,
  siModelcontextprotocol,
  siMongodb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNvidia,
  siOllama,
  siOnnx,
  siPostgresql,
  siPrisma,
  siPytest,
  siPython,
  siPytorch,
  siReact,
  siRedis,
  siScikitlearn,
  siSharp,
  siSpringboot,
  siSupabase,
  siSwc,
  siTailwindcss,
  siTypescript,
  siZod,
  type SimpleIcon,
} from 'simple-icons';

const ICONS: Record<string, SimpleIcon> = {
  siAngular,
  siClaudecode,
  siCplusplus,
  siDocker,
  siDotnet,
  siExpress,
  siFastapi,
  siFfmpeg,
  siFramer,
  siGithubactions,
  siGitlab,
  siGraphql,
  siHuggingface,
  siJavascript,
  siLangchain,
  siLanggraph,
  siLatex,
  siModelcontextprotocol,
  siMongodb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNvidia,
  siOllama,
  siOnnx,
  siPostgresql,
  siPrisma,
  siPytest,
  siPython,
  siPytorch,
  siReact,
  siRedis,
  siScikitlearn,
  siSharp,
  siSpringboot,
  siSupabase,
  siSwc,
  siTailwindcss,
  siTypescript,
  siZod,
};

/**
 * Hand-drawn glyphs for tools without a usable brand mark. Same 24px grid and
 * currentColor as the simple-icons set, stroked at 2 so they sit beside the
 * filled marks without looking heavier.
 */
const CUSTOM: Record<string, ReactNode> = {
  // a document under a magnifier: retrieve, then generate
  rag: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 2h9l4 4v6" />
      <path d="M4 2v19h7" />
      <path d="M7 8h6M7 12h4" />
      <circle cx="17" cy="17" r="4" />
      <path d="M20 20l3 3" />
    </g>
  ),
  // vectors from one origin, with a similarity arc
  pgvector: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 21L21 5M3 21l15 0M3 21L9 3" />
      <path d="M12 21a9 9 0 0 0-2-6" />
      <circle cx="21" cy="5" r="1.5" fill="currentColor" />
    </g>
  ),
  // overlapping circles, after Chroma's own mark
  chromadb: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="9" cy="12" r="6" />
      <circle cx="15" cy="12" r="6" />
      <path d="M12 7.2a6 6 0 0 1 0 9.6a6 6 0 0 1 0-9.6z" fill="currentColor" />
    </g>
  ),
  // one connection, messages both ways
  websockets: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 8h16M15 4l4 4-4 4" />
      <path d="M21 16H5M9 12l-4 4 4 4" />
    </g>
  ),
  // a steaming cup
  java: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 11h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z" />
      <path d="M17 12h1.5a2.5 2.5 0 0 1 0 5H17" />
      <path d="M8 2c-1 1.5 1 2.5 0 4M12 2c-1 1.5 1 2.5 0 4" />
    </g>
  ),
  // a table cylinder
  sql: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </g>
  ),
  // a spark: generated output
  llm: (
    <path
      fill="currentColor"
      d="M12 1l2.4 7.1L21.5 10.5l-7.1 2.4L12 20l-2.4-7.1L2.5 10.5l7.1-2.4zM19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9z"
    />
  ),
  // a waveform: speech synthesis
  audio: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
      <path d="M3 10v4M7 6v12M11 3v18M15 7v10M19 10v4" />
    </g>
  ),
  // a browser with a cursor: end-to-end automation
  browser: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="3" width="20" height="16" />
      <path d="M2 7h20" />
      <path d="M11 11l6 3-3 1-1 3z" fill="currentColor" />
    </g>
  ),
};

/** Display name (as written in site.ts) to icon key. */
const BY_NAME: Record<string, string> = {
  FastAPI: 'siFastapi',
  LangGraph: 'siLanggraph',
  LangChain: 'siLangchain',
  PostgreSQL: 'siPostgresql',
  pgvector: 'pgvector',
  Redis: 'siRedis',
  Ollama: 'siOllama',
  'Next.js': 'siNextdotjs',
  MCP: 'siModelcontextprotocol',
  TypeScript: 'siTypescript',
  NestJS: 'siNestjs',
  Prisma: 'siPrisma',
  LaTeX: 'siLatex',
  Playwright: 'browser',
  LLMs: 'llm',
  Python: 'siPython',
  'Kokoro TTS': 'audio',
  'ONNX Runtime': 'siOnnx',
  FFmpeg: 'siFfmpeg',
  pytest: 'siPytest',
  'Spring Boot': 'siSpringboot',
  Java: 'java',
  Angular: 'siAngular',
  WebSocket: 'websockets',
  WebSockets: 'websockets',
  ChromaDB: 'chromadb',
  CUDA: 'siNvidia',
  cuBLAS: 'siNvidia',
  WMMA: 'siNvidia',
  'C++': 'siCplusplus',
  PyTorch: 'siPytorch',
  BERT: 'siHuggingface',
  'scikit-learn': 'siScikitlearn',
  Supabase: 'siSupabase',
  Zod: 'siZod',
  'Tailwind CSS': 'siTailwindcss',
  'Framer Motion': 'siFramer',
  SWC: 'siSwc',
  'ASP.NET Core': 'siDotnet',
  RAG: 'rag',
  SQL: 'sql',
};

export function techIconKey(name: string): string | undefined {
  return BY_NAME[name];
}

type StackIconProps = {
  icon: string;
  className?: string;
};

/**
 * Brand mark from simple-icons path data, or a custom glyph, tinted via
 * currentColor. Decorative: the item's name is always rendered next to it.
 */
export function StackIcon({ icon, className }: StackIconProps) {
  const data = ICONS[icon];
  const custom = CUSTOM[icon];
  if (!data && !custom) return null;

  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
    >
      {data ? <path d={data.path} /> : custom}
    </svg>
  );
}
