const firebaseConfig = {
  apiKey: "AIzaSyDkrGag5Wrxqs1I1cK7XBCky6n2J6pGW4s",
  authDomain: "advent-87ca4.firebaseapp.com",
  projectId: "advent-87ca4",
  storageBucket: "advent-87ca4.firebasestorage.app",
  messagingSenderId: "137012624841",
  appId: "1:137012624841:web:f124f3880e5c4b97137c18",
  measurementId: "G-XLH34TXZ07"
};

const SDK_VERSION = '10.14.1';
const COLLECTION = 'calendars';
const EMPTY_STATE = { openedDays: [], lastOpenedDate: null };

export const isCloudSync = !Object.values(firebaseConfig).some((value) => value.startsWith('YOUR_'));

let sdkPromise = null;

function loadSdk() {
  if (!sdkPromise) {
    sdkPromise = Promise.all([
      import(`https://www.gstatic.com/firebasejs/${SDK_VERSION}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${SDK_VERSION}/firebase-firestore.js`),
    ]).then(([appModule, firestoreModule]) => {
      const app = appModule.initializeApp(firebaseConfig);
      return { db: firestoreModule.getFirestore(app), ...firestoreModule };
    });
  }
  return sdkPromise;
}

function normalize(data) {
  const days = Array.isArray(data?.openedDays)
    ? data.openedDays.filter((day) => Number.isInteger(day) && day >= 1 && day <= 31)
    : [];
  const last = typeof data?.lastOpenedDate === 'string' ? data.lastOpenedDate : null;
  return { openedDays: [...new Set(days)], lastOpenedDate: last };
}

const localKey = (key) => `december-forest:${key}`;

function readLocal(key) {
  try {
    return normalize(JSON.parse(localStorage.getItem(localKey(key))));
  } catch {
    return { ...EMPTY_STATE };
  }
}

function writeLocal(key, state) {
  localStorage.setItem(localKey(key), JSON.stringify(state));
}

export async function loadState(key) {
  if (!isCloudSync) return readLocal(key);

  const { db, doc, getDoc, setDoc } = await loadSdk();
  const ref = doc(db, COLLECTION, key);
  const snapshot = await getDoc(ref);

  if (snapshot.exists()) return normalize(snapshot.data());

  await setDoc(ref, { ...EMPTY_STATE });
  return { ...EMPTY_STATE };
}

export async function saveState(key, state) {
  const clean = normalize(state);
  if (!isCloudSync) {
    writeLocal(key, clean);
    return;
  }
  const { db, doc, setDoc } = await loadSdk();
  await setDoc(doc(db, COLLECTION, key), clean);
}

export async function resetState(key) {
  await saveState(key, { ...EMPTY_STATE });
}