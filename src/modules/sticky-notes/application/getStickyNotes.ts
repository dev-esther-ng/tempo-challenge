import type { StickyNote } from '../domain/StickyNote';
import type { StickyNotesApi } from '../domain/StickyNotesApi';

export const getStickyNotes = (
    stickyNotesApi: StickyNotesApi
): Promise<StickyNote[]> => {
    return stickyNotesApi.getStickyNotes();
};
