/**
 * How each project works, as an ordered pipeline. Every step restates what the
 * case study in site.ts already says; no new claims live here.
 */

export type FlowStep = {
  label: string;
  detail: string;
  /** marks the step where a human or a hard guard decides */
  gate?: boolean;
};

export const projectFlows: Record<string, FlowStep[]> = {
  adequia: [
    { label: 'Tender PDF', detail: '100–268 pages' },
    { label: 'Section retrieval', detail: 'semantic chunks, keyword re-rank' },
    { label: 'Position extraction', detail: 'typed schema' },
    { label: 'Vector pre-filter', detail: 'zero LLM calls' },
    { label: 'Hybrid scoring', detail: 'rules + pgvector + one LLM judgment' },
    { label: 'Cited report', detail: 'citation ledger checked in code' },
    { label: 'Human review', detail: 'LangGraph interrupt', gate: true },
  ],
  resumiq: [
    { label: '9 job sources', detail: 'SSRF-hardened daily scan' },
    { label: 'Job analysis', detail: 'agent 1' },
    { label: 'Compatibility score', detail: 'below threshold: gap report', gate: true },
    { label: 'Content selection', detail: 'typed profile is the only source' },
    { label: 'Critique & revise', detail: 'Zod-validated, one repair' },
    { label: 'LaTeX resume', detail: 'one page + outreach draft' },
  ],
  prospectra: [
    { label: 'Public signals', detail: 'tech-debt evidence, several sources' },
    { label: 'Scoring', detail: 'degrades if a source is missing' },
    { label: 'Draft outreach', detail: '3 copy frameworks, multi-key LLMs' },
    { label: 'Post-check', detail: 'one retry on failure' },
    { label: 'Human approval', detail: 'every email and follow-up', gate: true },
    { label: 'Locked claim', detail: 'row lock blocks double sends', gate: true },
    { label: 'Send', detail: 'daily cap, no bypass' },
  ],
  chorus: [
    { label: 'EPUB', detail: 'chapters + metadata' },
    { label: 'Segmentation', detail: 'narration vs dialogue' },
    { label: 'Attribution', detail: 'who speaks each line' },
    { label: 'Casting', detail: 'one voice per character, kept' },
    { label: 'Kokoro TTS', detail: 'ONNX Runtime on CPU' },
    { label: 'Chaptered .m4b', detail: 'FFmpeg, resumable per chapter' },
  ],
  tickit: [
    { label: 'Request', detail: 'case with acts and tickets' },
    { label: 'Audit entry', detail: 'previous hash + RSA signature' },
    { label: 'Push', detail: 'STOMP over WebSocket' },
    { label: 'Blocked ticket', detail: 'needs a fix', gate: true },
    { label: 'Top-3 retrieval', detail: 'similar past blockages, ChromaDB' },
    { label: 'Local LLM', detail: 'Ollama, data stays on-prem' },
  ],
  'cuda-neural-net-kernels': [
    { label: 'Naive matmul', detail: 'non-coalesced baseline' },
    { label: 'Coalesced', detail: '7.3× from access pattern alone' },
    { label: 'cuBLAS SGEMM', detail: 'vendor library' },
    { label: 'Tensor Cores', detail: 'WMMA, FP16 in / FP32 acc' },
    { label: 'Reduction', detail: 'naive → warp shuffle, 8.95×' },
  ],
  'esg-text-classification': [
    { label: 'Corporate text', detail: '4 binary labels' },
    { label: 'Stratified split', detail: '21,373 / 5,324 rows' },
    { label: 'TF-IDF + LR', detail: 'class-weighted baseline' },
    { label: 'Fine-tuned BERT', detail: 'sigmoid head, 3 epochs' },
    { label: 'Macro-F1', detail: '0.640 → 0.744' },
  ],
};
