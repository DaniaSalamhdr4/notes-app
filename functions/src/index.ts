import { onDocumentCreated } from "firebase-functions/v2/firestore";
import * as logger from "firebase-functions/logger";

export const onNoteCreated = onDocumentCreated("notes/{noteId}", async (event) => {
  const snapshot = event.data;
  if (!snapshot) return;

  const data = snapshot.data();
  logger.info("New note created", { noteId: event.params.noteId, title: data.title });

  await snapshot.ref.update({ titleLength: String(data.title ?? "").length });
});