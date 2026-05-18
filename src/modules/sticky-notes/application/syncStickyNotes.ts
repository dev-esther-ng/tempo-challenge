import type { StickyNote } from '../domain/StickyNote';
import type { StickyNotesApi } from '../domain/StickyNotesApi';

export const syncStickyNotes = async (
    stickyNotes: StickyNote[],
    stickyNotesApi: StickyNotesApi
): Promise<void> => {
    await stickyNotesApi.syncStickyNotes(stickyNotes);
};
