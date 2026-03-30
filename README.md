# FlowSell 🏪

> **"Ordena y vende sin esfuerzo"**

Multi-agent commerce platform for LATAM entrepreneurs. AI agents handle customer service, catalog presentation, and checkout — with payments via Stellar USDC (x402).

Built for [Stellar Agents Hackathon](https://dorahacks.io/hackathon/stellar-agents-x402-stripe-mpp/detail) · Deadline April 13, 2026

## The Problem

Every entrepreneur in LATAM sells via WhatsApp, but managing customers, catalog, and payments manually takes hours. FlowSell automates everything with specialized agents that work in parallel.

## Agent Architecture

| Agent | Role |
|---|---|
| 🤖 **Informador** | Answers general questions, hours, shipping |
| 🛍 **Catálogo** | Shows personalized product recommendations |
| 💳 **Checkout** | Processes purchase + Stellar x402 USDC payment |
| 📣 **Publicidad** *(roadmap)* | Generates content for WhatsApp/Instagram/Facebook |

## Stack

- **Frontend**: Next.js 14 + Tailwind CSS
- **Agents**: OpenRouter (LLaMA 3.1)
- **Payments**: Stellar Testnet + x402 protocol
- **DB**: Neon Postgres

## Setup

```bash
cp .env.example .env
# Fill in DATABASE_URL and OPENROUTER_API_KEY

npm install
npm run dev
```

## Business Model

- **Free**: 1 agent, 50 chats/month, 5 products
- **Pro $9/month**: 3 agents, unlimited catalog, Stellar payments
- **Empresario $50/month**: All agents + WhatsApp/Instagram + reports
- **Commission**: 0.5% on every processed sale
