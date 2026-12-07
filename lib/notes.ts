import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

export async function addNote(uid: string, title: string, content: string) {
  await addDoc(collection(db, "notes"), {
    uid,
    title,
    content,
    createdAt: serverTimestamp(),
  });
}