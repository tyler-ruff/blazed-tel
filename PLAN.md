I'd build **Blazed Telecom (blazed.tel)** as a developer-first communications platform (CPaaS), combined with a cloud-hosted business telephone system and a unified communications console.

The platform would be a product of Blazed Labs, combining the programmability of services like Twilio with the usability of a traditional business PBX.

## **1. Website and console prototype**

Below is an interactive front-end prototype of the proposed website and customer console, including navigation between the communication services.

iframe

The prototype uses a dark navy and orange visual identity, a public-facing product website, a developer center and a separate authenticated-console layout. The interactions are simulated rather than connected to live telecommunications services.

## **2. Technology stack**

I would use Next.js with TypeScript and shadcn/ui, keeping the application consistent with your other Firebase-hosted platforms.

| Technology                 | Purpose                                      |
| -------------------------- | -------------------------------------------- |
| Next.js App Router         | Website, console and server-side application |
| TypeScript                 | Application and API development              |
| Tailwind CSS               | Styling and responsive layouts               |
| shadcn/ui                  | Interface components                         |
| Firebase App Hosting       | Application hosting and deployment           |
| Firebase Authentication    | Customer authentication                      |
| Cloud Firestore            | Persistent application data                  |
| Firebase Realtime Database | Extension presence and transient state       |
| Firebase Cloud Storage     | Fax PDFs, recordings and voicemail audio     |
| Ably                       | Optional real-time event distribution        |
| Asterisk 22                | PBX and call processing                      |
| SIP.js                     | Browser-based WebRTC telephone               |
| Google Cloud Tasks         | Asynchronous communication jobs              |
| Google Secret Manager      | Carrier credentials and application secrets  |
| Zod                        | Schema and request validation                |
| TanStack Query             | Client-side data management                  |

Your existing Asterisk installation on `pbx.office.blazed.cc` could serve as the initial development telephony engine, rather than building a SIP and media processing system from scratch.&#x20;

## **3. System architecture**

Proposed architecture. Carrier REST API traffic can bypass Asterisk; SIP and media traffic are handled separately from the web application.

**Firebase App Hosting should be the control plane, not the telephony engine.** Asterisk and the associated media services should run on dedicated infrastructure capable of handling persistent SIP connections, RTP traffic and WebRTC sessions.

## **4. Product offerings**

**Programmable Voice**

Inbound and outbound calling, call recording, conferencing, text-to-speech, DTMF collection, interactive voice response, SIP connectivity and call-control APIs.

**Programmable SMS**

Two-way messaging, conversation history, delivery receipts, messaging webhooks, automated replies and messaging campaigns subject to carrier compliance.

**Programmable Fax**

PDF transmission, inbound fax reception, delivery confirmation, document storage, email forwarding and fax-to-webhook functionality.

**Programmable Voicemail**

Custom greetings, multiple mailboxes, audio playback, transcription, voicemail-to-email, retention policies and API-based mailbox management.

**Cloud PBX**

Extensions, SIP endpoints, ring groups, call queues, auto-attendants, call parking, paging, intercom, time-based routing, transfers and business telephone management.

## **5. Website sitemap**

I would divide the platform into four major sections: the marketing website, customer console, developer center and internal administration portal.

| URL                  | Purpose                    |
| -------------------- | -------------------------- |
| `blazed.tel`         | Public website             |
| `console.blazed.tel` | Customer console           |
| `api.blazed.tel`     | Public REST API            |
| `docs.blazed.tel`    | Developer documentation    |
| `status.blazed.tel`  | Service availability       |
| `admin.blazed.tel`   | Internal administration    |
| `sip.blazed.tel`     | SIP registrar and proxy    |
| `rtc.blazed.tel`     | Secure WebRTC signaling    |
| `media.blazed.tel`   | Media infrastructure       |
| `events.blazed.tel`  | Optional real-time gateway |
| `hooks.blazed.tel`   | Carrier webhook ingress    |

These are logical service boundaries. Initially, several of the HTTP subdomains could share the same Next.js application.

## **6. Customer console structure**

## **Blazed Telecom Console**

WORKSPACE

Overview

Phone dialer

Messages

