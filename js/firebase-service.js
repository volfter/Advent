const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT.appspot.com',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID',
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