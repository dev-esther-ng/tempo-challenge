import type { StickyNote } from '../domain/StickyNote';
import type { StickyNotesApi } from '../domain/StickyNotesApi';

export const updateStickyNote = async (
    stickyNote: StickyNote,
    stickyNotesApi: StickyNotesApi
): Promise<StickyNote[]> => {
    const stickyNotes = await stickyNotesApi.getStickyNotes();
    const nextStickyNotes = stickyNotes.map((currentStickyNote) =>
        currentStickyNote.id === stickyNote.id ? stickyNote : currentStickyNote
    );

    await stickyNotesApi.syncStickyNotes(nextStickyNotes);

    return nextStickyNotes;
};
