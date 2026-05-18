import { StickyNote } from './components/StickyNote';
import { StickyNotesProvider, useStickyNotes } from './hooks/useStickyNotes';

const StickyNotesBoard = () => {
    const { stickyNotes, createStickyNote } = useStickyNotes();

    return (
        <main>
            <header>
                <h1>Sticky notes</h1>
                <button type="button" onClick={createStickyNote}>
                    Create note
                </button>
            </header>

            <section
                aria-label="Sticky notes board"
                style={{
                    position: 'relative',
                    minHeight: 600,
                    border: '1px solid currentColor',
                    marginTop: 16,
                    overflow: 'hidden',
                }}
            >
                {stickyNotes.map((stickyNote) => (
                    <StickyNote key={stickyNote.id} stickyNote={stickyNote} />
                ))}
            </section>
        </main>
    );
};

export const StickyNotesPage = () => (
    <StickyNotesProvider>
        <StickyNotesBoard />
    </StickyNotesProvider>
);
