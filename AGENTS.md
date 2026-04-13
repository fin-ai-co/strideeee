# AGENTS.md

## Cursor Cloud specific instructions

### Overview

Swing AI is a single-service React Native + Expo golf coaching app (TypeScript). All logic is client-side with no backend, database, or external APIs. The app code lives on the `cursor/swing-ai-app-ee70` branch (the `main` branch has only a README).

### Running the app

The Expo web dev server requires web-specific dependencies (`react-dom`, `react-native-web`, `@expo/metro-runtime`, `expo-asset`) that are not listed in the committed `package.json`. They are installed automatically via `npx expo install` in the update script.

```bash
npx expo start --web --port 8081
```

The app will be accessible at `http://localhost:8081`.

### Lint / Type check

There is no ESLint configuration. The only static analysis is TypeScript type checking:

```bash
npm run typecheck
```

### Testing

No automated test framework is configured. Manual testing is done through the web browser against the Expo dev server. Key flows to test:
- **Fix My Miss**: Select a miss type + club, verify coaching output appears.
- **AI Coach Chat**: Send a golf question, verify a response is returned.

### Gotchas

- The `package.json` on the feature branch does not include web dependencies. Running `npm install` alone is not enough — you must also run `npx expo install react-dom react-native-web @expo/metro-runtime expo-asset` to enable `expo start --web`.
- The Metro bundler takes ~3–5 seconds for the initial web bundle. Wait for the "Web Bundled" log before loading the page.
- There are no `.env` files or secrets required.
