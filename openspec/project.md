# Project Context

## Purpose
A VS Code extension for cybersecurity professionals to safely share malicious indicators (IoCs) by defanging and refanging IPv4 addresses, domains, and URLs. Defanging prevents accidental clicks or automatic processing of malicious content when sharing threat intelligence.

**Core Features:**
- Defang selected text (converts indicators to safe format)
- Refang selected text (restores original indicator format)
- Support for IPv4 addresses, domains, and URLs

## Tech Stack
- **Language:** TypeScript
- **Platform:** VS Code Extension API
- **Defang Library:** [fanger](https://www.npmjs.com/package/fanger) (npm package for IoC defang/refang)
- **Linting/Formatting:** ESLint + Prettier
- **Build:** esbuild (VS Code extension standard)
- **Package Manager:** npm

## Project Conventions

### Code Style
- Use TypeScript strict mode
- ESLint for linting with VS Code extension recommended rules
- Prettier for consistent formatting
- Prefer `const` over `let`, avoid `var`
- Use async/await over raw promises
- File naming: kebab-case for files (e.g., `defang-command.ts`)
- Export naming: PascalCase for classes/types, camelCase for functions/variables

### Architecture Patterns
- **Commands:** Register VS Code commands in `extension.ts`, implement logic in separate modules
- **Single Responsibility:** One module per feature area (commands, utils, etc.)
- **No Global State:** Pass dependencies explicitly
- **Error Handling:** Use VS Code's `window.showErrorMessage` for user-facing errors

### Git Workflow
- Main branch: `master`
- Conventional commits: `feat:`, `fix:`, `docs:`, `chore:`, `test:`
- PR-based workflow for significant changes

## Domain Context

### Defanging Rules
Defanging transforms IoCs to prevent accidental activation:

| Indicator Type | Original           | Defanged               |
| -------------- | ------------------ | ---------------------- |
| URL (http)     | `http://evil.com`  | `hxxp://evil[.]com`    |
| URL (https)    | `https://evil.com` | `hxxps://evil[.]com`   |
| IPv4           | `8.8.8.8`          | `8[.]8[.]8[.]8`        |
| Domain         | `malware.evil.com` | `malware[.]evil[.]com` |

### Refanging Rules
Refanging reverses defanging to restore original indicators:
- `hxxp://` → `http://`
- `hxxps://` → `https://`
- `[.]` → `.`

### Target Users
Cybersecurity professionals including:
- Threat intelligence analysts
- SOC analysts
- Incident responders
- Malware researchers

## Important Constraints
- Must work offline (no network calls for defang/refang logic)
- Must handle mixed content (defang only indicators, leave other text untouched)
- Extension must activate quickly (lazy load where possible)
- Support VS Code 1.85+ (recent stable versions)

## External Dependencies
- **fanger** (npm): Core defang/refang library
- **VS Code Extension API**: Editor integration
- **vsce**: Extension packaging for marketplace publication

## VS Code Extension Structure
```
vscode-defang/
├── src/
│   ├── extension.ts      # Extension entry point
│   ├── commands/         # Command implementations
│   └── utils/            # Helper functions
├── package.json          # Extension manifest
├── tsconfig.json         # TypeScript config
├── .eslintrc.js          # ESLint config
├── .prettierrc           # Prettier config
└── esbuild.js            # Build script
```
