/**
 * Architecture diagrams, copied from each project's public README so the
 * portfolio and the repository never disagree. CUDA and ESG have no README
 * diagram; theirs restate facts from their READMEs.
 */

export type ArchitectureDiagram = {
  title: string;
  source: string;
};

export const projectArchitecture: Record<string, ArchitectureDiagram[]> = {
  adequia: [
    {
      title: 'System',
      source: `graph TD
    TDR[TDR / RFP] --> API[FastAPI service<br/>LangGraph orchestrator]
    CVDB[CV database] --> API
    API -->|structured data + embeddings| PG[(PostgreSQL + pgvector)]
    API -->|job queue, cache| REDIS[(Redis + RQ)]
    API -->|trace per node call| TRACE[LangSmith]
    API -->|lookup tools over MCP| MCP[MCP server<br/>decisions, skill taxonomy]
    PG -->|ranked results| WEB[Next.js dashboard]
    WEB -->|approve / reject / override| API`,
    },
    {
      title: 'LangGraph nodes',
      source: `graph TD
    ingest[ingest: parse to text] --> extract[extract: structured extraction]
    extract --> normalize[normalize_skills: embed, retrieve, rerank, retry]
    normalize --> score[score: hard filters + weighted similarity + LLM judgment]
    score -->|passed| anomalies[detect_anomalies]
    score -->|failed| report[generate_report: rationale + citations]
    anomalies --> report
    report --> review[human_review: interrupt]
    review -->|decision written back| historical[(historical_decisions)]`,
    },
  ],
  resumiq: [
    {
      title: 'System',
      source: `graph TD
  Web["apps/web (Next.js)"] -->|"REST + SSE"| API["apps/api (NestJS)"]
  API -->|"Prisma"| DB[("Neon Postgres")]
  API -->|"BullMQ"| Q[("Redis (Upstash)")]
  Q --> SC["job-scraper worker"]
  Q --> MP["match-preview worker"]
  Q --> RG["resume-gen worker"]
  SC -->|"scanTrackedCompanies()"| JS["packages/job-scanner"]
  JS -->|"HTTPS"| Boards["9 job sources"]
  API --> AB["packages/ai-bridge"]
  AB -->|"OpenAI-compatible, validated JSON"| LLM["freellmapi"]
  API --> RR["packages/resume-renderer"]
  RR -->|"spawn"| T["tectonic / typst"]
  API -.->|"types + validation"| SCH["packages/schemas"]
  Web -.->|"types + validation"| SCH`,
    },
    {
      title: 'One application, end to end',
      source: `sequenceDiagram
  participant U as User
  participant A as apps/api
  participant Q as resume-gen queue
  participant B as ai-bridge
  participant R as resume-renderer
  U->>A: POST /api/jobs/:id/swipe-right
  A->>Q: enqueue { userId, jobId }
  Q->>B: analyze job, check compatibility
  alt below match threshold
    B-->>Q: gap report (saved, no resume)
  else fits
    Q->>B: selectAndDraft, critiqueAndRevise
    Q->>R: render PDF
    Q->>B: generateEmail
    Q-->>A: status email_drafted
  end
  U->>A: review, then POST /api/applications/:id/confirm`,
    },
  ],
  prospectra: [
    {
      title: 'System',
      source: `graph TD
    CRON[Vercel Cron] -->|Bearer CRON_SECRET| DISC[/api/cron/discover/]
    CRON -->|Bearer CRON_SECRET| DAILY[/api/cron/daily/]
    RESEND_SVC[Resend] -->|svix signature| WEBHOOK[/api/webhooks/resend/]
    DISC --> DISCSVC[discovery.service.ts]
    DISCSVC -->|category+geo search| BA[Branch A sources]
    DISCSVC -->|topic/recency| BB[Branch B sources]
    DISCSVC -->|tech staleness| BW[BuiltWith]
    DISCSVC -->|upsert by domain| DB[(Postgres via Prisma)]
    DAILY --> DRAFTSVC[drafting.service.ts]
    DAILY --> FOLLOWSVC[followup-scheduler.ts]
    DAILY --> RETSVC[retention-scheduler.ts]
    DRAFTSVC -->|random pick| ROTATION[Gemini / Groq]
    DRAFTSVC --> DB
    UI[Dashboard] -->|session cookie| APPROVE[/api/queue/approve/]
    APPROVE --> SENDSVC[send-queue.service.ts]
    SENDSVC -->|atomic claim, cap check| DB
    SENDSVC --> RESEND_OUT[Resend: send]
    FOLLOWSVC -->|cap check, atomic claim| DB
    FOLLOWSVC --> RESEND_OUT
    RETSVC --> RESEND_OUT
    WEBHOOK --> REPLYSVC[reply-detection.service.ts]
    REPLYSVC -->|doNotContact = true| DB`,
    },
  ],
  chorus: [
    {
      title: 'Pipeline',
      source: `graph LR
  A[EPUB] -->|spine + headings| B[epub/parser]
  B -->|paragraphs| C[text/segmenter]
  C -->|narration and dialogue runs| D[attribution]
  D -->|speaker per line| E[tts/voices cast]
  E -->|voice per character| F[tts/engine Kokoro]
  F -->|24 kHz mono audio| G[assemble/audio + music]
  G -->|chapter WAVs| H[ffmpeg mux]
  H --> I[.m4b parts]`,
    },
    {
      title: 'Hosted rendering',
      source: `graph TD
  UI[Next.js frontend] -->|REST + JWT| API[FastAPI]
  API -->|SQLAlchemy| PG[(Postgres)]
  API -->|presigned upload URL| R2[(R2 or MinIO)]
  API -->|trigger| CR[Cloud Run Job]
  LD[local_daemon] -->|poll queued jobs| PG
  CR --> RJ[worker/render]
  LD --> RJ
  RJ -->|download EPUB| R2
  RJ -->|run| P[book2audio.pipeline]
  RJ -->|progress + heartbeat| PG
  RJ -->|upload parts| R2`,
    },
  ],
  tickit: [
    {
      title: 'System',
      source: `graph TD
  UI[Angular client] --JWT REST--> API[Spring Boot API]
  UI --STOMP /ws--> API
  API --JPA--> PG[(PostgreSQL)]
  API --hash + RSA sign--> LEDGER[Ledger entries]
  LEDGER --stored in--> PG
  API --POST /retrieve top_k=3--> RAG[FastAPI RAG service]
  RAG --vector query--> CHROMA[(ChromaDB)]
  API --prompt + context--> LLM[Ollama]
  SCHED[Schedulers] --SLA checks, risk prediction--> API`,
    },
  ],
  'cuda-neural-net-kernels': [
    {
      title: 'Optimization ladder',
      source: `graph LR
  N[Naive matmul<br/>non-coalesced] -->|7.3x| C[Coalesced access]
  C --> B[cuBLAS SGEMM]
  B --> T[Tensor Cores<br/>WMMA FP16 in, FP32 acc<br/>14.3 TFLOPS]
  R0[Reduction: naive] --> R1[Interleaved addressing]
  R1 --> R2[Unrolled last warp]
  R2 -->|8.95x total| R3[Warp shuffle<br/>__shfl_down_sync]`,
    },
  ],
  'esg-text-classification': [
    {
      title: 'Experiment',
      source: `graph LR
  D[Corporate text<br/>E, S, G, non-ESG labels] --> S[Multilabel-stratified split<br/>21,373 / 5,324]
  S --> B[TF-IDF + class-weighted LR<br/>macro-F1 0.640]
  S --> M[bert-base-uncased fine-tune<br/>sigmoid head, 3 epochs]
  M --> E[macro-F1 0.744<br/>E-class F1 0.357 to 0.622]
  B --> E`,
    },
  ],
};
