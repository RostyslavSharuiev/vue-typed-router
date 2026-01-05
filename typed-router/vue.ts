import type { RemappedParam } from "./types";

type InferParamType<T extends RemappedParam> = T["repeatable"] extends true
  ? T["optional"] extends true
    ? T["number"] extends true
      ? number[]
      : string[]
    : T["number"] extends true // Now we make tuple that has length >= 1 because param is required
    ? [number, ...number[]]
    : [string, ...string[]]
  : T["number"] extends true
  ? number
  : string;

export type RemapParamsToVue<Params extends Record<string, RemappedParam>> =
  // Build required params
  {
    [K in keyof Params & string as Params[K]["optional"] extends false
      ? K
      : never]: InferParamType<Params[K]>;
  } & {
    // Build optional params
    [K in keyof Params & string as Params[K]["optional"] extends true
      ? K
      : never]?: InferParamType<Params[K]>;
  };
