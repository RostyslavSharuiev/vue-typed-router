import type { DefaultNumberDetectors } from "./types";

type NextNumberDetector<
  RegExp extends string,
  NumberDetectors extends string[]
> = NumberDetectors extends [infer CurrentDetector, ...infer RestDetectors]
  ? RegExp extends CurrentDetector
    ? true
    : RestDetectors extends string[]
    ? NextNumberDetector<RegExp, RestDetectors>
    : false
  : false;

// Return true if param has RegExp that contains at least on of NumberDetectors
export type IsNumber<
  Name extends string,
  DirtyParam extends string,
  NumberDetectors extends string[] = DefaultNumberDetectors
> = DirtyParam extends `${Name}(${infer RegExp})${infer _}`
  ? NextNumberDetector<RegExp, NumberDetectors>
  : false;

// Return true if param marked as optional with ? or *
export type IsOptional<
  Name extends string,
  DirtyParam extends string
> = DirtyParam extends `${Name}(${infer _})?${infer _}` // check ? after regexp()
  ? true
  : DirtyParam extends `${Name}(${infer _})*${infer _}` // check * after regexp()
  ? true
  : DirtyParam extends `${Name}?${infer _}` // check ? after name
  ? true
  : DirtyParam extends `${Name}*${infer _}` // check * after name
  ? true
  : false;

// Return true if param marked as repeatable with + or *
export type IsRepeatable<
  Name extends string,
  DirtyParam extends string
> = DirtyParam extends `${Name}(${infer _})+${infer _}` // check + after regexp()
  ? true
  : DirtyParam extends `${Name}(${infer _})*${infer _}` // check * after regexp()
  ? true
  : DirtyParam extends `${Name}+${infer _}` // check + after name
  ? true
  : DirtyParam extends `${Name}*${infer _}` // check * after name
  ? true
  : false;