Fax center

Voicemail

Contacts

COMMUNICATIONS

Call history

Phone numbers

Recordings

Analytics

CLOUD PBX

Extensions

Ring groups

Call queues

Call routing & IVR

Business hours

SIP trunks

Devices

DEVELOPERS

API keys

Webhooks

API explorer

Request logs

Real-time events

ORGANIZATION

Organization settings

Users & permissions

Billing

Usage

Security

Support

The dialer should be a persistent component in the console layout, allowing customers to navigate between pages without disconnecting active calls.

## **7. Project directory structure**

I recommend a monorepo so the website, API, provider adapters and telephony gateway can share TypeScript interfaces and validation schemas.

```
blazed-telecom/
├── apps/
│   ├── web/
│   │   ├── app/
│   │   │   ├── (marketing)/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── products/
│   │   │   │   ├── pricing/
│   │   │   │   └── about/
│   │   │   ├── (auth)/
│   │   │   │   ├── login/
│   │   │   │   ├── register/
│   │   │   │   └── onboarding/
│   │   │   ├── (console)/
│   │   │   │   └── console/
│   │   │   │       ├── page.tsx
│   │   │   │       ├── dialer/
│   │   │   │       ├── messages/
│   │   │   │       ├── fax/
│   │   │   │       ├── voicemail/
│   │   │   │       ├── numbers/
│   │   │   │       ├── pbx/
│   │   │   │       ├── developers/
│   │   │   │       ├── billing/
│   │   │   │       └── settings/
│   │   │   └── api/
│   │   │       ├── auth/
│   │   │       ├── v1/
│   │   │       └── webhooks/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── lib/
│   │   └── apphosting.yaml
│   ├── docs/
│   └── gateway/
├── packages/
│   ├── core/
│   ├── schemas/
│   ├── firebase/
│   ├── providers/
│   │   ├── twilio/
│   │   ├── flowroute/
│   │   ├── signalwire/
│   │   └── asterisk/
│   ├── realtime/
│   ├── sdk/
│   └── ui/
├── infrastructure/
│   ├── asterisk/
│   ├── firebase/
│   └── terraform/
├── firebase.json
├── firestore.rules
├── firestore.indexes.json
├── storage.rules
├── database.rules.json
└── package.json
```

## **8. Firebase database design**

Blazed Telecom should be designed as a **multi-tenant SaaS platform** from the beginning. Each customer belongs to an organization that owns its telephone numbers, communication records, extensions and billing account.

### **Cloud Firestore**

```
users/{userId}

organizations/{organizationId}
    members/{userId}
    numbers/{numberId}
    calls/{callId}
    conversations/{conversationId}
        messages/{messageId}
    faxes/{faxId}
    voicemails/{voicemailId}
    mailboxes/{mailboxId}
    recordings/{recordingId}
    contacts/{contactId}
    extensions/{extensionId}
    devices/{deviceId}
    trunks/{trunkId}
    ringGroups/{groupId}
    queues/{queueId}
    ivrs/{ivrId}
    routes/{routeId}
    schedules/{scheduleId}
    apiKeys/{keyId}
    webhooks/{webhookId}
    usage/{usageId}
    invoices/{invoiceId}
    auditLogs/{logId}

providerEvents/{eventId}
communicationJobs/{jobId}
```

### **Firebase Realtime Database**

```
presence/
    {organizationId}/
        {userId}/

extensions/
    {organizationId}/
        {extensionId}/

activeCalls/
    {organizationId}/
        {callId}/

queueState/
    {organizationId}/
        {queueId}/
```

### **Cloud Storage**

```
organizations/
    {organizationId}/
        faxes/
        recordings/
        voicemail/
        greetings/
        attachments/
        exports/
```

Firestore would remain the authoritative application database, while Realtime Database would handle temporary state that changes frequently.

## **9. Firebase versus Ably**

I would make Ably an optional component rather than a mandatory dependency initially.

