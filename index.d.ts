export declare const API: string;
export declare const KEY_URL: string;
export declare const USAGE: string;

export declare class MemecoinApiError extends Error {
  constructor(message: string, status?: number, code?: string, retryAfter?: number);
  name: 'MemecoinApiError';
  status?: number;
  code?: string;
  retryAfter?: number;
  toJSON(): { name: string; message: string; status?: number; code?: string; retryAfter?: number };
}

export interface CallOptions {
  key?: string;
  baseUrl?: string;
  timeoutMs?: number;
  signal?: AbortSignal;
  retry?: boolean | number;
  baseDelayMs?: number;
  [key: string]: unknown;
}

export declare const HELP: any;
export declare function reply(...args: any[]): any;
export declare function start(...args: any[]): any;
export declare function run(args: { _: string[]; [key: string]: unknown }): Promise<{ data: any; text: string } | null>;
