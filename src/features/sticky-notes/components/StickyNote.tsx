import {
    stickyNoteColors,
    type StickyNote as IStickyModel,
    type StickyNoteColor,
} from '../../../modules/sticky-notes/domain/StickyNote';
import { useStickyNotes } from '../hooks/useStickyNotes';
import { useStickyNoteMovement } from '../hooks/useStickyNoteMovement';

interface StickyNoteProps {
    stickyNote: IStickyModel;
}

const colorNames = Object.keys(stickyNoteColors) as StickyNoteColor[];

export const StickyNote = (props: StickyNoteProps) => {
    const { changeStickyNote, commitStickyNote, deleteStickyNote } =
        useStickyNotes();
    const { handlePointerDown, handlePointerMove, handlePointerUp } =
        useStickyNoteMovement({
            stickyNote: props.stickyNote,
            onChange: changeStickyNote,
            onCommit: commitStickyNote,
        });

    const changeColor = () => {
        const currentColorIndex = colorNames.indexOf(props.stickyNote.color);
        const nextColor =
            colorNames[(currentColorIndex + 1) % colorNames.length];
        const nextStickyNote = {
            ...props.stickyNote,
            color: nextColor,
        };

        changeStickyNote(nextStickyNote);
        void commitStickyNote(nextStickyNote);
    };

    return (
        <article
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            style={{
                position: 'absolute',
                transform: `translate(${props.stickyNote.xPosition}px, ${props.stickyNote.yPosition}px)`,
                width: props.stickyNote.size,
                height: props.stickyNote.size,
                background: stickyNoteColors[props.stickyNote.color],
                padding: 12,
                boxSizing: 'border-box',
                cursor: 'grab',
                userSelect: 'none',
            }}
        >
            <button
                type="button"
                aria-label="Change note color"
                title="Change note color"
                onClick={changeColor}
            >
                🖌️
            </button>
            <button
                type="button"
                onClick={() => void deleteStickyNote(props.stickyNote.id)}
            >
                Delete
            </button>
            <textarea
                value={props.stickyNote.text}
                onChange={(event) =>
                    changeStickyNote({
                        ...props.stickyNote,
                        text: event.target.value,
                    })
                }
                onBlur={() => void commitStickyNote(props.stickyNote)}
                style={{
                    width: '100%',
                    height: 'calc(100% - 32px)',
                    marginTop: 8,
                    resize: 'none',
                }}
            />
        </article>
    );
};
