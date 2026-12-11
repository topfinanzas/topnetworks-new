/**
 * Delivers a message straight into a Google Workspace mailbox with the Gmail API
 * (`users.messages.insert`, scope `gmail.insert`). Nothing is sent over SMTP and no
 * secret is stored: the VM's service account (metadata server) signs a JWT as a
 * dedicated, role-less service account that has domain-wide delegation for the
 * single scope `gmail.insert`. That scope can only add messages to the target
 * mailbox; it cannot send mail to anyone.
 *
 * Server-only module.
 */

const METADATA_TOKEN_URL =
  "http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token";
const GMAIL_INSERT_SCOPE = "https://www.googleapis.com/auth/gmail.insert";
const OAUTH_TOKEN_URL = "https://oauth2.googleapis.com/token";

/** Non-secret configuration; env vars override the defaults. */
export const MAIL_CONFIG = {
  /** Service account with domain-wide delegation for gmail.insert (no IAM roles). */
  delegatedServiceAccount:
    process.env.CONTACT_MAILER_SA ??
    "web-contact-mailer@absolute-brook-452020-d5.iam.gserviceaccount.com",
  /** Mailbox that receives the contact-form messages. */
  inbox: process.env.CONTACT_INBOX ?? "top.admin@topnetworks.co",
};

export class MailDeliveryError extends Error {
  constructor(
    message: string,
    readonly step: "metadata" | "sign" | "token" | "insert",
    readonly status?: number,
  ) {
    super(message);
    this.name = "MailDeliveryError";
  }
}

async function failIfNotOk(res: Response, step: MailDeliveryError["step"]): Promise<void> {
  if (res.ok) return;
  const detail = (await res.text()).slice(0, 300);
  throw new MailDeliveryError(`${step} failed: HTTP ${res.status} ${detail}`, step, res.status);
}

/** Access token of the VM's own service account, from the metadata server. */
async function vmAccessToken(): Promise<string> {
  let res: Response;
  try {
    res = await fetch(METADATA_TOKEN_URL, {
      headers: { "Metadata-Flavor": "Google" },
      signal: AbortSignal.timeout(3000),
    });
  } catch (error: unknown) {
    throw new MailDeliveryError(`metadata server unreachable: ${String(error)}`, "metadata");
  }
  await failIfNotOk(res, "metadata");
  const body = (await res.json()) as { access_token: string };
  return body.access_token;
}

/** Access token for `inbox`, obtained through keyless domain-wide delegation. */
async function delegatedAccessToken(): Promise<string> {
  const vmToken = await vmAccessToken();
  const now = Math.floor(Date.now() / 1000);
  const claims = {
    iss: MAIL_CONFIG.delegatedServiceAccount,
    sub: MAIL_CONFIG.inbox,
    scope: GMAIL_INSERT_SCOPE,
    aud: OAUTH_TOKEN_URL,
    iat: now,
    exp: now + 600,
  };

  const signRes = await fetch(
    `https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${encodeURIComponent(
      MAIL_CONFIG.delegatedServiceAccount,
    )}:signJwt`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${vmToken}`, "Content-Type": "application/json" },
      body: JSON.stringify({ payload: JSON.stringify(claims) }),
      signal: AbortSignal.timeout(8000),
    },
  );
  await failIfNotOk(signRes, "sign");
  const { signedJwt } = (await signRes.json()) as { signedJwt: string };

  const tokenRes = await fetch(OAUTH_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: signedJwt,
    }),
    signal: AbortSignal.timeout(8000),
  });
  await failIfNotOk(tokenRes, "token");
  const { access_token } = (await tokenRes.json()) as { access_token: string };
  return access_token;
}

/** Strips CR/LF so user input can never inject extra headers. */
function headerSafe(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function encodeHeaderWord(value: string): string {
  return `=?UTF-8?B?${Buffer.from(headerSafe(value), "utf8").toString("base64")}?=`;
}

export interface InboxMessage {
  subject: string;
  text: string;
  /** Visitor's address, used as Reply-To so "Reply" answers them directly. */
  replyTo: string;
  replyToName: string;
}

/** Puts one message, marked unread, in the inbox. */
export async function deliverToInbox(message: InboxMessage): Promise<void> {
  const inbox = MAIL_CONFIG.inbox;
  const lines = [
    `From: ${encodeHeaderWord("Top Networks · Formulario web")} <${inbox}>`,
    `To: <${inbox}>`,
    `Reply-To: ${encodeHeaderWord(message.replyToName)} <${headerSafe(message.replyTo)}>`,
    `Subject: ${encodeHeaderWord(message.subject)}`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    Buffer.from(message.text, "utf8").toString("base64").replace(/.{76}/g, "$&\r\n"),
  ];
  const raw = Buffer.from(lines.join("\r\n"), "utf8").toString("base64url");

  const token = await delegatedAccessToken();
  const res = await fetch(
    "https://gmail.googleapis.com/gmail/v1/users/me/messages?internalDateSource=receivedTime",
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ raw, labelIds: ["INBOX", "UNREAD"] }),
      signal: AbortSignal.timeout(10000),
    },
  );
  await failIfNotOk(res, "insert");
}
