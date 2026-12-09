import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';

const ses = new SESv2Client({});
const recipients = (process.env.FORM_RECIPIENT || 'mekarans@yahoo.com').split(',').map((value) => value.trim()).filter(Boolean);
const sender = process.env.FORM_SENDER;

const escapeHtml = (value = '') => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

const field = (label, value) => `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(value || 'Not provided')}</td></tr>`;

export const handler = async (event) => {
  if (event.requestContext?.http?.method !== 'POST') {
    return response(405, { error: 'Method not allowed' });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch {
    return response(400, { error: 'Invalid JSON payload' });
  }

  if (!payload.name || !payload.email || !payload.message) {
    return response(400, { error: 'Name, email and message are required' });
  }
  if (payload.website) {
    return response(200, { ok: true });
  }

  const formType = payload.kind === 'registration' ? 'Register interest' : 'Contact enquiry';
  const subject = `NDMSTR ${formType}: ${payload.title ? `${payload.title} ` : ''}${payload.name}`;
  const rows = [
    field('Form', formType),
    field('Title', payload.title),
    field('Name', payload.name),
    field('Email', payload.email),
    field('Phone', payload.phone),
    field('Organisation / palace', payload.organisation),
    field('State', payload.state),
    field('Message', payload.message),
  ].join('');
  const text = [
    `NDMSTR ${formType}`,
    `Title: ${payload.title || 'Not provided'}`,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone || 'Not provided'}`,
    `Organisation / palace: ${payload.organisation || 'Not provided'}`,
    `State: ${payload.state || 'Not provided'}`,
    '',
    'Message:',
    payload.message,
  ].join('\n');

  await ses.send(new SendEmailCommand({
    FromEmailAddress: sender,
    Destination: { ToAddresses: recipients },
    ReplyToAddresses: [payload.email],
    Content: {
      Simple: {
        Subject: { Data: subject, Charset: 'UTF-8' },
        Body: {
          Text: { Data: text, Charset: 'UTF-8' },
          Html: {
            Data: `<div style="font-family:Arial,sans-serif;color:#102d22"><h2>${escapeHtml(subject)}</h2><table style="border-collapse:collapse">${rows}</table></div>`,
            Charset: 'UTF-8',
          },
        },
      },
    },
  }));

  return response(200, { ok: true });
};

function response(statusCode, body) {
  return {
    statusCode,
    headers: {
      'content-type': 'application/json',
      'access-control-allow-origin': process.env.ALLOWED_ORIGIN || '*',
      'access-control-allow-headers': 'content-type',
    },
    body: JSON.stringify(body),
  };
}
