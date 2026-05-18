import { stickyNotesApi } from '../../modules/sticky-notes/infrastructure/stickyNotesApi';
import { StickyNotesProvider } from './hooks/useStickyNotes';
import { StickyNotesPage } from './StickyNotesPage';

export { StickyNotesPage } from './StickyNotesPage';

export default function StickyNotesFeature() {
    return (
        <StickyNotesProvider api={new stickyNotesApi()}>
            <StickyNotesPage />
        </StickyNotesProvider>
    );
}
