import type { StickyNote } from '../domain/StickyNote';
import type { StickyNotesApi } from '../domain/StickyNotesApi';

export const deleteStickyNote = async (
    id: StickyNote['id'],
    stickyNotesApi: StickyNotesApi
): Promise<void> => {
    await stickyNotesApi.deleteStickyNote(id);
};
