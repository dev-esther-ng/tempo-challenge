import type { StickyNote } from './StickyNote';

export interface StickyNotesStore {
    state: {
        stickyNotes: StickyNote[];
        updatingId: string | null;
    };
    actions: {
        getStickyNotes: () => Promise<StickyNote[]>;
        createStickyNote: (stickyNote: StickyNote) => Promise<StickyNote[]>;
        updateStickyNote: (stickyNote: StickyNote) => Promise<StickyNote[]>;
        deleteStickyNote: (id: StickyNote['id']) => Promise<StickyNote[]>;
        syncStickyNotes: (stickyNotes: StickyNote[]) => Promise<void>;
    };
}
