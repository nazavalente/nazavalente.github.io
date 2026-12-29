import assert from "node:assert/strict";
import { initializeApp, deleteApp } from "firebase/app";
import {
  collection, connectFirestoreEmulator, doc, getCountFromServer, getDoc,
  getFirestore, serverTimestamp, setDoc, setLogLevel, updateDoc
} from "firebase/firestore";

const host = process.env.FIRESTORE_EMULATOR_HOST;
assert.match(host || "", /^(127\.0\.0\.1|localhost):\d+$/, "Use npm run test:rules with a local emulator");
const [hostname, port] = host.split(":");
const apps = [];
setLogLevel("error");

function client(name, claims) {
  const app = initializeApp({ projectId: "demo-portfolio" }, name);
  apps.push(app);
  const db = getFirestore(app);
  const options = claims ? { mockUserToken: { sub: name, ...claims } } : {};
  connectFirestoreEmulator(db, hostname, Number(port), options);
  return db;
}

const denied = (operation) => assert.rejects(operation, { code: "permission-denied" });
const guest = client("visitor");
const member = client("member", {});
const admin = client("owner", { admin: true });
const message = {
  name: "Test User", email: "test@example.org", subject: "Portfolio",
  message: "A sample message.", isRead: false, createdAt: serverTimestamp()
};

try {
  const project = "projects/test";
  await setDoc(doc(admin, project), { title: "Sample", order: 0 });
  assert.equal((await getDoc(doc(guest, project))).data().order, 0);
  await denied(setDoc(doc(member, project), { title: "Edit" }));
  await denied(setDoc(doc(guest, project), { title: "Edit" }));

  const inbox = collection(guest, "contactMessages");
  const entry = doc(inbox);
  await setDoc(entry, message);
  await denied(getDoc(entry));
  await denied(getDoc(doc(member, entry.path)));
  await denied(updateDoc(entry, { isRead: true }));
  await denied(getCountFromServer(collection(member, "contactMessages")));
  await updateDoc(doc(admin, entry.path), { isRead: true });
  assert.equal((await getDoc(doc(admin, entry.path))).data().isRead, true);
  assert.equal((await getCountFromServer(collection(admin, "contactMessages"))).data().count, 1);
  for (const invalid of [
    { name: "A" }, { email: "invalid" }, { subject: "Hi" }, { message: "too short" },
    { message: "x".repeat(5001) }, { createdAt: new Date(0) }, { isRead: true }, { extra: 1 }
  ]) {
    await denied(setDoc(doc(inbox), { ...message, ...invalid }));
  }
  console.log("Firestore emulator passed portfolio, inbox, message validation and admin checks.");
} finally {
  await Promise.all(apps.map((app) => deleteApp(app)));
}
