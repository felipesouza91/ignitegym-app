# IgniteGym

A React Native (Expo) fitness tracking app for browsing exercises by group, viewing history grouped by day, and managing a user profile, with sign-in/sign-up and automatic token refresh.

## Features

- Sign up / sign in with `react-hook-form` + `yup` validation (email/password, password minimum of 6 characters, password confirmation on sign up).
- Session persistence: user data and auth tokens are stored with `expo-secure-store` and restored on launch.
- Token refresh: axios response interceptor captures the token from `POST /auth/token` and refreshes the bearer token on 401 responses, queuing concurrent requests.
- Home screen with exercise group filters and the exercise list per group.
- Exercise detail screen to load an exercise by id and register it in history (`POST /histories`).
- History screen listing exercises grouped by day.
- Profile screen to update name/password (`PUT /users` with old/new password) and change the user photo (via `expo-image-picker` + `expo-file-system`).
- Gluestack UI theming with custom design tokens and aliases (`config/gluestack-ui.config.ts`, `config/theme/`).

## Tech Stack

- React Native 0.74 (new architecture enabled) with Expo SDK 51
- TypeScript (strict mode) with `@src/*` path aliases
- React Navigation (bottom tabs, native stack)
- Gluestack UI (`@gluestack-ui/themed`, `@gluestack-style/react`)
- `react-hook-form`, `yup`, `axios`
- `expo-secure-store`, `expo-image-picker`, `expo-file-system`, `expo-font`
- `lucide-react-native`, `react-native-svg` (via `react-native-svg-transformer`)
- ESLint (expo config) + Prettier

## Prerequisites

- Node.js with npm
- Expo Go on a device/emulator, or a development build

## Installation

```bash
npm install
```

Then start the dev server:

```bash
npm start
```

Platform-specific commands:

```bash
npm run android
npm run ios
npm run web
npm run lint
```

> [!NOTE]
> The API base URL is hardcoded in `src/services/api.ts` (`http://192.168.0.30`). Update it to point to your backend before running against real data.

## Configuration

- No environment variables are used; the API base URL is set in `src/services/api.ts`.
- Auth tokens and user data are persisted with `expo-secure-store` (see the `expo-secure-store` plugin configuration in `app.json`).
- The Gluestack UI config and custom theme components live in `config/gluestack-ui.config.ts` and `config/theme/`.

## Usage

After signing in, the app shows the tab navigator with **Home**, **History**, and **Profile**. Example API endpoints used by the app:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/auth/create` | Create account |
| POST | `/auth/token` | Sign in (returns token + refresh token) |
| GET | `/groups` | List exercise groups |
| GET | `/exercises/bygroups/:group` | List exercises of a group |
| GET | `/exercises/:id` | Load an exercise by id |
| POST | `/histories` | Register an exercise in history |
| GET | `/histories` | List history grouped by day |
| PUT | `/users` | Update profile (name, old/new password) |

Token refresh is handled automatically by the axios interceptor; expired tokens trigger a refresh and sign out when no refresh token is available.

## Project Structure

```
.
├── App.tsx
├── index.ts
├── app.json
├── babel.config.js
├── metro.config.js
├── tsconfig.json
├── config/
│   ├── gluestack-ui.config.ts
│   └── theme/
└── src/
    ├── assets/
    ├── components/
    ├── context/
    ├── dtos/
    ├── routes/
    ├── screens/
    ├── services/
    ├── storage/
    └── utils/
```
