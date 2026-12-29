import { TextDecoder, TextEncoder } from "util";

// Drizzle loads the Web3 transport before jsdom exposes the browser encoding APIs.
Object.assign(global, { TextDecoder, TextEncoder });
