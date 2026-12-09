# Blazed Telecom

![Blazed Telecom Promo](https://blazed.sirv.com/blazed.tel/promos/Facebook%20Post%20940x788%20px.png?w=600&h=600)

## Communication Without Limits.
**Blazed Telecom (blazed.tel)** is a developer-first communications platform (CPaaS), combined with a cloud-hosted business telephone system and a unified communications console.

Simply register a phone number (or port one in) through our online management portal, and you can begin to use our cloud Calling, SMS, Fax, Voicemail, Queues/Parking, Ring Groups/Follow Me, IVR, and management panel. We also have an API and custom workflows can be enabled to conditionally route traffic.

## Design System
![Design system](design-system.png)

## Local setup
Use Node.js 22 and npm. Run `npm install`, then `npm run dev`. Open http://localhost:3000. Copy `.env.example` to `.env.local` and fill in Firebase web app configuration to enable login. Enable Email/Password in Firebase Authentication and create a test user. Set the database URL if using RTDB.

## Firebase App Hosting
1. Create a Firebase project on the Blaze plan, register a web app and enable Authentication, Firestore and optionally Realtime Database.
2. Run `npm install` and `npm run build` locally. Commit the generated package-lock.json along with the source to a GitHub repository.
3. In Firebase Console > App Hosting, create a backend, connect the repository, select the branch and root directory `/`.
4. Add the five NEXT_PUBLIC_FIREBASE_* values from your web app configuration to apphosting.yaml under `env`, using `variable`, `value`, and `availability: [BUILD, RUNTIME]` for each. Omit database URL if unused. These are public client configuration, not carrier credentials.
5. Deploy and use App Hosting custom domain setup for blazed.tel. Follow the DNS records supplied by Firebase and add the domain to Firebase Auth authorized domains if needed.

## Production gaps
No server session verification, tenant authorization, carrier adapters, actual REST API, storage uploads, billing, voicemail playback, SIP/WebRTC, or Ably integration is implemented. The console is deliberately public and demo-only. Do not attach real customer data or carrier credentials until server authorization, abuse controls, verified webhooks, and production telecom infrastructure are implemented. Asterisk must run separately from App Hosting. Firebase rules are deny-by-default; do not deploy these rules over an existing production database without review.

## Routes
/ · /products/{voice,sms,fax,voicemail,pbx} · /developers · /login · /console and /console/{dialer,messages,fax,voicemail,numbers,extensions,routing,trunks,keys,webhooks,billing,settings}.

## Administrators
Service from the following providers is utiltized to register phone numbers, provide some voice functionality, provide SMS functionality, provide fax functionality, and more:
- [Flowroute](https://flowroute.com/)
- [Twilio](https://twilio.com/)
- [SignalWire](https://signalwire.com/)