| Feature                        | Firebase                    | Ably                                  |
| ------------------------------ | --------------------------- | ------------------------------------- |
| Authentication                 | Yes                         | Token-based authorization integration |
| Persistent application records | Yes                         | Not primary purpose                   |
| Extension presence             | Yes                         | Yes                                   |
| Live call status               | Yes                         | Yes                                   |
| Incoming call notifications    | Yes                         | Yes                                   |
| Pub/sub event distribution     | Supported through listeners | Specialized                           |
| SIP signaling                  | No                          | Not a SIP server                      |
| Voice media transport          | No                          | No                                    |
| Developer event subscriptions  | Custom implementation       | Well suited                           |

A potential Ably channel naming convention would be:

```
org:{orgId}:calls
org:{orgId}:messages
org:{orgId}:faxes
org:{orgId}:voicemail
org:{orgId}:presence
org:{orgId}:extension:{extensionId}
user:{userId}:notifications
```

The server would issue restricted Ably tokens based on Firebase authentication and organization membership.

For the initial release, Firebase Realtime Database should be sufficient. Ably becomes more attractive when offering real-time event subscriptions to external developers.

## **10. Unified carrier abstraction**

One of the most important architectural decisions is to prevent the Blazed Telecom API from being tightly coupled to any individual carrier.

Customers should call Blazed Telecom's API, while the platform determines which underlying carrier processes the request.

```
export interface TelecomProvider {
  readonly id: string;

  readonly capabilities: {
    voice: boolean;
    sms: boolean;
    fax: boolean;
    sip: boolean;
  };

  createCall?(request: CreateCallRequest):
    Promise<ProviderCall>;

  sendMessage?(request: SendMessageRequest):
    Promise<ProviderMessage>;

  sendFax?(request: SendFaxRequest):
    Promise<ProviderFax>;

  getCall?(id: string):
    Promise<ProviderCall>;

  terminateCall?(id: string):
    Promise<void>;
}
```

The gateway would maintain a provider registry and route requests according to number ownership, supported capabilities, configured carrier preferences, availability and cost.

This would allow Blazed Telecom to add or replace carriers without requiring customers to rewrite their applications.

## **11. Public REST API**

Base URL: `https://api.blazed.tel/v1`

| Method | Endpoint              | Description             |
| ------ | --------------------- | ----------------------- |
| POST   | `/calls`              | Initiate a call         |
| GET    | `/calls`              | List call records       |
| GET    | `/calls/:id`          | Retrieve call details   |
| POST   | `/calls/:id/hangup`   | Terminate a call        |
| POST   | `/calls/:id/transfer` | Transfer a call         |
| POST   | `/messages`           | Send an SMS             |
| GET    | `/messages`           | Retrieve messages       |
| POST   | `/faxes`              | Send a fax              |
| GET    | `/faxes/:id`          | Retrieve fax status     |
| GET    | `/voicemails`         | List voicemail messages |
| DELETE | `/voicemails/:id`     | Delete a voicemail      |
| GET    | `/numbers`            | List phone numbers      |
| POST   | `/numbers`            | Provision a number      |
| GET    | `/pbx/extensions`     | List extensions         |
| POST   | `/pbx/extensions`     | Create an extension     |
| POST   | `/pbx/queues`         | Create a call queue     |
| POST   | `/pbx/routes`         | Create a routing rule   |
| GET    | `/usage`              | Retrieve usage records  |
| POST   | `/webhooks`           | Register a webhook      |

### **Proposed JavaScript SDK**

Eventually, I would publish an official npm package named `@blazed/telecom`, subject to package name availability.

```
import { BlazedTelecom } from "@blazed/telecom";

const telecom = new BlazedTelecom({
  apiKey: process.env.BLAZED_TELECOM_API_KEY!,
});

await telecom.messages.send({
  from: "+16095550100",
  to: "+16095550101",
  body: "Hello from Blazed Telecom!",
});

await telecom.calls.create({
  from: "+16095550100",
  to: "+16095550101",
});

await telecom.faxes.send({
  from: "+16095550100",
  to: "+16095550102",
  documentUrl: "https://example.com/document.pdf",
});
```

### **Programmable call instructions**

Blazed Telecom could also introduce its own JSON-based call-control language.

