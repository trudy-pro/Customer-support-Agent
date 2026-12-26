# Customer Support AI Agent

An intelligent customer support agent that combines Retrieval-Augmented Generation (RAG), document embeddings and real-time web search to provide relevant, context-aware answers to customer enquiries.

The agent can classify user queries and determine whether to retrieve information from existing support documentation or search the web for up-to-date information.

## Project Overview

Traditional customer support systems often rely on static documentation, predefined responses and manual information retrieval.

This project explores how AI agents can improve customer support by dynamically selecting appropriate information sources, retrieving relevant context and generating grounded responses.

## Key Features

- **Document embeddings:** Create and store vector representations of customer support documentation.
- **Retrieval-Augmented Generation (RAG):** Retrieve relevant information from an existing knowledge base.
- **Semantic search:** Find relevant documentation based on the meaning of a customer's question rather than exact keyword matches.
- **Query classification:** Determine the appropriate retrieval strategy based on the user's enquiry.
- **Real-time web search:** Retrieve current information using OpenAI's web search tool.
- **Tool calling:** Enable the agent to interact with external information retrieval tools.
- **Structured outputs:** Generate structured, machine-readable responses.
- **Context-aware response generation:** Generate answers using retrieved information.

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript / TypeScript | Application development |
| Vercel AI SDK | AI application development and orchestration |
| OpenAI API | Language model integration |
| OpenAI Web Search | Real-time information retrieval |
| Vector Embeddings | Semantic document representation |
| RAG | Knowledge retrieval and grounded generation |
| Tool Calling | Dynamic execution of retrieval tools |

## Setup & Security

1. `npm install`
2. Copy `.env.example` to `.env` and fill in your keys. `.env` is git-ignored, so **never commit it**.
3. Enable the secret-blocking pre-commit hook (once per clone): `git config core.hooksPath .githooks`
4. `npm start` (loads `.env` automatically via `node --env-file-if-exists`).

Notes:
- `SUPABASE_SERVICE_ROLE_KEY` bypasses Row Level Security. Keep it on the server only and never use it in `public/` client code.
- The server only serves files in `public/`, so `.env` and the server code can't be downloaded from the site.
- If a key ever gets pushed, **rotate it immediately** in the OpenAI / Supabase dashboard. Deleting the commit isn't enough.
- On GitHub, turn on **Settings → Code security → Secret scanning & Push protection**.

## How It Works

1. The user submits a customer support question.
2. The AI agent analyses and classifies the query.
3. The agent determines the appropriate information source.
4. Relevant information is retrieved from support documentation or the web.
5. Retrieved context is provided to the language model.
6. The agent generates a context-aware response.

## Core AI Engineering Concepts

This project explores the following concepts:

- Retrieval-Augmented Generation
- Document embeddings
- Vector similarity search
- Semantic information retrieval
- Context engineering
- Agentic workflows
- Tool calling
- Structured output generation
- Query classification and routing
- Large language model integration

## Example Use Cases

- Product documentation assistance
- Technical troubleshooting
- Customer onboarding
- Frequently asked questions
- Internal knowledge management
- Customer self-service portals
- Retrieval of current product information

## Learning Objectives

The objective of this project is to understand how to build AI applications that go beyond simple chatbot interactions.

Rather than relying exclusively on a language model's existing knowledge, the agent retrieves external information and dynamically selects appropriate tools to answer user questions.

The project also explores how traditional information retrieval techniques can be combined with generative AI to support more useful customer support experiences.

## Future Improvements

- Source citations and response traceability
- Retrieval quality evaluation
- Hybrid keyword and semantic search
- Conversation memory
- Human-in-the-loop escalation
- Input and output guardrails
- Protection against prompt injection
- Automated testing
- Cost and latency monitoring
- Production deployment

## Acknowledgements

This project was developed as part of my hands-on learning in AI application engineering through Scrimba, with a focus on intelligent information retrieval, agentic systems and context-aware AI applications.
