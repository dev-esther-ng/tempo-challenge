import type { StickyNote } from '../domain/StickyNote';
import type { StickyNotesApi } from '../domain/StickyNotesApi';

export const deleteStickyNote = async (
    id: StickyNote['id'],
    stickyNotesApi: StickyNotesApi
): Promise<StickyNote[]> => {
    const stickyNotes = await stickyNotesApi.getStickyNotes();
    const nextStickyNotes = stickyNotes.filter(
        (stickyNote) => stickyNote.id !== id
    );

    await stickyNotesApi.syncStickyNotes(nextStickyNotes);

    return nextStickyNotes;
};
