declare module '@vercel/node' {
  import type { IncomingMessage, ServerResponse } from 'http';
  export interface VercelRequest extends IncomingMessage {
    query: Record<string, string | string[]>;
    body?: any;
  }
  export interface VercelResponse extends ServerResponse {
    status(code: number): VercelResponse;
    json(body: any): void;
    send(body: any): void;
    setHeader(name: string, value: string): void;
  }
}
