import type { StickyNote } from '../domain/StickyNote';
import type { StickyNotesApi } from '../domain/StickyNotesApi';

export const createStickyNote = async (
    stickyNote: StickyNote,
    stickyNotesApi: StickyNotesApi
): Promise<StickyNote[]> => {
    const stickyNotes = await stickyNotesApi.getStickyNotes();
    const nextStickyNotes = [...stickyNotes, stickyNote];

    await stickyNotesApi.syncStickyNotes(nextStickyNotes);

    return nextStickyNotes;
};
