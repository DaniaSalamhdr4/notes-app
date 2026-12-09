import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  where,
  deleteDoc,
  doc,
updateDoc,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { db, storage } from "@/lib/firebase";
export type Note = {
  id: string;
  uid: string;
  title: string;
  content: string;
  imageUrl?: string;
  imagePath?: string;
};

export async function addNote(
  uid: string,
  title: string,
  content: string,
  image?: File | null,
) {
  let imageUrl: string | undefined;
  let imagePath: string | undefined;

  if (image) {
    imagePath = `users/${uid}/notes/${crypto.randomUUID()}-${image.name}`;
    const storageRef = ref(storage, imagePath);
    await uploadBytes(storageRef, image);
    imageUrl = await getDownloadURL(storageRef);
  }

  await addDoc(collection(db, "notes"), {
    uid,
    title,
    content,
    ...(imageUrl && { imageUrl, imagePath }),
    createdAt: serverTimestamp(),
  });
}

export function subscribeToNotes(
  uid: string,
  callback: (notes: Note[]) => void,
) {
  const q = query(
    collection(db, "notes"),
    where("uid", "==", uid),
    orderBy("createdAt", "desc"),
  );

  return onSnapshot(q, (snapshot) => {
    const notes = snapshot.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Note, "id">),
    }));
    callback(notes);
  });
}

export async function deleteNote(id: string) {
  await deleteDoc(doc(db, "notes", id));
}

export async function updateNote(id: string, title: string, content: string) {
  await updateDoc(doc(db, "notes", id), { title, content });
}