# Component Sense

Component Sense is an intelligent component recommendation and analysis tool designed to help users identify, extract, and price components for their projects. It leverages modern web technologies to provide a premium, dynamic, and responsive user experience.

## ✨ Features

- **Project Analysis**: Analyze project descriptions to extract necessary components.
- **Dynamic Recommendations**: Get AI-powered suggestions for similar or complementary parts.
- **Cost Estimation**: Estimate project costs with pricing data (in ₹ INR).
- **Responsive Design**: Built with a mobile-first approach using Tailwind CSS.
- **Modern UI**: Smooth animations and transitions powered by Framer Motion.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Database**: Prisma (ORM)
- **Linting**: ESLint

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    ```

2.  Navigate to the application directory:
    ```bash
    cd app
    ```

3.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    ```

4.  Set up environment variables:
    Create a `.env` file in the `app/` directory and add your necessary environment variables (e.g., database connection strings, API keys).

5.  Run the development server:
    ```bash
    npm run dev
    # or
    yarn dev
    ```

6.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

```bash
c:\component sense\
├── app\                # Main Next.js application
│   ├── app\            # App Router pages and API routes
│   ├── components\     # Reusable UI components
│   ├── lib\            # Utility functions
│   ├── prisma\         # Database schema
│   ├── public\         # Static assets
│   └── ...
├── .vscode\            # VS Code settings
└── README.md           # Project documentation
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
