export type Nullable<T> = T | null;
export type MaybePromise<T> = T | Promise<T>;
export type Dictionary<T = unknown> = Record<string, T>;