import process from 'node:process';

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

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

export default async (req: Request): Promise<Response> => {
  if (req.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
  }

  const scriptUrl = validateAppsScriptUrl(process.env.GOOGLE_APPS_SCRIPT_URL);
  if (!scriptUrl) {
    return jsonResponse(
      {
        ok: false,
        code: 'NOT_CONFIGURED',
        error:
          'Google Sheets connection is not configured yet. Please set GOOGLE_APPS_SCRIPT_URL in Netlify Environment Variables.',
      },
      503
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload.' }, 400);
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return jsonResponse({ ok: false, error: 'Invalid registration payload.' }, 400);
  }

  const record = body as Record<string, unknown>;
  const rawGender = cleanText(record.gender, 30);
  const rawMarriageStatus = cleanText(record.marriageStatus, 40);
  const birthMonth = cleanText(record.birthMonth, 20);
  const birthDay = cleanText(record.birthDay, 10);
  const birthday = [birthMonth, birthDay].filter(Boolean).join(' ');

  const payload = {
    submittedAt: new Date().toISOString(),
    fullName: cleanText(record.fullName, 160),
    gender: ALLOWED_GENDERS.has(rawGender) ? rawGender : '',
    phone: cleanText(record.phone, 60),
    email: cleanText(record.email, 160),
    stateOfOrigin: cleanText(record.stateOfOrigin, 100),
    stateOfResidence: cleanText(record.stateOfResidence, 100),
    residentialAddress: cleanText(record.residentialAddress, 300),
    occupation: cleanText(record.occupation, 120),
    marriageStatus: ALLOWED_MARRIAGE_STATUSES.has(rawMarriageStatus)
      ? rawMarriageStatus
      : '',
    birthday,
    churchDenomination: cleanText(record.churchDenomination, 160),
    accountName: cleanText(record.accountName, 160),
    bankName: cleanText(record.bankName, 120),
    accountNumber: cleanText(record.accountNumber, 40)
      .replace(/\D/g, '')
      .slice(0, 10),
    statementOfCommitment: cleanText(record.statementOfCommitment, 2000),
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
      return jsonResponse(
        {
          ok: false,
          error: 'Could not reach the Google Sheets registration script. Please try again.',
        },
        502
      );
    }

    if (contentType.includes('text/html') || responseText.trim().startsWith('<')) {
      return jsonResponse(
        {
          ok: false,
          error:
            'Google Apps Script returned an HTML page. Ensure the Web App is deployed with "Who has access" set to "Anyone".',
        },
        502
      );
    }

    if (responseText.trim()) {
      try {
        const parsed = JSON.parse(responseText) as { status?: string; message?: string };
        if (parsed.status && parsed.status !== 'success') {
          return jsonResponse(
            {
              ok: false,
              error: parsed.message || 'Google Sheets script reported an error.',
            },
            502
          );
        }
      } catch {
        // Plain text non-HTML confirmation is accepted
      }
    }

    return jsonResponse({
      ok: true,
      message: 'Registration saved to Google Sheets.',
    });
  } catch {
    return jsonResponse(
      {
        ok: false,
        error: 'Unable to connect to Google Sheets right now. Please try again.',
      },
      502
    );
  }
};
