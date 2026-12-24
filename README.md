# Who Can My Daughter Date?

A humorous questionnaire application that evaluates dating compatibility based on important life choices like sports team allegiance, pizza toppings, and condiment preferences. Built with React 19, TypeScript, Vite, and Biome.

## Features

- 🏈 NFL team preference evaluation (Browns fans need not apply)
- 🍕 Pineapple pizza opinion assessment
- 🌭 Hot dog ketchup stance verification
- ⛪ Lutheran affiliation inquiry
- ⚡ Immediate disqualification for deal-breakers
- 🎨 Color-coded verdict system (green/yellow/red)
- 🌙 Dark mode support
- ♿ Fully accessible with ARIA labels
- 📱 Responsive design for all devices

## Prerequisites

- Node.js version specified in `.nvmrc`
- pnpm (`package.json` pins the version)
- nvm (recommended for Node version management)

## Getting Started

### Install Node.js version

Using nvm:

```bash
nvm install
nvm use
```

### Install dependencies

```bash
pnpm install
```

### Run development server

```bash
pnpm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `pnpm run dev` - Start development server with hot reload
- `pnpm run build` - Build for production
- `pnpm run preview` - Preview production build locally
- `pnpm test` - Run tests once
- `pnpm run test:coverage` - Run tests and enforce coverage floors
- `pnpm run test:watch` - Run tests in watch mode
- `pnpm run test:ui` - Run tests with UI
- `pnpm run lint` - Check lint rules and formatting with Biome
- `pnpm run lint:fix` - Fix lint and formatting errors automatically with Biome
- `pnpm run format` - Format code with Biome
- `pnpm run type-check` - Run TypeScript type checking

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite 8** - Build tool and dev server
- **Vitest** - Unit testing framework
- **React Testing Library** - Component testing utilities
- **Biome** - Code linting and formatting

## Testing

Tests are written using Vitest and React Testing Library. All components should have comprehensive test coverage.

Run tests:

```bash
pnpm test
```

Run tests in watch mode during development:

```bash
pnpm run test:watch
```

CI runs `pnpm run test:coverage` with floors of 95% statements, 90% branches, 100% functions, and 97% lines. Coverage includes production TypeScript under `src/`, including files not imported by tests. The App regression completes the real six-question configuration, changes an answer, and checks that an incomplete questionnaire clears the verdict. Tests use jsdom without launching a browser.

## Building for Production

```bash
pnpm run build
```

The built files will be in the `dist` directory.

## Deployment to Cloudflare Pages

### Option 1: Connect GitHub Repository (Recommended)

1. Push your code to a GitHub repository
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Click "Create a project" and connect your GitHub repository
4. Configure build settings:
   - **Build command**: `pnpm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/`
   - **Node version**: Cloudflare Pages reads it from `.nvmrc`
5. Click "Save and Deploy"

Cloudflare Pages will automatically deploy on every push to your main branch.

### Option 2: Deploy via Wrangler CLI

Install Wrangler:

```bash
pnpm add -g wrangler
```

Login to Cloudflare:

```bash
wrangler login
```

Deploy:

```bash
pnpm run build
wrangler pages deploy dist --project-name=who-can-my-daughter-date
```

## CI/CD

GitHub Actions workflow is configured to:

- Check lint rules and formatting
- Run type checking
- Run tests with required coverage
- Build the application
- Upload build artifacts

The workflow runs on every push to `main` and on pull requests.

## How It Works

The application uses a config-driven questionnaire evaluation system:

1. **Questions** are defined in `src/config/questionnaire.ts` with answer options
2. **Immediate Disqualifiers** are marked on specific answers (e.g., Cleveland Browns)
3. **Rules** evaluate answer combinations with priority ordering
4. **Verdicts** are determined by matching rules:
   - **Immediate No**: Big red X overlay (e.g., Browns fans, pineapple enthusiasts)
   - **Rejected**: Red summary banner (e.g., multiple bad takes)
   - **Conditional**: Yellow banner (e.g., questionable but not disqualifying)
   - **Approved**: Green banner (e.g., Steelers fan with good food opinions)

## Project Structure

```
.
├── .github/
│   └── workflows/
│       └── ci.yml                    # GitHub Actions CI workflow
├── public/                           # Static assets
├── src/
│   ├── components/                   # React components
│   │   ├── Question.tsx             # Individual question component
│   │   ├── Questionnaire.tsx        # Question list manager
│   │   ├── DisqualifiedOverlay.tsx  # Red X overlay for hard nos
│   │   └── ResultSummary.tsx        # Verdict summary banner
│   ├── config/
│   │   └── questionnaire.ts         # Questions and rules configuration
│   ├── types/
│   │   └── questions.ts             # TypeScript type definitions
│   ├── utils/
│   │   └── evaluator.ts             # Evaluation engine
│   ├── test/
│   │   └── setup.ts                 # Test setup and configuration
│   ├── App.tsx                      # Main App component
│   ├── main.tsx                     # Application entry point
│   └── index.css                    # Global styles
├── .nvmrc                           # Node version specification
├── CLAUDE.md                        # Project instructions for Claude Code
├── biome.json                       # Biome configuration
├── tsconfig.json                    # TypeScript configuration
├── vite.config.ts                   # Vite and Vitest configuration
├── wrangler.toml                    # Cloudflare Pages configuration
└── package.json                     # Project dependencies and scripts
```

## Code Quality

The project is configured with:

- **TypeScript strict mode** for maximum type safety
- **Biome** with formatting settings and React-friendly linting rules
- **Vitest** for fast unit testing
- **React Testing Library** for component testing best practices

## Development Guidelines

- Write tests for all new components and features
- Run `pnpm run lint` before committing
- Use `pnpm run format` to format code
- Ensure `pnpm run type-check` passes
- Follow React best practices and hooks guidelines

## Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details on how to get started.

Please note that this project is released with a [Contributor Code of Conduct](CODE_OF_CONDUCT.md). By participating in this project you agree to abide by its terms.

## Security

For security concerns, please see our [Security Policy](SECURITY.md).

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
