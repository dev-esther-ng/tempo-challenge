import type { StickyNotesApi } from '../domain/StickyNotesApi';
import type { StickyNotesStore } from '../domain/StickyNotesStore';
import { createStickyNote } from './createStickyNote';
import { deleteStickyNote } from './deleteStickyNote';
import { getStickyNotes } from './getStickyNotes';
import { syncStickyNotes } from './syncStickyNotes';
import { updateStickyNote } from './updateStickyNote';

export const stickyNotesStore = (
    stickyNotesApi: StickyNotesApi
): StickyNotesStore => ({
    state: {
        stickyNotes: [],
        updatingId: null,
    },
    actions: {
        getStickyNotes: () => getStickyNotes(stickyNotesApi),
        createStickyNote: (stickyNote) =>
            createStickyNote(stickyNote, stickyNotesApi),
        updateStickyNote: (stickyNote) =>
            updateStickyNote(stickyNote, stickyNotesApi),
        deleteStickyNote: (id) => deleteStickyNote(id, stickyNotesApi),
        syncStickyNotes: (stickyNotes) =>
            syncStickyNotes(stickyNotes, stickyNotesApi),
    },
});
