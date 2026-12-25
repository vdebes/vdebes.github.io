import type { APIContext } from 'astro';
import { flux } from '../lib/flux';
export const GET = (context: APIContext) => flux('fr', context.site!);
