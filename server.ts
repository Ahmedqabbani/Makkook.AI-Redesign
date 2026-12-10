import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import dotenv from 'dotenv';
import {
  validateAssessmentForm,
  validateWebinarForm,
} from './src/utils/navigationAndForms.ts';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), '.data');
const ASSESSMENTS_FILE = path.join(DATA_DIR, 'assessments.json');
const WEBINAR_FILE = path.join(DATA_DIR, 'webinar-registrations.json');

let writeQueue: Promise<void> = Promise.resolve();

function appendJsonRecord(
  filePath: string,
  record: Record<string, unknown>,
): Promise<void> {
  const nextWrite = writeQueue.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    let existing: Record<string, unknown>[] = [];
    try {
      const raw = await fs.readFile(filePath, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
    existing.push(record);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf-8');
  });
  writeQueue = nextWrite.catch(() => undefined);
  return nextWrite;
}

async function forwardWebhook(
  eventType: 'assessment_request' | 'webinar_registration',
  payload: Record<string, unknown>,
): Promise<void> {
  const webhookUrl = process.env.CRM_WEBHOOK_URL?.trim();
  if (!webhookUrl) return;
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventType, ...payload }),
    });
  } catch (err) {
    console.warn(`[CRM webhook warning] Failed to forward ${eventType}:`, err);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'makkook-web' });
  });

  app.post('/api/assessments', async (req, res) => {
    const body = req.body ?? {};
    const fullName = typeof body.fullName === 'string' ? body.fullName : '';
    const email = typeof body.email === 'string' ? body.email : '';
    const company = typeof body.company === 'string' ? body.company : '';
    const suite = typeof body.suite === 'string' ? body.suite : 'manufacturing';
    const bottleneck = typeof body.bottleneck === 'string' ? body.bottleneck : '';
    const sourcePage = typeof body.sourcePage === 'string' ? body.sourcePage : '/';

    const validation = validateAssessmentForm({
      fullName,
      email,
      company,
      suite:
        suite === 'manufacturing' ||
        suite === 'supply-chain' ||
        suite === 'logistics' ||
        suite === 'retail' ||
        suite === 'other'
          ? suite
          : 'other',
      bottleneck,
    });

    if (!validation.valid) {
      res.status(400).json({
        ok: false,
        message: 'Please review the highlighted fields.',
        errors: validation.errors,
      });
      return;
    }

    const referenceId = `MK-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const recordedAt = new Date().toISOString();
    const record = {
      referenceId,
      recordedAt,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      company: company.trim(),
      suite,
      bottleneck: bottleneck.trim().slice(0, 2000),
      sourcePage: sourcePage.slice(0, 120),
    };

    try {
      await appendJsonRecord(ASSESSMENTS_FILE, record);
      await forwardWebhook('assessment_request', record);
      res.status(201).json({
        ok: true,
        referenceId,
        recordedAt,
      });
    } catch (err) {
      console.error('Failed to persist assessment request:', err);
      res.status(500).json({
        ok: false,
        message: 'Unable to save assessment request right now.',
      });
    }
  });

  app.post('/api/webinar-registrations', async (req, res) => {
    const body = req.body ?? {};
    const fullName = typeof body.fullName === 'string' ? body.fullName : '';
    const email = typeof body.email === 'string' ? body.email : '';
    const company = typeof body.company === 'string' ? body.company : '';
    const episode = typeof body.episode === 'string' ? body.episode : 'Episode 1';

    const validation = validateWebinarForm({ fullName, email, company });
    if (!validation.valid) {
      res.status(400).json({
        ok: false,
        message: 'Please review the highlighted fields.',
        errors: validation.errors,
      });
      return;
    }

    const referenceId = `WB-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const recordedAt = new Date().toISOString();
    const record = {
      referenceId,
      recordedAt,
      episode: episode.slice(0, 120),
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      company: company.trim(),
    };

    try {
      await appendJsonRecord(WEBINAR_FILE, record);
      await forwardWebhook('webinar_registration', record);
      res.status(201).json({
        ok: true,
        referenceId,
        recordedAt,
      });
    } catch (err) {
      console.error('Failed to persist webinar registration:', err);
      res.status(500).json({
        ok: false,
        message: 'Unable to save webinar registration right now.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(
      express.static(distDir, {
        etag: true,
        setHeaders(res, filePath) {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (
            filePath.includes(`${path.sep}assets${path.sep}`) &&
            /\.[a-f0-9]{8,}\./i.test(filePath)
          ) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (/\.(webp|png|jpg|jpeg|svg|ico|woff2)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=604800');
          }
        },
      }),
    );
    app.use((_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Makkook.AI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
