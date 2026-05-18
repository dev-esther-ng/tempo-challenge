import type { StickyNote } from '../domain/StickyNote';
import type { StickyNotesApi } from '../domain/StickyNotesApi';

export const createStickyNote = async (
    stickyNote: StickyNote,
    stickyNotesApi: StickyNotesApi
): Promise<void> => {
    await stickyNotesApi.createStickyNote(stickyNote);
};
