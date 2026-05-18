import type { StickyNote as IStickyNote } from '../../modules/sticky-notes/domain/StickyNote';
import { StickyNote } from './components/StickyNote';
import { useStickyNotes } from './hooks/useStickyNotes';
import styles from './StickyNotesPage.module.css';

export const StickyNotesPage = () => {
    const {
        state: { stickyNotes, isDraggingOverTrash },
        actions,
        trashZoneRef,
    } = useStickyNotes();

    const handleSyncStickyNotes = async () => {
        await actions.syncStickyNotes(stickyNotes);
    };

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <h1>Sticky Notes</h1>
                <button
                    type="button"
                    onClick={() =>
                        actions.createStickyNote(createNewStickyNote())
                    }
                >
                    Create note
                </button>
                <button type="button" onClick={handleSyncStickyNotes}>
                    Sync notes
                </button>
            </header>

            <section aria-label="Sticky notes board" className={styles.board}>
                {stickyNotes.map((stickyNote) => (
                    <StickyNote key={stickyNote.id} stickyNote={stickyNote} />
                ))}
                <div
                    ref={trashZoneRef}
                    aria-label="Trash zone"
                    className={`${styles.trashZone} ${
                        isDraggingOverTrash ? styles.trashZoneActive : ''
                    }`}
                >
                    🗑️
                </div>
            </section>
        </main>
    );
};

const createNewStickyNote = (): IStickyNote => ({
    id: crypto.randomUUID(),
    text: 'Write something here...',
    xPosition: 0,
    yPosition: 0,
    size: 180,
    createdAt: new Date(),
    color: 'yellow',
});
