export const profile = {
  name: 'Anish Kumar',
  email: 'patelanish7872@gmail.com',
  github: 'https://github.com/anishkumar-1212',
  linkedin: 'https://linkedin.com/in/anish-kumar-2822691ba',
  resume: '/Anish_Kumar_Resume.pdf',
  location: 'India',
}

export type Project = {
  number: string
  category: string
  status: string
  title: string
  description: string
  problem: string
  tags: string[]
  flow: string[]
  features: string[]
  learning: string
  next: string
  github?: string
}

export const projects: Project[] = [
  {
    number: '01', category: 'AI Agent / Email', status: 'Working prototype', title: 'Smart Email Automation Agent',
    description: 'A production-focused n8n workflow that turns a crowded inbox into structured, reviewable decisions.',
    problem: 'Email triage is repetitive, context-heavy, and easy to lose track of when every message looks urgent.',
    tags: ['n8n', 'Gmail API', 'Airtable', 'OpenRouter', 'Gemini', 'Structured output'],
    flow: ['Gmail trigger', 'AI classifier', 'Priority + summary', 'JSON parser', 'Airtable record', 'Draft reply'],
    features: ['Classifies internship, personal, promotional, payment, misleading and update emails', 'Assigns high, medium or low priority with structured JSON', 'Checks message identifiers to prevent duplicate processing', 'Creates context-aware Gmail drafts with human approval before sending'],
    learning: 'Designing reliable structured outputs and safe human-in-the-loop actions inside an automation workflow.',
    next: 'Add evaluation fixtures for classification quality and improve thread-level context handling.',
    github: 'https://github.com/anishkumar-1212/Smart-Email-Automation',
  },
  {
    number: '02', category: 'RAG / Knowledge', status: 'Working prototype', title: 'Personal RAG Agent',
    description: 'A grounded personal knowledge assistant that answers from a Pinecone-backed collection instead of guessing.',
    problem: 'General-purpose models do not know personal project context, and unsupported answers make a portfolio assistant unreliable.',
    tags: ['n8n', 'RAG', 'Pinecone', 'Gemini embeddings', 'OpenRouter', 'Memory'],
    flow: ['Documents', 'Text splitter', 'Gemini embeddings', 'Pinecone', 'Retrieval tool', 'Grounded answer'],
    features: ['Separate document-feeding and question-answering workflows', 'Chunks source material before creating vector embeddings', 'Uses semantic retrieval and conversation memory for context', 'Returns a clear limitation when personal information is unavailable'],
    learning: 'Chunking, embeddings, similarity search, context retrieval and grounded response generation are the backbone of useful RAG.',
    next: 'Experiment with metadata filters, hybrid retrieval and lightweight retrieval evaluation sets.',
    github: 'https://github.com/anishkumar-1212/personal-rag-agent',
  },
  {
    number: '03', category: 'AI Agent / Calendar', status: 'Improving', title: 'Google Calendar Agent',
    description: 'A natural-language calendar assistant designed to create, retrieve, update, delete and check events safely.',
    problem: 'Calendar tools need precise date handling and should ask only for information that is genuinely missing.',
    tags: ['n8n', 'Google Calendar API', 'Tool calling', 'Webhooks', 'Date parsing'],
    flow: ['User message', 'Intent detection', 'Information extraction', 'Calendar tool', 'API action', 'Confirmation'],
    features: ['Detects event title, date and start time from everyday requests', 'Uses Asia/Kolkata timezone and a one-hour default duration', 'Supports upcoming events, updates, deletion and availability checks', 'Confirms an action only after successful execution'],
    learning: 'Tool design is as much about careful missing-information handling as it is about calling the API.',
    next: 'Add recurring-event support and clearer conflict-resolution prompts.',
  },
  {
    number: '04', category: 'In development / Multi-agent', status: 'Currently designing', title: 'JARVIS — Personal Multi-Agent OS',
    description: 'An experimental multi-agent platform for routing requests to focused agents and returning one useful response.',
    problem: 'A single general agent becomes difficult to reason about as tools, memories and responsibilities grow.',
    tags: ['n8n', 'MCP', 'RAG', 'React', 'Node.js', 'PostgreSQL'],
    flow: ['Voice or chat', 'Supervisor', 'Intent router', 'Specialist agent', 'MCP / n8n tool', 'Shared memory'],
    features: ['Planned calendar, email, research, task and document agents', 'Exploring supervisor routing and shared context boundaries', 'Designed for external tools, OAuth integrations and execution history', 'Clearly scoped as an in-development learning project'],
    learning: 'Breaking a large assistant into observable, specialised responsibilities makes architecture and failure modes easier to study.',
    next: 'Prototype the supervisor, calendar specialist and shared-memory contract first.',
  },
]

export const skills: [string, string[]][] = [
  ['Agentic AI', ['Agent design', 'Tool-calling workflows', 'Agent routing', 'Prompt engineering', 'Structured outputs', 'Human approval', 'Agent memory', 'Workflow orchestration']],
  ['RAG Development', ['Document ingestion', 'Text chunking', 'Embeddings', 'Vector databases', 'Semantic search', 'Metadata filtering', 'Context retrieval', 'Grounded answers', 'Retrieval evaluation']],
  ['Automation', ['n8n', 'Webhooks', 'Gmail automation', 'Google Calendar', 'Airtable integration', 'Scheduled workflows', 'REST APIs', 'Error handling', 'Output parsers']],
  ['AI & Data Tools', ['Pinecone', 'Gemini', 'OpenRouter', 'LangChain nodes', 'MCP concepts', 'JSON', 'REST APIs']],
  ['Development', ['JavaScript', 'React', 'Vite', 'HTML', 'CSS', 'Node.js', 'Express.js', 'Git', 'GitHub', 'C++', 'SQL']],
]

export const exploration = ['Model Context Protocol servers', 'Advanced RAG pipelines', 'Hybrid search', 'Metadata filtering', 'Reranking', 'Agent memory', 'Multi-agent orchestration', 'Tool discovery', 'Long-running workflows', 'Agent evaluation', 'Secure OAuth integration', 'Production monitoring']

export const roadmap: [string, string, string, string[]][] = [
  ['01', 'Foundation', 'Completed', ['n8n workflow fundamentals', 'Gmail automation', 'Email classification', 'Airtable integration', 'Structured AI output', 'Personal RAG prototype']],
  ['02', 'Current focus', 'Now', ['MCP server exploration', 'Advanced RAG', 'Metadata strategies', 'Retrieval evaluation', 'Node.js and Express.js', 'Agent tool integration']],
  ['03', 'Next build', 'Upcoming', ['Multi-agent JARVIS system', 'Shared agent memory', 'Supervisor agent', 'Web dashboard', 'Voice interface', 'Execution history']],
  ['04', 'Production readiness', 'Later', ['Testing', 'Logging and monitoring', 'Rate limiting', 'Secure secret management', 'Docker and CI/CD', 'Evaluation datasets']],
]

export const gallery: [string, string, string][] = [
  ['Workflow map', 'Email automation', 'AI Agent'], ['Retrieval pipeline', 'Personal RAG', 'RAG'], ['Tool contract', 'Calendar agent', 'Calendar'], ['Supervisor sketch', 'JARVIS', 'In Development'], ['Parser schema', 'Structured output', 'Automation'], ['Memory boundary', 'Agent architecture', 'MCP'],
]
