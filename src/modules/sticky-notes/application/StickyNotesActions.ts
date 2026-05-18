import type { StickyNote } from '../domain/StickyNote';
import type { StickyNotesActions as IStickyNotesActions } from '../domain/StickyNotesActions';
import type { StickyNotesApi } from '../domain/StickyNotesApi';

export class StickyNotesActions implements IStickyNotesActions {
    private readonly stickyNotesApi: StickyNotesApi;

    constructor(stickyNotesApi: StickyNotesApi) {
        this.stickyNotesApi = stickyNotesApi;
    }

    getStickyNotes(): Promise<StickyNote[]> {
        return this.stickyNotesApi.getStickyNotes();
    }

    async createStickyNote(stickyNote: StickyNote): Promise<void> {
        await this.stickyNotesApi.createStickyNote(stickyNote);
    }

    async updateStickyNote(stickyNote: StickyNote): Promise<void> {
        await this.stickyNotesApi.updateStickyNote(stickyNote);
    }

    async deleteStickyNote(id: StickyNote['id']): Promise<void> {
        await this.stickyNotesApi.deleteStickyNote(id);
    }

    async syncStickyNotes(stickyNotes: StickyNote[]): Promise<void> {
        await this.stickyNotesApi.syncStickyNotes(stickyNotes);
    }
}
