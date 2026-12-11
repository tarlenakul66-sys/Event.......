import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import {
  validateBookingPayload,
  validateCallbackPayload,
} from './src/utils/validation.ts';

const PORT = Number(process.env.PORT) || 3000;
const DEFAULT_ADMIN_WHATSAPP = '+91 7796319647';

function sanitizeWhatsAppRecipient(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  return digits || '917796319647';
}

function formatINRServer(amount: number): string {
  const safe = Math.max(0, Math.round(amount));
  return `₹${safe.toLocaleString('en-IN')}`;
}

interface WhatsAppDeliveryResult {
  ok: boolean;
  delivered: boolean;
  mode: 'whatsapp_cloud_api' | 'cloud_api_not_configured' | 'cloud_api_error';
  adminNumber: string;
  messageId?: string;
  detail: string;
}

async function sendWhatsAppCloudAlert(messageBody: string): Promise<WhatsAppDeliveryResult> {
  const token = process.env.WHATSAPP_CLOUD_ACCESS_TOKEN?.trim() ?? '';
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim() ?? '';
  const apiVersion = process.env.WHATSAPP_GRAPH_API_VERSION?.trim() || 'v21.0';
  const adminRaw = process.env.WHATSAPP_ADMIN_NUMBER?.trim() || DEFAULT_ADMIN_WHATSAPP;
  const recipient = sanitizeWhatsAppRecipient(adminRaw);

  if (!token || !phoneNumberId) {
    return {
      ok: true,
      delivered: false,
      mode: 'cloud_api_not_configured',
      adminNumber: DEFAULT_ADMIN_WHATSAPP,
      detail: `Your booking request is saved securely. You can also send an instant copy on WhatsApp to ${DEFAULT_ADMIN_WHATSAPP} below.`,
    };
  }

  const endpoint = `https://graph.facebook.com/${apiVersion}/${encodeURIComponent(phoneNumberId)}/messages`;
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME?.trim();

  const payload = templateName
    ? {
        messaging_product: 'whatsapp',
        to: recipient,
        type: 'template',
        template: {
          name: templateName,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANG?.trim() || 'en' },
        },
      }
    : {
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: recipient,
        type: 'text',
        text: {
          preview_url: false,
          body: messageBody,
        },
      };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = (await response.json().catch(() => ({}))) as {
      messages?: { id?: string }[];
      error?: { message?: string };
    };

    if (!response.ok) {
      return {
        ok: true,
        delivered: false,
        mode: 'cloud_api_error',
        adminNumber: DEFAULT_ADMIN_WHATSAPP,
        detail: data.error?.message || `WhatsApp Cloud API returned HTTP ${response.status}.`,
      };
    }

    return {
      ok: true,
      delivered: true,
      mode: 'whatsapp_cloud_api',
      adminNumber: DEFAULT_ADMIN_WHATSAPP,
      messageId: data.messages?.[0]?.id,
      detail: `Booking alert automatically sent to Event Manager (${DEFAULT_ADMIN_WHATSAPP}) via WhatsApp Cloud API.`,
    };
  } catch (err) {
    return {
      ok: true,
      delivered: false,
      mode: 'cloud_api_error',
      adminNumber: DEFAULT_ADMIN_WHATSAPP,
      detail: err instanceof Error ? err.message : 'Network error reaching WhatsApp Cloud API.',
    };
  }
}

export function createApp() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const configured = Boolean(
      process.env.WHATSAPP_CLOUD_ACCESS_TOKEN?.trim() &&
        process.env.WHATSAPP_PHONE_NUMBER_ID?.trim()
    );
    res.json({ ok: true, whatsappCloudConfigured: configured });
  });

  app.post('/api/bookings/notify', async (req: Request, res: Response) => {
    const body = req.body as {
      bookingId?: unknown;
      clientName?: unknown;
      phone?: unknown;
      email?: unknown;
      eventType?: unknown;
      eventDate?: unknown;
      venue?: unknown;
      guestCount?: unknown;
      packageTier?: unknown;
      estimatedBudget?: unknown;
      notes?: unknown;
    };

    const validation = validateBookingPayload({
      clientName: typeof body.clientName === 'string' ? body.clientName : '',
      phone: typeof body.phone === 'string' ? body.phone : '',
      email: typeof body.email === 'string' ? body.email : '',
      eventType: typeof body.eventType === 'string' ? body.eventType : '',
      eventDate: typeof body.eventDate === 'string' ? body.eventDate : '',
      venue: typeof body.venue === 'string' ? body.venue : '',
      guestCount: Number(body.guestCount ?? 0),
      packageTier:
        body.packageTier === 'essential' ||
        body.packageTier === 'royal' ||
        body.packageTier === 'imperial' ||
        body.packageTier === 'custom'
          ? body.packageTier
          : 'custom',
      estimatedBudget: Number(body.estimatedBudget ?? 0),
      notes: typeof body.notes === 'string' ? body.notes : '',
    });

    if (!validation.ok) {
      res.status(400).json({ ok: false, error: validation.error });
      return;
    }

    const bookingId =
      typeof body.bookingId === 'string' && /^[a-zA-Z0-9_\-]{1,64}$/.test(body.bookingId)
        ? body.bookingId
        : 'NEW';
    const d = validation.data;

    const messageText = [
      `*NEW ONLINE EVENT BOOKING — UTKARSH EVENTS*`,
      `Ref ID: ${bookingId}`,
      `Client: ${d.clientName}`,
      `Phone: ${d.phone}`,
      d.email ? `Email: ${d.email}` : null,
      `Event: ${d.eventType}`,
      `Date: ${d.eventDate}`,
      `Venue: ${d.venue}`,
      `Guests: ${d.guestCount}`,
      `Package: ${d.packageTier.toUpperCase()}`,
      `Est. Budget: ${formatINRServer(d.estimatedBudget)}`,
      d.notes ? `Notes: ${d.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const delivery = await sendWhatsAppCloudAlert(messageText);
    res.json({ ...delivery, bookingId });
  });

  app.post('/api/callbacks/notify', async (req: Request, res: Response) => {
    const body = req.body as {
      callbackId?: unknown;
      callerName?: unknown;
      phone?: unknown;
      preferredTopic?: unknown;
    };

    const validation = validateCallbackPayload({
      callerName: typeof body.callerName === 'string' ? body.callerName : '',
      phone: typeof body.phone === 'string' ? body.phone : '',
      preferredTopic: typeof body.preferredTopic === 'string' ? body.preferredTopic : '',
    });

    if (!validation.ok) {
      res.status(400).json({ ok: false, error: validation.error });
      return;
    }

    const callbackId =
      typeof body.callbackId === 'string' && /^[a-zA-Z0-9_\-]{1,64}$/.test(body.callbackId)
        ? body.callbackId
        : 'NEW';
    const d = validation.data;

    const messageText = [
      `*INSTANT CALLBACK REQUEST — UTKARSH EVENTS*`,
      `Ref ID: ${callbackId}`,
      `Name: ${d.callerName}`,
      `Phone: ${d.phone}`,
      `Topic: ${d.preferredTopic}`,
    ].join('\n');

    const delivery = await sendWhatsAppCloudAlert(messageText);
    res.json({ ...delivery, callbackId });
  });

  return app;
}

async function startServer() {
  const app = createApp();
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Utkarsh Events server running on http://0.0.0.0:${PORT}`);
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  void startServer();
}
