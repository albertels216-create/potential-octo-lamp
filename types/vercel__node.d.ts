declare module '@vercel/node' {
  import type { IncomingMessage, ServerResponse } from 'http';
  export interface VercelRequest extends IncomingMessage {
    query: Record<string, any>;
    body?: any;
  }
  export interface VercelResponse extends ServerResponse {
    json: (body: any) => void;
    status: (code: number) => VercelResponse;
    send: (body: any) => void;
    setHeader: (name: string, value: string) => this;
  }
  export default function handler(req: VercelRequest, res: VercelResponse): Promise<void> | void;
}
