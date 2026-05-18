import type { StickyNote } from '../domain/StickyNote';
import type { StickyNotesApi } from '../domain/StickyNotesApi';

const STICKY_NOTES_STORAGE_KEY = 'sticky-notes';

export class stickyNotesApi implements StickyNotesApi {
    private saveStickyNotes(stickyNotes: StickyNote[]): void {
        localStorage.setItem(
            STICKY_NOTES_STORAGE_KEY,
            JSON.stringify(stickyNotes)
        );
    }

    async getStickyNotes(): Promise<StickyNote[]> {
        const cachedStickyNotes = localStorage.getItem(
            STICKY_NOTES_STORAGE_KEY
        );

        if (cachedStickyNotes)
            return JSON.parse(cachedStickyNotes) as StickyNote[];

        // TODO: implement API call
        // const response = await fetch('api/sticky-notes');
        // return response.json() as Promise<StickyNote[]>;
        return [];
    }

    async createStickyNote(stickyNote: StickyNote): Promise<void> {
        const stickyNotes = await this.getStickyNotes();

        this.saveStickyNotes([...stickyNotes, stickyNote]);
    }

    async updateStickyNote(stickyNote: StickyNote): Promise<void> {
        const stickyNotes = await this.getStickyNotes();

        this.saveStickyNotes(
            stickyNotes.map((currentStickyNote) =>
                currentStickyNote.id === stickyNote.id
                    ? stickyNote
                    : currentStickyNote
            )
        );
    }

    async syncStickyNotes(stickyNotes: StickyNote[]): Promise<void> {
        await new Promise<void>((resolve) => {
            window.setTimeout(resolve, 500); // simulate 500ms network delay
        });

        console.info('Synced sticky notes', stickyNotes);
    }

    async deleteStickyNote(id: string): Promise<void> {
        const stickyNotes = await this.getStickyNotes();

        this.saveStickyNotes(
            stickyNotes.filter((stickyNote) => stickyNote.id !== id)
        );
    }
}
