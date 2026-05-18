import type { StickyNotesActions } from '../domain/StickyNotesActions';
import type { StickyNotesApi } from '../domain/StickyNotesApi';
import { createStickyNote } from './createStickyNote';
import { deleteStickyNote } from './deleteStickyNote';
import { getStickyNotes } from './getStickyNotes';
import { syncStickyNotes } from './syncStickyNotes';
import { updateStickyNote } from './updateStickyNote';

export const createStickyNotesActions = (
    stickyNotesApi: StickyNotesApi
): StickyNotesActions => ({
    getStickyNotes: () => getStickyNotes(stickyNotesApi),
    createStickyNote: (stickyNote) =>
        createStickyNote(stickyNote, stickyNotesApi),
    updateStickyNote: (stickyNote) =>
        updateStickyNote(stickyNote, stickyNotesApi),
    deleteStickyNote: (id) => deleteStickyNote(id, stickyNotesApi),
    syncStickyNotes: (stickyNotes) =>
        syncStickyNotes(stickyNotes, stickyNotesApi),
});
