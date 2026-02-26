# Sense gt ERP Portal

Modern sales-to-ERP order flow dashboard built with Next.js, TypeScript, RabbitMQ, and Kafka.

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Message Queue**: RabbitMQ (for background jobs)
- **Event Streaming**: Apache Kafka (for event-driven architecture)
- **Database**: PostgreSQL (via Supabase)
- **ORM**: Prisma

## Getting Started

### Prerequisites

- Node.js 18+ 
- Docker & Docker Compose
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start RabbitMQ and Kafka services:
```bash
docker-compose up -d
```

This will start:
- RabbitMQ on `http://localhost:15672` (admin/admin123)
- Kafka on `localhost:9092`
- Kafka UI on `http://localhost:8080`

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
erp-portal/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── orders/       # Orders listing page
│   │   ├── new-order/    # Create new order
│   │   ├── expenses/     # Expenses tracking
│   │   ├── dashboard/   # Dashboard & stats
│   │   ├── settings/     # Settings & role switching
│   │   └── api/          # API routes (to be implemented)
│   └── components/       # React components
├── docker-compose.yml    # RabbitMQ & Kafka setup
└── package.json
```

## Features

- ✅ Modern, mobile-first UI
- ✅ Order management with update functionality
- ✅ Product & customer management
- ✅ Expense tracking
- ✅ Role-based access control
- ✅ Price history tracking
- ✅ Cash received tracking
- 🚧 RabbitMQ integration (in progress)
- 🚧 Kafka event streaming (in progress)
- 🚧 Database integration (in progress)

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Docker Services

- **RabbitMQ Management UI**: http://localhost:15672 (admin/admin123)
- **Kafka UI**: http://localhost:8080

To stop services:
```bash
docker-compose down
```

To view logs:
```bash
docker-compose logs -f
```
