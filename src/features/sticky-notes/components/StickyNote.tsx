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
        actions,
        trashZoneRef,
        setIsDraggingOverTrash,
    } = useStickyNotes();
    const { handlePointerDown, handlePointerMove, handlePointerUp } =
        useStickyNoteMovement({
            stickyNote: props.stickyNote,
            onChange: actions.changeStickyNote,
            onUpdate: actions.updateStickyNote,
            onDelete: actions.deleteStickyNote,
            trashZoneRef,
            onTrashHoverChange: setIsDraggingOverTrash,
        });
    const {
        handleResizePointerDown,
        handleResizePointerMove,
        handleResizePointerUp,
    } = useStickyNoteResize({
        stickyNote: props.stickyNote,
        onChange: actions.changeStickyNote,
        onUpdate: actions.updateStickyNote,
    });

    const changeColor = async () => {
        const currentColorIndex = colorNames.indexOf(props.stickyNote.color);
        const nextColor =
            colorNames[(currentColorIndex + 1) % colorNames.length];
        const nextStickyNote = {
            ...props.stickyNote,
            color: nextColor,
        };

        actions.changeStickyNote(nextStickyNote);
        await actions.updateStickyNote(nextStickyNote);
    };

    const updateCurrentStickyNote = async () => {
        await actions.updateStickyNote(props.stickyNote);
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
            </div>
            <textarea
                className={styles.textArea}
                value={props.stickyNote.text}
                onPointerDown={(event) => event.stopPropagation()}
                onChange={(event) =>
                    actions.changeStickyNote({
                        ...props.stickyNote,
                        text: event.target.value,
                    })
                }
                onBlur={updateCurrentStickyNote}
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
