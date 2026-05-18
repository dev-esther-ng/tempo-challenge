import { StickyNote } from './components/StickyNote';
import { useStickyNotes } from './hooks/useStickyNotes';
import styles from './StickyNotesPage.module.css';

export const StickyNotesPage = () => {
    const {
        stickyNotes,
        createStickyNote,
        syncStickyNotes,
        trashZoneRef,
        isDraggingOverTrash,
    } = useStickyNotes();

    const handleSyncStickyNotes = async () => {
        await syncStickyNotes();
    };

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <h1>Sticky Notes</h1>
                <button type="button" onClick={createStickyNote}>
                    Create note
                </button>
                <button
                    type="button"
                    onClick={handleSyncStickyNotes}
                >
                    Sync notes
                </button>
            </header>

            <section
                aria-label="Sticky notes board"
                className={styles.board}
            >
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