```
{
  "version": "1.0",
  "actions": [
    {
      "type": "speak",
      "text": "Thank you for calling Blazed Labs."
    },
    {
      "type": "gather",
      "digits": 1,
      "timeout": 10,
      "routes": {
        "1": {
          "type": "dial",
          "extension": "100"
        },
        "2": {
          "type": "queue",
          "queueId": "support"
        },
        "3": {
          "type": "voicemail",
          "mailboxId": "general"
        }
      }
    }
  ]
}
```

The gateway would interpret these instructions and execute them through Asterisk ARI or the appropriate carrier API.

## **12. Security architecture**

The platform should implement the following security measures before accepting production customers:

- Firebase Authentication with server-side session verification and MFA support.
- Organization-level role-based access control.
- Hashed, scoped and revocable developer API keys.
- Signed webhook verification and replay protection.
- Idempotency keys for communication requests.
- SIP TLS, SRTP and secure WebRTC signaling.
- Private Asterisk management interfaces.
- Per-organization spending limits and toll fraud prevention.
- Rate limiting and abuse detection.
- Immutable or tamper-resistant audit logging.
- Configurable recording and voicemail retention policies.
- Carrier credentials stored exclusively on the server.

Public access to Asterisk ARI or AMI should never be required by the customer console.

## **13. Branding**

# **blazed telecom**

A BLAZED LABS COMPANY

# **Communication. Without limits.**

Programmable communications. Connected infrastructure.

\#F4602C

Blazed Orange

\#090D15

Midnight

\#151E2B

Slate

\#E8EDF6

Cloud

| Brand property   | Proposed value                 |
| ---------------- | ------------------------------ |
| Brand name       | Blazed Telecom                 |
| Parent company   | Blazed Labs LLC                |
| Domain           | blazed.tel                     |
| Tagline          | Communication. Without limits. |
| Product category | CPaaS / UCaaS                  |
| Primary font     | Geist                          |
| Monospace font   | Geist Mono                     |
| Visual style     | Industrial, technical, modern  |
| Theme            | Dark and light modes           |

## **14. Development roadmap**

1. **Phase 1 — Platform foundation**

   Next.js, Firebase App Hosting, authentication, organizations, permissions, marketing website and console layout.
2. **Phase 2 — Messaging**

   Phone number management, carrier adapters, programmable SMS, messaging console and inbound webhooks.
3. **Phase 3 — Voice**

   Asterisk integration, SIP trunks, WebRTC dialer, call history, programmable voice and call recording.
4. **Phase 4 — Fax and voicemail**

   PDF transmission, inbound documents, mailbox management, audio playback and storage integration.
5. **Phase 5 — Cloud PBX**

   Extensions, IVRs, queues, ring groups, device provisioning and visual call routing.
6. **Phase 6 — Developer platform**

   Public API, developer credentials, SDK, webhook subscriptions, documentation and API explorer.
7. **Phase 7 — Commercial launch**

   Billing, metered usage, carrier redundancy, compliance, monitoring, customer support and production infrastructure.

## **15. Telecommunications compliance**

Because Blazed Telecom is intended to become a telecommunications provider rather than simply an internal telephone system, its commercial launch will require additional consideration of:

- E911 emergency calling.
- A2P 10DLC messaging registration.
- Toll-free messaging verification.
- STIR/SHAKEN caller authentication.
- Robocall mitigation obligations.
- Telephone number porting.
- Call recording consent laws.
- Telecommunications taxes and regulatory fees.
- FCC registration and reporting requirements, where applicable.
- Carrier resale agreements.

The precise obligations depend on whether Blazed Telecom operates as a software platform, telecommunications reseller or interconnected VoIP provider.

**Implementation status and design decisions:** The website above is an interactive prototype, not a deployed Next.js application. No Firebase project, carrier account or live PBX has been modified. I selected Next.js, shadcn/ui, a multi-tenant architecture, a proposed brand palette and a carrier-independent API without explicit guidance on those details. Carrier capabilities, commercial agreements and regulatory requirements will need verification before production deployment.

I would prioritize building the Firebase application foundation and unified console first, then integrate the existing Asterisk server and carrier accounts incrementally. This gives Blazed Telecom its own platform identity and infrastructure rather than making it merely a front end for Twilio.