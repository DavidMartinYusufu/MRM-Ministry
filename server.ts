import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_GENDERS = new Set(['', 'Male', 'Female']);
const ALLOWED_MARRIAGE_STATUSES = new Set([
  '',
  'Single',
  'Married',
  'Widowed',
  'Divorced',
  'Prefer not to say',
]);

function cleanText(value: unknown, maxLength = 250): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function validateAppsScriptUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const isGoogleScriptHost =
      parsed.hostname === 'script.google.com' ||
      parsed.hostname === 'script.googleusercontent.com';
    if (parsed.protocol !== 'https:' || !isGoogleScriptHost) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '50kb' }));

  app.post('/api/sons-and-daughters/register', async (req: Request, res: Response) => {
    const scriptUrl = validateAppsScriptUrl(process.env.GOOGLE_APPS_SCRIPT_URL);
    if (!scriptUrl) {
      res.status(503).json({
        ok: false,
        code: 'NOT_CONFIGURED',
        error:
          'Google Sheets connection is not configured yet. Please set a valid GOOGLE_APPS_SCRIPT_URL in Secrets.',
      });
      return;
    }

    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({
        ok: false,
        error: 'Invalid registration payload.',
      });
      return;
    }

    const rawGender = cleanText((body as Record<string, unknown>).gender, 30);
    const rawMarriageStatus = cleanText(
      (body as Record<string, unknown>).marriageStatus,
      40
    );

    const birthMonth = cleanText((body as Record<string, unknown>).birthMonth, 20);
    const birthDay = cleanText((body as Record<string, unknown>).birthDay, 10);
    const birthday = [birthMonth, birthDay].filter(Boolean).join(' ');

    const payload = {
      submittedAt: new Date().toISOString(),
      fullName: cleanText((body as Record<string, unknown>).fullName, 160),
      gender: ALLOWED_GENDERS.has(rawGender) ? rawGender : '',
      phone: cleanText((body as Record<string, unknown>).phone, 60),
      email: cleanText((body as Record<string, unknown>).email, 160),
      stateOfOrigin: cleanText((body as Record<string, unknown>).stateOfOrigin, 100),
      stateOfResidence: cleanText((body as Record<string, unknown>).stateOfResidence, 100),
      residentialAddress: cleanText(
        (body as Record<string, unknown>).residentialAddress,
        300
      ),
      occupation: cleanText((body as Record<string, unknown>).occupation, 120),
      marriageStatus: ALLOWED_MARRIAGE_STATUSES.has(rawMarriageStatus)
        ? rawMarriageStatus
        : '',
      birthday,
      churchDenomination: cleanText(
        (body as Record<string, unknown>).churchDenomination,
        160
      ),
      accountName: cleanText((body as Record<string, unknown>).accountName, 160),
      bankName: cleanText((body as Record<string, unknown>).bankName, 120),
      accountNumber: cleanText((body as Record<string, unknown>).accountNumber, 40)
        .replace(/\D/g, '')
        .slice(0, 10),
      statementOfCommitment: cleanText(
        (body as Record<string, unknown>).statementOfCommitment,
        2000
      ),
    };

    try {
      const upstream = await fetch(scriptUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        redirect: 'follow',
        signal: AbortSignal.timeout(12000),
      });

      const contentType = upstream.headers.get('content-type') || '';
      const responseText = await upstream.text();

      if (!upstream.ok) {
        res.status(502).json({
          ok: false,
          error: 'Could not reach the Google Sheets registration script. Please try again.',
        });
        return;
      }

      if (contentType.includes('text/html') || responseText.trim().startsWith('<')) {
        res.status(502).json({
          ok: false,
          error:
            'Google Apps Script returned an HTML page. Ensure the Web App is deployed with "Who has access" set to "Anyone".',
        });
        return;
      }

      if (responseText.trim()) {
        try {
          const parsed = JSON.parse(responseText) as { status?: string; message?: string };
          if (parsed.status && parsed.status !== 'success') {
            res.status(502).json({
              ok: false,
              error: parsed.message || 'Google Sheets script reported an error.',
            });
            return;
          }
        } catch {
          // Plain text non-HTML confirmation is accepted
        }
      }

      res.json({
        ok: true,
        message: 'Registration saved to Google Sheets.',
      });
    } catch {
      res.status(502).json({
        ok: false,
        error: 'Unable to connect to Google Sheets right now. Please try again.',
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
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer();
