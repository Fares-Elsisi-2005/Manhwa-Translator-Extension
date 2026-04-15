import Fastify from 'fastify';
import cors from '@fastify/cors';
import { z } from 'zod';
import { SessionStatus } from '@manhwa-downloader/shared';

// Environment Schema
const envSchema = z.object({
  PORT: z.string().default('3000').transform(Number),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

const env = envSchema.parse(process.env);

const fastify = Fastify({
  logger: true,
});

// Middleware
fastify.register(cors, {
  origin: true, // Allow all for development
});

// Routes
fastify.get('/health', async () => {
  return { 
    status: 'ok', 
    time: new Date().toISOString(),
    env: env.NODE_ENV
  };
});

fastify.get('/api/v1/status-check', async () => {
  return { status: SessionStatus.PREPARING };
});

const start = async () => {
  try {
    await fastify.listen({ port: env.PORT, host: '0.0.0.0' });
    fastify.log.info(`API started on port ${env.PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
