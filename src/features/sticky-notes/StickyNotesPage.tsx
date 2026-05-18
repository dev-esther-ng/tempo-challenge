import { StickyNote } from './components/StickyNote';
import { useStickyNotes } from './hooks/useStickyNotes';
import styles from './StickyNotesPage.module.css';

export const StickyNotesPage = () => {
    const { stickyNotes, createStickyNote } = useStickyNotes();

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <h1>Sticky Notes</h1>
                <button type="button" onClick={createStickyNote}>
                    Create note
                </button>
            </header>

            <section
                aria-label="Sticky notes board"
                className={styles.board}
            >
                {stickyNotes.map((stickyNote) => (
                    <StickyNote key={stickyNote.id} stickyNote={stickyNote} />
                ))}
            </section>
        </main>
    );
};
