import {
  onDocumentCreated,
  onDocumentDeleted,
} from "firebase-functions/v2/firestore";
import * as logger from "firebase-functions/logger";
import { initializeApp } from "firebase-admin/app";
import { getStorage } from "firebase-admin/storage";

initializeApp();

export const onNoteCreated = onDocumentCreated("notes/{noteId}", async (event) => {
  const snapshot = event.data;
  if (!snapshot) return;

  const data = snapshot.data();
  logger.info("New note created", { noteId: event.params.noteId, title: data.title });

  await snapshot.ref.update({ titleLength: String(data.title ?? "").length });
});

export const onNoteDeleted = onDocumentDeleted("notes/{noteId}", async (event) => {
  const data = event.data?.data();
  const imagePath = data?.imagePath;
  if (!imagePath) return;

  try {
    await getStorage().bucket().file(imagePath).delete();
    logger.info("Image deleted", { imagePath });
  } catch (error) {
    logger.error("Failed to delete image", { imagePath, error });
  }
});