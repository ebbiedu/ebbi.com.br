import type { APIRoute } from 'astro';
import { absoluta } from '../config';

// Robôs de IA liberados de propósito, como no site anterior.
const robos: string[] = [
  '*', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot',
  'Google-Extended', 'Bytespider', 'CCBot', 'Diffbot', 'FacebookBot',
];

export const GET: APIRoute = () =>
  new Response(
    `${robos.map((r) => `User-agent: ${r}`).join('\n')}\nAllow: /\n\nSitemap: ${absoluta('/sitemap.xml')}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
