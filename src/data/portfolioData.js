export const PORTFOLIO = {
  profile: {
    name: 'Kishore Varma',
    firstName: 'Kishore',
    lastName: 'Varma',
    creditPrefix: 'Code by ',
    headline: 'Engineering Intelligent Software & AI-Powered Experiences.',
    subtitle: 'AI Engineer | Software Engineer | Full-Stack & Backend Developer',
    locationLabel: 'Based in India',
    locationShort: 'India',
    timeZone: 'Asia/Kolkata',
    timeZoneLabel: 'IST',
    domain: 'https://kishoreport.dpdns.org',
    domainLabel: 'kishoreport.dpdns.org',
    edition: '2026 © Edition',
    email: (import.meta.env.VITE_CONTACT_EMAIL || '').trim(),
    heroImage: '/assets/hero-portrait.png',
    avatarImage: '/assets/avatar.png',
    resumeUrl: (import.meta.env.VITE_RESUME_URL || '').trim(),
    resumeFileName: 'Kishore_Varma_Resume.pdf',
  },

  seo: {
    home: {
      title: 'Kishore Varma — AI Engineer & Software Engineer',
      description:
        'Engineering Intelligent Software & AI-Powered Experiences. Portfolio of Kishore Varma — AI Engineer, Software Engineer, and Full-Stack & Backend Developer.',
      canonical: 'https://kishoreport.dpdns.org/',
    },
    work: {
      title: 'Work & Case Studies — Kishore Varma',
      description:
        'Detailed engineering case studies across FLOW OS, MIKEY, DROP CHAIN, and ASC-007 by Kishore Varma.',
      canonical: 'https://kishoreport.dpdns.org/work',
    },
    about: {
      title: 'About — Kishore Varma',
      description:
        'Employment history at LeadXpo, B.Tech in Software Product Engineering, technical expertise, and engineering capabilities of Kishore Varma.',
      canonical: 'https://kishoreport.dpdns.org/about',
    },
    contact: {
      title: 'Contact — Kishore Varma',
      description:
        'Connect with Kishore Varma for AI engineering, full-stack web development, and backend systems.',
      canonical: 'https://kishoreport.dpdns.org/contact',
    },
  },

  greetings: [
    { text: 'Hello', lang: 'en' },
    { text: 'Namaste', lang: 'en' },
    { text: 'Bonjour', lang: 'fr' },
    { text: 'Ciao', lang: 'it' },
    { text: 'Olá', lang: 'pt' },
    { text: 'こんにちは', lang: 'ja' },
    { text: 'Guten Tag', lang: 'de' },
    { text: 'Welcome', lang: 'en' },
  ],

  navLinks: [
    { label: 'Work', path: '/work', pageName: 'Work' },
    { label: 'About', path: '/about', pageName: 'About' },
    { label: 'Contact', path: '/contact', pageName: 'Contact' },
  ],

  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/NKishoreVarma',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/kishore-varma-ab2499317/',
    },
  ],

  about: {
    leadLines: [
      'Engineering intelligent software',
      '& AI-powered experiences.',
    ],
    summary:
      'I build intelligent software products, modern web applications, and reliable backend systems. My work focuses on AI-powered applications, large language models, RAG architectures, multi-agent systems, API development, database design, and full-stack engineering.',
    aboutHeadlineLines: [
      'Engineering intelligent software',
      'from backend to AI systems',
    ],
    aboutDetailParagraph:
      'Working across AI engineering, full-stack web development, and backend architecture—focused on turning complex retrieval pipelines, agent workflows, and product requirements into dependable software.',
  },

  services: [
    {
      number: '01',
      title: 'Artificial Intelligence Engineering',
      description:
        'Designing LLM-powered systems, retrieval-augmented generation (RAG) pipelines, semantic search, and structured evaluation workflows.',
    },
    {
      number: '02',
      title: 'Full-Stack Web Development',
      description:
        'Building responsive, accessible interfaces with React and Next.js paired with maintainable backend APIs and data models.',
    },
    {
      number: '03',
      title: 'Backend Engineering',
      description:
        'Developing REST APIs, authentication flows, background queues, and relational or vector-backed database schemas in Node.js and Python.',
    },
    {
      number: '04',
      title: 'AI Application Development',
      description:
        'Creating desktop and web AI applications supporting multi-provider model routing, tool calling, and local inference with Ollama.',
    },
    {
      number: '05',
      title: 'Enterprise AI Systems',
      description:
        'Architecting evidence-backed retrieval, multi-agent orchestration, asynchronous job processing with Redis and BullMQ, and system integrations.',
    },
    {
      number: '06',
      title: 'SaaS Product Development',
      description:
        'Translating product specifications into end-to-end software modules—covering data modeling, UI workflows, and iterative engineering.',
    },
  ],

  skills: [
    {
      category: 'AI Engineering',
      items: [
        'LLMs',
        'RAG',
        'Vector Search',
        'Semantic Search',
        'Embeddings',
        'Prompt Engineering',
        'AI Agents',
        'Multi-Agent Orchestration',
        'LLM Integrations',
        'Ollama',
      ],
    },
    {
      category: 'Frontend Development',
      items: [
        'React',
        'Next.js',
        'Tailwind CSS',
        'HTML',
        'CSS',
        'JavaScript',
        'TypeScript',
      ],
    },
    {
      category: 'Backend Engineering',
      items: [
        'Node.js',
        'Express.js',
        'Python',
        'REST APIs',
        'JWT Authentication',
        'Java',
        'Spring Boot',
        'gRPC',
      ],
    },
    {
      category: 'Databases',
      items: [
        'PostgreSQL',
        'MongoDB',
        'Prisma ORM',
        'pgvector',
        'Redis',
        'SQL',
      ],
    },
    {
      category: 'Infrastructure',
      items: [
        'Docker',
        'Redis',
        'BullMQ',
        'Git',
        'GitHub',
        'Linux',
      ],
    },
    {
      category: 'Interactive Development',
      items: [
        'Framer Motion',
        'GSAP',
        'Three.js',
        'React Three Fiber',
      ],
    },
  ],

  experienceCompany: {
    company: 'LeadXpo',
    totalPeriod: 'November 2024 – February 2026',
    location: 'Employment Experience',
    roles: [
      {
        id: 'leadxpo-ai',
        step: '02',
        role: 'AI Engineer',
        period: 'June 2025 – February 2026',
        scope: 'AI Engineering · Integrations · Intelligent Applications',
        summary:
          'Progressed into AI engineering at LeadXpo, focusing on AI integrations and intelligent application development across software workflows.',
        highlights: [
          'Designed and integrated AI-powered workflows and LLM capabilities into software applications.',
          'Built intelligent application components connecting structured backend data with language model pipelines.',
          'Focused on reliable AI engineering practices, integration stability, and maintainable system behavior.',
        ],
      },
      {
        id: 'leadxpo-fullstack',
        step: '01',
        role: 'Full Stack Web Development',
        period: 'November 2024 – May 2025',
        scope: 'Frontend & Backend · Way4Track Fleet Management Platform',
        summary:
          'Developed frontend and backend modules for the Way4Track vehicle and fleet management platform as part of LeadXpo engineering.',
        highlights: [
          'Contributed to full-stack web application development across Way4Track application workflows.',
          'Implemented vehicle health, fuel, tire, and dashcam-related platform features.',
          'Worked on AIS-140-related functionality supporting compliant fleet telemetry workflows.',
        ],
      },
    ],
  },

  education: [
    {
      degree: 'B.Tech in Software Product Engineering',
      institution: 'Kalasalingam Academy of Research and Education',
      period: '2024 – 2028',
      status: 'Currently in third year',
    },
  ],

  projects: [
    {
      id: 'flow',
      slug: 'flow',
      isFlagship: true,
      hasCaseStudy: true,
      title: 'FLOW',
      subtitle: 'The AI Operating System for Modern Companies',
      categories: ['ai', 'fullstack'],
      categoryLabels: 'Flagship · Enterprise AI OS',
      shortDesc: 'Enterprise AI operating system with evidence-backed RAG, privacy gatekeeping & multi-agent orchestration',
      description:
        'Enterprise AI operating system transforming fragmented company knowledge across Gmail, Slack, Calendar, and webhooks into an evidence-backed intelligence layer with privacy gatekeeping, pgvector HNSW search, 2-hop knowledge graph traversal, and multi-agent synthesis.',
      stack: 'Node.js 22 · Express 5 · React 19 · PostgreSQL · pgvector · Redis · BullMQ',
      year: '2026',
      status: 'Active Development',
      link: 'https://github.com/NKishoreVarma/FLOW-OS',
      image: '/assets/work-flow.svg',
      bgColor: '#0B1220',
      caseStudy: {
        overview:
          'FLOW OS is a multi-tenant enterprise AI operating system designed to unify fragmented operational knowledge from tools like Gmail, Google Calendar, Slack, and webhooks into a single queryable, privacy-aware memory and reasoning layer.',
        problem:
          'Company context is scattered across email threads, chat channels, calendars, and docs. Naive RAG chatbots ingest sensitive PII indiscriminately, treat casual chatter equally with authoritative decisions, and hallucinate when sources contradict each other over time.',
        approach:
          'Built a 9-stage cognitive intelligence pipeline backed by PostgreSQL + pgvector, Redis + BullMQ workers, an Obsidian-compatible local Markdown vault, a 2-hop entity Knowledge Graph, and a Router → Reranker → Critic → Synthesis multi-agent loop.',
        architectureSummary:
          'Incoming webhook and integration events pass through an LLM + heuristic Privacy Gatekeeper before scoring importance, authority, and urgency. Qualified operational chunks are embedded (768-dim) into pgvector and synced to the Knowledge Graph, then queried via Reciprocal Rank Fusion and contradiction-checked by the Critic agent prior to synthesis.',
        technologies: [
          'Node.js 22',
          'Express 5',
          'React 19',
          'Vite 6',
          'PostgreSQL',
          'Prisma 7',
          'pgvector (HNSW)',
          'Redis',
          'BullMQ',
          'WebSocket (ws)',
          'Gemini 2.5 Flash',
          'text-embedding-004',
          'Composio SDK',
          'JWT + bcrypt',
        ],
        decisions: [
          {
            title: 'Cognitive Privacy Gate Before Persistence',
            detail:
              'Classifies every inbound item into OPERATIONAL, SOCIAL, or PRIVATE using Gemini 2.5 Flash with deterministic heuristic fallback—hard-dropping private PII before it ever touches vector storage.',
          },
          {
            title: 'Dual Storage + Reciprocal Rank Fusion (RRF)',
            detail:
              'Combines pgvector HNSW cosine search with an Obsidian-compatible local .md vault and merges ranked candidates via RRF alongside 2-hop Knowledge Graph entity traversal.',
          },
          {
            title: 'Source Authority Weighting & Critic Agent',
            detail:
              'Weights verified sources higher (GitHub/Vault 1.5× vs. Slack/Gmail 0.8×) and runs a Critic pass across timeline, system-health, and migration clusters to deprecate contradictory stale chunks before synthesis.',
          },
        ],
        tradeoffs: [
          {
            title: 'Multi-Stage Reasoning vs. Raw Latency',
            detail:
              'Running Privacy Gate, RRF Reranker, Critic contradiction checks, and Synthesis adds multi-step orchestration overhead compared to single-prompt RAG, mitigated via BullMQ async ingestion and WebSocket progress events.',
          },
          {
            title: 'Connector Rollout Scope',
            detail:
              'Gmail OAuth2 polling, Google Calendar sync, and Slack Composio webhooks are implemented, while deeper GitHub, Jira, Notion, and Discord connectors remain staged on the integration roadmap.',
          },
        ],
        pipelineStages: [
          {
            id: 'sources',
            label: 'Data Sources',
            detail: 'Gmail OAuth2 polling, Google Calendar event sync, Slack webhooks via Composio, and manual/API triggers.',
          },
          {
            id: 'ingestion',
            label: 'Ingestion',
            detail: 'Workspace-isolated webhooks and BullMQ + Redis background workers normalize payloads and broadcast INGESTION_START events.',
          },
          {
            id: 'privacy',
            label: 'Privacy',
            detail: 'Privacy Gatekeeper classifies OPERATIONAL / SOCIAL / PRIVATE; private PII triggers PRIVACY_SHIELD_TRIGGERED and is hard-purged without persistence.',
          },
          {
            id: 'retrieval',
            label: 'Retrieval',
            detail: 'Composite importance/authority/urgency scoring feeds pgvector HNSW (768-dim), local Markdown vault, and 2-hop Knowledge Graph merged with RRF.',
          },
          {
            id: 'orchestration',
            label: 'Agent Orchestration',
            detail: 'Router Agent classifies domain intent and Critic Agent resolves temporal contradictions using authority coefficients (1.5× vs 0.8×).',
          },
          {
            id: 'synthesis',
            label: 'Synthesis',
            detail: 'Synthesis Agent formats an executive brief via Gemini 2.5 Flash using only non-deprecated, high-signal context nodes.',
          },
          {
            id: 'response',
            label: 'Evidence-backed Response',
            detail: 'Delivers grounded answers via REST API and WebSocket (EXECUTIVE_SYNTHESIS_READY) alongside a proactive 24h Daily Workfeed.',
          },
        ],
        screenshots: [
          {
            src: '/assets/flow-architecture.png',
            caption: 'FLOW OS platform architecture from external workspace integrations through Knowledge Graph and Multi-Agent Brain.',
          },
          {
            src: '/assets/flow-brain-pipeline.png',
            caption: 'FLOW Brain 9-stage cognitive pipeline: Ingestion, Privacy Gate, Importance Scorer, Memory, Router, Reranker, Critic, Synthesis, and Answer.',
          },
        ],
      },
    },
    {
      id: 'mikey',
      slug: 'mikey',
      isFlagship: false,
      hasCaseStudy: true,
      title: 'MIKEY',
      subtitle: 'Local-First & Cloud-Hybrid macOS Companion Assistant',
      categories: ['ai', 'desktop'],
      categoryLabels: 'Desktop AI · macOS Native',
      shortDesc: 'macOS menu bar & cursor-following AI assistant with multi-provider routing and local Ollama support',
      description:
        'Native macOS companion app (Swift 5.9+, SwiftUI, AppKit) living in the status bar and beside your cursor—capturing voice via global Ctrl + Option push-to-talk, grabbing active display context via ScreenCaptureKit, routing across local Ollama or Anthropic Claude, and pointing at UI elements with multi-screen bezier animations.',
      stack: 'Swift 5.9+ · SwiftUI · AppKit · ScreenCaptureKit · Ollama · Cloudflare Worker',
      year: '2025',
      status: 'Active Release Architecture (macOS 14.2+)',
      link: 'https://github.com/NKishoreVarma/mikey---a-clicky-assistant',
      image: '/assets/work-mikey.svg',
      bgColor: '#111827',
      caseStudy: {
        overview:
          'Mikey is a native macOS menu-bar (LSUIElement) and cursor-companion assistant built to answer contextual screen and voice queries without leaving your active workspace or switching to a browser window.',
        problem:
          'Desktop AI tools typically force users into heavy standalone chat windows, lock into a single cloud vendor, or embed sensitive API secrets inside client binaries—while macOS permission rebuilds frequently break TCC checks.',
        approach:
          'Engineered protocol-driven provider abstractions (`MikeyLLMProvider`, `MikeyTTSProvider`, `BuddyTranscriptionProvider`) controlled by `CompanionManager`, paired with a transparent `NSPanel` overlay and a centralized `MikeyPermissionService`.',
        architectureSummary:
          'A passive listen-only `CGEvent` tap detects `Ctrl + Option` push-to-talk without stealing focus. `AVAudioEngine` records speech while `ScreenCaptureKit` captures the active screen. Requests route either completely offline (Ollama + Apple Speech + `AVSpeechSynthesizer`) or through a Cloudflare Worker proxy (Anthropic Claude + AssemblyAI + ElevenLabs) and render streaming Markdown and `[POINT:x,y:label:screenN]` bezier pointers on an `NSPanel` overlay.',
        technologies: [
          'Swift 5.9+',
          'SwiftUI',
          'AppKit (NSPanel)',
          'ScreenCaptureKit',
          'AVAudioEngine',
          'CGEvent Tap',
          'Ollama (llava / llama3.2-vision)',
          'Anthropic Claude',
          'Apple Speech / AssemblyAI / Whisper',
          'ElevenLabs / AVSpeechSynthesizer',
          'Cloudflare Workers',
        ],
        decisions: [
          {
            title: 'Local-First Zero-Key Default + Cloudflare Worker Proxy',
            detail:
              'Runs 100% locally via Ollama, Apple Speech, and macOS TTS out of the box; when cloud providers are selected, all keys stay server-side inside a bearer-authenticated Cloudflare Worker proxy rather than the macOS binary.',
          },
          {
            title: 'Listen-Only CGEvent Tap & LSUIElement Lifecycle',
            detail:
              'Avoids Dock clutter and preserves active app focus during push-to-talk while rendering a lightweight transparent overlay panel.',
          },
          {
            title: 'TCC Permission Cache Service (`MikeyPermissionService`)',
            detail:
              'Centralizes Microphone, Accessibility, Screen Recording, and ScreenCaptureKit checks with persistent state caching to handle macOS rebuild false-negatives.',
          },
        ],
        tradeoffs: [
          {
            title: 'macOS Sonoma 14.2+ Requirement',
            detail:
              'Relying on modern ScreenCaptureKit and multi-display coordinate APIs delivers crisp multi-monitor bezier pointing at the cost of requiring macOS 14.2 or newer.',
          },
          {
            title: 'Local Vision Model Latency vs. Cloud Quality',
            detail:
              'Local Ollama vision models keep data completely private and free, whereas cloud mode via Anthropic Claude + ElevenLabs yields richer reasoning and natural voice synthesis with network/API latency.',
          },
        ],
        mikeyExperience: {
          hotkey: 'Ctrl + Option (Push-to-Talk)',
          lifecycle: 'LSUIElement Menu Bar + Transparent NSPanel Overlay',
          pointerSyntax: '[POINT:x,y:label:screenN] Multi-Display Bezier Arc',
          modes: [
            {
              mode: 'Local-First (Offline · Zero API Keys)',
              llm: 'Ollama (llava / llama3.2-vision)',
              stt: 'Apple Speech (On-Device)',
              tts: 'macOS AVSpeechSynthesizer',
            },
            {
              mode: 'Cloud-Hybrid (via Cloudflare Worker Proxy)',
              llm: 'Anthropic Claude (Sonnet / Opus)',
              stt: 'AssemblyAI WebSocket / OpenAI Whisper',
              tts: 'ElevenLabs Voice Synthesis',
            },
          ],
        },
        screenshots: [],
      },
    },
    {
      id: 'drop-chain',
      slug: 'drop-chain',
      isFlagship: false,
      hasCaseStudy: true,
      title: 'DROP CHAIN',
      subtitle: 'Deterministic Transaction-Effect Verification Firewall',
      categories: ['security', 'fullstack'],
      categoryLabels: 'Web3 Security · ERC-4337 / 7579',
      shortDesc: 'Smart account security firewall with pre-flight EVM simulation and onchain ERC-7579 effect enforcement',
      description:
        'Defense-in-depth smart account security architecture ("The Wallet an AI Can\'t Be Talked Into Emptying") combining EIP-712 human mandates, deterministic intent compilation, EVM fork simulation, multiset effect diffing, and onchain ERC-4337 v0.7 + ERC-7579 DropValidator and DropEffectGuard enforcement.',
      stack: 'Solidity · Hardhat · Viem · ERC-4337 v0.7 · ERC-7579 · TypeScript · React 18',
      year: '2025',
      status: 'Deployed on Base Sepolia · 150/150 Tests Passing',
      link: 'https://github.com/NKishoreVarma/Drop-Chain',
      image: '/assets/work-dropchain.svg',
      bgColor: '#17102E',
      caseStudy: {
        overview:
          'DROP CHAIN is a deterministic transaction-effect verification firewall engineered to give autonomous AI agents bounded financial authority without exposing raw private keys or blind transaction signing.',
        problem:
          'LLMs are vulnerable to prompt injection, poisoned tool outputs, and adversarial token contracts that disguise unlimited ERC-20 approvals behind seemingly benign `transfer` calldata. Static calldata checks alone cannot catch state-level side effects inside malicious token implementations.',
        approach:
          'Decoupled AI intent generation from execution across a 6-stage perimeter: EIP-712 human mandates, constrained JSON intent schemas, deterministic calldata compilation (`ExpectedEffectManifest`), Anvil/Viem EVM fork simulation (`ActualEffectManifest`), multiset comparison, and onchain ERC-7579 pre/post execution guards.',
        architectureSummary:
          'Agents only emit structured intent JSON. Offchain TypeScript SDK packages compile canonical calldata, fork-simulate the transaction to extract true balance/approval deltas, and block discrepancies before broadcast. Onchain, `DropValidator.sol` validates UserOps during `validateUserOp`, `DropEffectGuard.sol` snapshots allowances in `preCheck()` and reverts atomically in `postCheck()` on unexpected changes, and `DropAuditRegistry.sol` anchors a 6-hash cryptographic receipt.',
        technologies: [
          'Solidity',
          'ERC-4337 v0.7 (PackedUserOp)',
          'ERC-7579 Modular Smart Account',
          'EIP-712 Mandates',
          'Hardhat',
          'Viem & Anvil',
          'TypeScript Monorepo (pnpm)',
          'Zod',
          'React 18 + Tailwind CSS',
        ],
        decisions: [
          {
            title: 'Dual Security Boundary (Offchain Simulation + Onchain Guard)',
            detail:
              'Pairs offchain pre-flight simulation (`@drop/simulator` + `@drop/comparator`) with an onchain ERC-7579 `DropEffectGuard` hook (`preCheck`/`postCheck`) so adversarial contracts cannot exploit state drift between simulation and execution.',
          },
          {
            title: 'Structured Intents Only — Zero Raw Calldata from AI',
            detail:
              'Agents never touch signing keys or craft arbitrary calldata; `@drop/canonical-builder` compiles validated intent JSON deterministically and computes an `ExpectedEffectManifest`.',
          },
          {
            title: '6-Hash Cryptographic Proof Chain & Bonded Escrow',
            detail:
              'Records `keccak256(mandateHash || intentHash || canonicalTxHash || simulationHash || effectDiffHash || userOpHash)` in `DropAuditRegistry.sol`, plus bonded agent-to-agent escrow with slashing in `DropEscrow.sol`.',
          },
        ],
        tradeoffs: [
          {
            title: 'Simulation & Guard Gas Overhead vs. Security Guarantees',
            detail:
              'Running EVM fork simulation pre-flight and snapshotting token allowances onchain in `preCheck`/`postCheck` introduces extra latency and gas cost in exchange for deterministic revert guarantees against stealth approvals.',
          },
          {
            title: 'Testnet Verification Boundary',
            detail:
              'Contracts are verified and deployed on Base Sepolia (Chain ID 84532) with 150 passing tests (84 contract + 66 SDK tests) and a simulated "DRAIN ME" adversarial arena rather than mainnet custody.',
          },
        ],
        validationStages: [
          {
            step: '01',
            title: 'Human Mandate Layer',
            actor: 'DropMandate.sol · EIP-712',
            detail: 'Human signs cryptographic spend caps, whitelisted recipients, approved tokens, and expiration windows.',
          },
          {
            step: '02',
            title: 'AI Reasoning Layer',
            actor: 'Untrusted Agent Intent JSON',
            detail: 'Agent proposes constrained structured intent JSON; zero access to private keys or raw calldata.',
          },
          {
            step: '03',
            title: 'Canonical Compilation',
            actor: '@drop/intent-schema · @drop/canonical-builder',
            detail: 'Validates EIP-55 checksums and decimals, builds deterministic calldata, and emits ExpectedEffectManifest.',
          },
          {
            step: '04',
            title: 'Pre-Flight EVM Simulation',
            actor: '@drop/simulator · @drop/decoder',
            detail: 'Executes transaction on isolated Anvil/Viem state fork and extracts ActualEffectManifest from logs and diffs.',
          },
          {
            step: '05',
            title: 'Multiset Comparator Firewall',
            actor: '@drop/comparator',
            detail: 'Diffs Expected vs. Actual manifests; any unexpected ERC-20 approval or balance drain triggers an immediate BLOCK.',
          },
          {
            step: '06',
            title: 'Onchain ERC-4337/7579 Enforcement',
            actor: 'DropValidator · DropEffectGuard · DropAuditRegistry',
            detail: 'Validates session mandates, snapshots allowances in preCheck(), atomically reverts breaches in postCheck(), and writes a 6-hash audit receipt.',
          },
        ],
        verifiedFacts: [
          '150/150 tests passing across contracts (84 tests) and 7 TypeScript SDK packages (66 tests).',
          'Deployed & verified on Base Sepolia (Chain ID: 84532), including DropMandate, DropValidator, DropEffectGuard, DropAuditRegistry, DropEscrow, and ModularSmartAccount.',
        ],
        screenshots: [],
      },
    },
    {
      id: 'asc-007',
      slug: 'asc-007',
      isFlagship: false,
      hasCaseStudy: true,
      title: 'ASC-007',
      subtitle: 'Activation-Gated Sparse Neural Inference on CPU',
      categories: ['ai', 'research'],
      categoryLabels: 'AI Research · CPU Inference',
      shortDesc: 'Experimental CPU activation-gated sparse neural network inference with PI-controlled sparsity and verified benchmarks',
      description:
        'Experimental research in `asc2.py` investigating dynamic activation-gated sparse inference on CPU (3-layer ReLU MLP 784 → 1024 → 1024 → 10 on MNIST), using a log-L1 PI sparsity controller during training and runtime active-neuron slicing compared against dense execution and 90% static CSR weight pruning.',
      stack: 'Python · NumPy · SciPy Sparse · Single-Thread CPU Benchmarking',
      year: '2025',
      status: 'Verified Experimental Research (MNIST · Apple M3)',
      link: 'https://github.com/NKishoreVarma/ASC-007',
      image: '/assets/work-asc007.svg',
      bgColor: '#06221B',
      caseStudy: {
        overview:
          'ASC-007 (Adaptive Sparsity Control v2) explores whether dynamic activation sparsity can yield real single-thread CPU wall-clock speedups over dense matrix multiplication without sacrificing classification accuracy—where conventional static CSR pruning often regresses in latency.',
        problem:
          'Static unstructured weight pruning (such as 90% magnitude pruning stored in CSR format) reduces FLOPs on paper, yet on single-thread CPU it frequently runs slower than dense BLAS GEMM due to irregular memory access and sparse indirection overhead—while degrading accuracy.',
        approach:
          'Trained a 3-layer MLP (`784 → 1024 → 1024 → 10`) using a PI controller (`Ctl("pi", target=0.10)`) with slew-rate limits on log-L1 activation regularization to drive average hidden-layer activity down safely, followed by accuracy-constrained latency tuning (`tune()`) and contiguous slice indexing (`np.flatnonzero(h > t)`) at inference time.',
        architectureSummary:
          'Instead of sparse CSR weight matrices, ASC-007 keeps dense row-major NumPy weight matrices and dynamically slices only active rows/neurons (`h1[s] @ W2[s]`) at runtime whenever `h > threshold`. Benchmarking measures 600 single-sample invocations (`p50`, `p95`, `p99`) across 3 seeds (`0, 1, 2`) on single-threaded Apple M3 CPU (`THREADS=1`).',
        technologies: [
          'Python',
          'NumPy (BLAS Single-Thread)',
          'SciPy Sparse (CSR Baseline)',
          'PI Sparsity Controller',
          'MNIST Dataset (10k Test)',
        ],
        decisions: [
          {
            title: 'Dense Sub-Matrix Slicing Over CSR Weight Storage',
            detail:
              'Selecting active rows (`W2[s]`) preserves contiguous row reads and vectorized BLAS calls per active neuron, avoiding the 0.46×–0.49× slowdown observed with `scipy.sparse.csr_matrix` at 90% pruning.',
          },
          {
            title: 'PI Controller with Slew-Rate Limiting',
            detail:
              'Adjusts L1 activation penalty smoothly within `[0.8×, 1.25×]` per epoch after a 4-epoch warmup so sparsity reaches ~5.38% mean active units without collapsing network gradients.',
          },
          {
            title: 'Gating Hidden Layers (2 & 3) vs. Input Layer',
            detail:
              'Separated `asc_layers23_t0.02` (dense first layer, sparse hidden layers 2 & 3) from `asc_all_inputs_t0.02` (also gating sparse MNIST pixels) to isolate indexing overhead.',
          },
        ],
        tradeoffs: [
          {
            title: 'Input Layer Indexing Overhead',
            detail:
              'Verified benchmarks show gating input pixels (`asc_all_inputs_t0.02`) drops speedup from 1.43× down to 1.00× in `results_m3_1thread.csv` (1.53× → 1.09× in `mnist_results.csv`) because input `flatnonzero` indexing negates compute saved on the 784-dim layer.',
          },
          {
            title: 'Scope Limited to Single-Sample CPU MLP Evaluation',
            detail:
              'All verified numbers come from single-sample (`batch=1`), single-thread (`THREADS=1`) MNIST MLP benchmarks on Apple M3; batched GPU/transformer behavior is not claimed.',
          },
        ],
        benchmarks: {
          datasetNote: 'Verified 3-seed mean (seeds 0, 1, 2) · MNIST 784→1024→1024→10 · Apple M3 CPU (`THREADS=1`) · `results_m3_1thread.csv`',
          secondaryNote: 'Run `20261125_214806/mnist_results.csv` recorded 1.53× p50 speedup (`0.0705 ms` vs `0.1075 ms` dense) at identical `96.10%` accuracy and `5.38%` active neurons.',
          rows: [
            {
              method: 'Dense Baseline',
              key: 'dense',
              active: '100.00%',
              accuracy: '96.68%',
              p50: '0.1012 ms',
              p95: '0.1071 ms',
              speedup: '1.00×',
              highlight: false,
            },
            {
              method: 'Static 90% Pruned (CSR)',
              key: 'prune90_csr',
              active: '10.00% weights',
              accuracy: '92.19%',
              p50: '0.2187 ms',
              p95: '0.2215 ms',
              speedup: '0.46× (slower)',
              highlight: false,
            },
            {
              method: 'ASC-007 (Layers 2 & 3, t=0.02)',
              key: 'asc_layers23_t0.02',
              active: '5.38%',
              accuracy: '96.10%',
              p50: '0.0710 ms',
              p95: '0.1011 ms',
              speedup: '1.43×',
              highlight: true,
            },
            {
              method: 'ASC-007 (All Inputs, t=0.02)',
              key: 'asc_all_inputs_t0.02',
              active: '5.38%',
              accuracy: '96.10%',
              p50: '0.1012 ms',
              p95: '0.1284 ms',
              speedup: '1.00×',
              highlight: false,
            },
            {
              method: 'ASC-007 (Tuned Threshold)',
              key: 'asc',
              active: '5.38%',
              accuracy: '96.03%',
              p50: '0.0929 ms',
              p95: '0.1181 ms',
              speedup: '1.09×',
              highlight: false,
            },
          ],
        },
        screenshots: [],
      },
    },
    {
      id: 'openmark',
      slug: 'openmark',
      isFlagship: false,
      hasCaseStudy: false,
      title: 'OPENMARK',
      subtitle: 'Open-Source Desktop AI Assistant & Modular Agent Runtime',
      categories: ['ai', 'desktop'],
      categoryLabels: 'AI Runtime · Open Source',
      shortDesc: 'Open-source desktop AI assistant and modular agent runtime',
      description:
        'Open-source desktop AI assistant paired with a modular agent runtime architecture for extensible tool execution, model orchestration, and local workflows.',
      stack: 'Agent Runtime · Modular Tools',
      year: '2026',
      status: 'Open Source Repository',
      link: 'https://github.com/NKishoreVarma/openmark',
      image: '/assets/work-openmark.svg',
      bgColor: '#250D14',
    },
  ],

  workFilters: [
    { id: 'all', label: 'All' },
    { id: 'ai', label: 'AI & Agents' },
    { id: 'fullstack', label: 'Systems & Security' },
    { id: 'desktop', label: 'Desktop' },
  ],
};
