**`README.md`**

```markdown
# Product Vault

A full-stack CRUD application for managing a product catalog, built with Next.js 15, TypeScript, Prisma, and SQLite.

## Features

- Create, read, update, and delete products
- Search products by name or description
- Pagination support
- Form validation
- Toast notifications
- Confirm dialog before deletion
- Clean dark UI

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Prisma** - ORM for database access
- **SQLite** - Local database
- **Tailwind CSS** - Styling

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

1. Clone the repository

\`\`\`bash
git clone https://github.com/your-username/nextjs-crud-products.git
cd nextjs-crud-products
\`\`\`

2. Install dependencies

\`\`\`bash
npm install
\`\`\`

3. Set up the database

\`\`\`bash
npx prisma db push
npx prisma generate
\`\`\`

4. Run the development server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

\`\`\`
nextjs-crud-products/
├── app/
│   ├── api/products/
│   │   ├── route.ts              # GET all, POST
│   │   └── [id]/route.ts         # GET one, PUT, DELETE
│   ├── products/
│   │   ├── page.tsx              # Product list
│   │   ├── create/page.tsx       # Create product
│   │   └── edit/[id]/page.tsx    # Edit product
│   ├── layout.tsx
│   ├── globals.css
│   └── page.tsx                  # Home page
├── lib/
│   └── db.ts                     # Prisma client + types
├── prisma/
│   └── schema.prisma
└── .env
\`\`\`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| POST | `/api/products` | Create a product |
| GET | `/api/products/:id` | Get a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

## Data Model

\`\`\`prisma
model Product {
  id          String   @id @default(cuid())
  name        String
  price       Float
  description String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
\`\`\`
```