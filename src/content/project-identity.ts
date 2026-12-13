/**
 * Each project's own color, chosen for what the project is about rather than
 * the site accent. TickIT uses Orange's brand orange (it was built for Orange)
 * and the CUDA lab uses NVIDIA green (it runs on an RTX GPU).
 */
export const projectColors: Record<string, string> = {
  adequia: '#4c8dff', // trust, enterprise matching
  resumiq: '#f472b6', // personal, the career document
  prospectra: '#ff5a4e', // target, outreach
  chorus: '#a78bfa', // voice, storytelling
  tickit: '#ff7900', // Orange brand orange
  'cuda-neural-net-kernels': '#76b900', // NVIDIA green
  'esg-text-classification': '#10b981', // sustainability
};

export function projectColor(slug: string): string {
  return projectColors[slug] ?? 'var(--color-accent)';
}
