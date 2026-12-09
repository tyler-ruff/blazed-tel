# Blazed Telecom
Next.js marketing site and public demonstration console. All telecom operations are simulated; no customer data is stored. Firebase email/password login is optional and does not authorize the demo console. Database rules deny all client access until tenant authorization is implemented.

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
