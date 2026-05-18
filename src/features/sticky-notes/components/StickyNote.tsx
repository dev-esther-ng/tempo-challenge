import {
    stickyNoteColors,
    type StickyNote as IStickyModel,
    type StickyNoteColor,
} from '../../../modules/sticky-notes/domain/StickyNote';
import { useStickyNotes } from '../hooks/useStickyNotes';
import { useStickyNoteMovement } from '../hooks/useStickyNoteMovement';
import { useStickyNoteResize } from '../hooks/useStickyNoteResize';
import styles from './StickyNote.module.css';

interface StickyNoteProps {
    stickyNote: IStickyModel;
}

const colorNames = Object.keys(stickyNoteColors) as StickyNoteColor[];

export const StickyNote = (props: StickyNoteProps) => {
    const {
        changeStickyNote,
        commitStickyNote,
        deleteStickyNote,
        trashZoneRef,
        setIsDraggingOverTrash,
    } = useStickyNotes();
    const { handlePointerDown, handlePointerMove, handlePointerUp } =
        useStickyNoteMovement({
            stickyNote: props.stickyNote,
            onChange: changeStickyNote,
            onCommit: commitStickyNote,
            onDelete: deleteStickyNote,
            trashZoneRef,
            onTrashHoverChange: setIsDraggingOverTrash,
        });
    const {
        handleResizePointerDown,
        handleResizePointerMove,
        handleResizePointerUp,
    } = useStickyNoteResize({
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
            className={styles.note}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            style={{
                transform: `translate(${props.stickyNote.xPosition}px, ${props.stickyNote.yPosition}px)`,
                width: props.stickyNote.size,
                height: props.stickyNote.size,
                backgroundColor: stickyNoteColors[props.stickyNote.color],
            }}
        >
            <div className={styles.actions}>
                <button
                    type="button"
                    aria-label="Change note color"
                    title="Change note color"
                    onPointerDown={(event) => event.stopPropagation()}
                    onClick={changeColor}
                >
                    🖌️
                </button>
                <button
                    type="button"
                    onPointerDown={(event) => event.stopPropagation()}
                    onClick={() => void deleteStickyNote(props.stickyNote.id)}
                >
                    Delete
                </button>
            </div>
            <textarea
                className={styles.textArea}
                value={props.stickyNote.text}
                onPointerDown={(event) => event.stopPropagation()}
                onChange={(event) =>
                    changeStickyNote({
                        ...props.stickyNote,
                        text: event.target.value,
                    })
                }
                onBlur={() => void commitStickyNote(props.stickyNote)}
                style={{
                    backgroundColor: stickyNoteColors[props.stickyNote.color],
                }}
            />
            <div
                aria-label="Resize note"
                className={styles.resizeHandle}
                onPointerDown={handleResizePointerDown}
                onPointerMove={handleResizePointerMove}
                onPointerUp={handleResizePointerUp}
                role="separator"
            />
        </article>
    );
};
