# Zentra (APP)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Stellar](https://img.shields.io/badge/Stellar-Built%20on%20SDF-black)](https://stellar.org)

**Innovation Without Limits.**

Zentra is a decentralized learn-to-earn platform built on the Stellar blockchain, designed to make quality education, financial literacy, and digital skills accessible to everyone. It empowers learners to gain practical knowledge, earn blockchain-based rewards, and build verifiable credentials that demonstrate their achievements.

By combining education, blockchain technology, and financial incentives, Zentra creates opportunities for individuals to learn, grow, and participate in the global digital economy.

## Vision

A world where anyone, anywhere, can access quality education, develop valuable digital skills, earn while learning, and prove their abilities through verifiable blockchain credentials — regardless of their financial background or geographical location.

## Mission

To remove barriers to education and economic opportunity by creating an accessible, transparent, and rewarding learning ecosystem powered by Stellar.

## Core Features

- **Learn & Earn:** Complete educational courses, learning modules, and assessments to earn Stellar-based digital rewards.
- **Verifiable Credentials:** Record learning achievements and certifications using Stellar blockchain infrastructure, providing portable and verifiable proof of skills.
- **Mobile-First Experience:** A responsive Progressive Web App (PWA) optimized for mobile devices and low-bandwidth environments.
- **Financial Literacy:** Provide accessible educational resources that help individuals understand money management, savings, digital finance, and financial inclusion.
- **Digital Skills Development:** Equip learners with practical knowledge and skills relevant to the modern digital economy.
- **Privacy-Preserving Credentials:** Designed for future Zero-Knowledge (ZK) proof integration, enabling selective verification of achievements.
- **Talent Discovery:** A B2B talent marketplace where employers can discover individuals with verified skills and credentials (planned paid feature).
- **Blockchain-Powered Rewards:** Leverage Stellar's fast, low-cost infrastructure to facilitate transparent reward distribution.

## Packages

| Package | Description | Technology |
|---|---|---|
| `zentra` | Mobile-first learning platform frontend | React, Next.js, TypeScript, Tailwind CSS |
| `zentra-api` | Backend API for authentication, users, courses, and rewards | Node.js, Express, PostgreSQL |
| `zentra-contracts` | Soroban smart contracts for credential issuance and blockchain interactions | Rust, Soroban |

## Architecture

Zentra uses a modular architecture that connects the frontend learning experience with backend services and Stellar blockchain infrastructure.

```text
┌─────────────────────────────────────────────────────────────┐
│                      ZENTRA APPLICATION                      │
│                  React • Next.js • TypeScript                │
│                                                             │
│       Learning • Courses • Assessments • User Dashboard      │
└────────────────────────────┬────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────┐
│                       ZENTRA API                             │
│                  Node.js • Express • PostgreSQL              │
│                                                             │
│       Authentication • Learning Progress • Rewards           │
└────────────────────────────┬────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────┐
│                  STELLAR BLOCKCHAIN LAYER                    │
│                                                             │
│          Horizon API • Soroban Smart Contracts               │
│                                                             │
│       Credentials • Digital Assets • Reward Distribution     │
└─────────────────────────────────────────────────────────────┘
```

For detailed technical information, see [ARCHITECTURE.md](./docs/ARCHITECTURE.md).

## Technology Stack

**Frontend**
- React
- Next.js
- TypeScript
- Tailwind CSS
- Progressive Web App (PWA)

**Backend**
- Node.js
- Express.js
- PostgreSQL

**Blockchain**
- Stellar Network
- Soroban Smart Contracts
- Rust
- Stellar Horizon API

**Development Tools**
- pnpm
- Docker
- Git and GitHub

## Getting Started

### Prerequisites

Before getting started, ensure you have the following installed:

- Node.js 20+
- pnpm 10+
- Rust (for smart contract development)
- Docker (optional, for local database setup)

### Installation

Clone the repository:

```bash
git clone https://github.com/uyoxy/zentra-api.git
cd zentra-api
```

Install dependencies:

```bash
pnpm install
```

Set up environment variables:

```bash
cp .env.example .env
```

Configure the required environment variables before starting the application.

Start the development environment:

```bash
pnpm dev
```

### Development Workflow

Run the development environment:

```bash
pnpm dev
```

Build the project:

```bash
pnpm build
```

Run tests:

```bash
pnpm test
```

Run lint checks:

```bash
pnpm lint
```

*Note: Available scripts may vary depending on the individual package.*

## Project Roadmap

- [x] Project concept and vision
- [x] Stellar blockchain integration direction
- [ ] User registration and authentication
- [ ] Learner dashboard
- [ ] Educational course and module management
- [ ] Learning progress tracking
- [ ] Assessments and completion verification
- [ ] Stellar-based reward distribution
- [ ] Soroban smart contract deployment
- [ ] Verifiable learning credentials
- [ ] Employer talent discovery platform
- [ ] Privacy-preserving credential verification

## Documentation

- [Architecture Documentation](./docs/ARCHITECTURE.md)
- [API Documentation](./docs/API.md)
- [Contributing Guide](./docs/CONTRIBUTING.md)
- [Code of Conduct](./docs/CODE_OF_CONDUCT.md)
- [Security Policy](./docs/SECURITY.md)

## Contributing

We welcome developers, designers, educators, blockchain enthusiasts, and contributors who share our vision of making education and economic opportunities more accessible.

If you would like to contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Run the relevant tests.
5. Submit a pull request with a clear description of your contribution.

Please review our [Contributing Guide](./docs/CONTRIBUTING.md) before submitting contributions.

## Security

Security is important to the Zentra ecosystem.

If you discover a vulnerability, please report it responsibly. See our [Security Policy](./docs/SECURITY.md) for guidance.

## License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file for details.

## Acknowledgments

- [Stellar Development Foundation](https://stellar.org) for providing the blockchain infrastructure that makes accessible financial applications possible.
- The open-source community for its tools, resources, and contributions.
- Educators, developers, and learners working towards a more inclusive digital economy.

## Contact & Community

**Project:** Zentra

**Tagline:** Innovation Without Limits.

**GitHub:** [@uyoxy](https://github.com/uyoxy)

---

<p align="center">
  **ZENTRA**
  
  *Innovation Without Limits.*
  
  Building opportunities through education, technology, and blockchain.
</p>
