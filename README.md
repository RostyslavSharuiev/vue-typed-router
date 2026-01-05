# Vue Typed Router

A robust TypeScript utility for inferring and generating strictly typed route definitions for Vue Router. This library parses your route paths to automatically determine parameter types, supporting wildcards, regex patterns (for numbers), optional parameters, and nested routes.

## Features

- **Automatic Type Inference**: Parses route `path` strings to define parameter types.
- **Strict Typing**:
  - Distinguishes between `string` and `number` parameters based on regex patterns (e.g., `:id(\\d+)`).
  - Handles optional (`?`, `*`) and repeatable (`+`, `*`) parameters.
  - Correctly types generic `VueRouteParams`.
- **Nested Routes Support**: Recursively matches children and merges parent parameters (e.g., `/users/:userId` -> `profile` inherits `:userId`).
- **Circular Dependency Prevention**: Uses simplified internal types to avoid TS circular reference issues.

## Usage

Define your routes using `NamedRouteRecordRaw` and generate the type map using `GenerateRoutesMap`.

```typescript
import { createRouter, createWebHistory } from "vue-router";
import type { NamedRouteRecordRaw, GenerateRoutesMap } from "./typed-router"; // Adjust path

// 1. Define your routes ensuring they are strictly typed
const routes = [
  {
    name: "users",
    path: "/users/:id(\\d+)", // regex indicates 'id' is a number
    component: () => import("./pages/Users.vue"),
    children: [
      {
        name: "user-profile",
        path: "profile",
        component: () => import("./pages/UserProfile.vue"),
      },
      {
        name: "user-posts",
        path: "posts/:postId?", // optional param
        component: () => import("./pages/UserPosts.vue"),
      },
    ],
  },
] as const satisfies NamedRouteRecordRaw[];

// 2. Generate the Typed Map
export type TypedRouteMap = GenerateRoutesMap<typeof routes>;

// Usage with Vue Router's Augmentation in env.d.ts (example)
declare module "vue-router" {
  interface TypesConfig {
    RouteNamedMap: TypedRouteMap;
  }
}
```

## How It Works

The library utilizes advanced TypeScript template literal types to parse route strings:

- **Parsing**: `parser.ts` extracts parameters and validation rules from the `path` string.
- **Draft Generation**: `draft.ts` builds a hierarchical structure of routes, handling path joining for nested routes.
- **Refinement**: `combine.ts` flattens the structure and applies final type definitions compatible with Vue Router.
- **Type Mapping**: `vue.ts` converts the inferred internal types into Vue Router compatible parameter types (e.g., transforming a repeatable number param into `number[]`).
