import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const serviceAccountKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

function getServiceAccount() {
  if (!serviceAccountKey) {
    return null;
  }

  const parsed = JSON.parse(serviceAccountKey) as Record<string, string>;
  if (parsed.private_key) {
    parsed.private_key = parsed.private_key.replace(/\\n/g, "\n");
  }

  return parsed;
}

const serviceAccount = getServiceAccount();

const adminApp = serviceAccount
  ? getApps().length
    ? getApps()[0]
    : initializeApp({ credential: cert(serviceAccount) })
  : null;

export const adminDb = adminApp ? getFirestore(adminApp) : null;
