import CondensedSharkCard from "../cards/CondensedSharkCard";
import { mediaSharks } from "../../utils/DataUtils";
import { clearFavorites } from "../../utils/FavoritesUtils";
import { buildClearAllConfirm } from "../../utils/ConfirmUtils";
import { useSavedSharkIds } from "../../hooks/useSavedSharkIds";
import { useConfirmModal } from "../../hooks/useConfirmModal";

import { SavedSharkIDs, CondensedGridProps } from "../../types/sharks";

function retrieveSharks(saved: SavedSharkIDs) {
    if (!saved || saved.size === 0) return [];

    // Build lookup map for fast retrieval: { sharkID -> sharkObject }
    const sharkMap = new Map(mediaSharks.map((shark) => [shark.id, shark]));

    // Convert set of saved IDs into shark objects, filtering out any missing
    return [...saved]
        .map((id) => sharkMap.get(id) || null)
        .filter((s): s is NonNullable<typeof s> => Boolean(s));
}

const CondensedGrid = ({ saved }: CondensedGridProps) => {
    const sharks = retrieveSharks(saved);
    console.log(sharks);

    return (
        <div className="condensed-shark-grid">
            {sharks.map((shark) => (
                <CondensedSharkCard key={shark.id} shark={shark} />
            ))}
        </div>
    );
};

function SavedSharks() {
    const saved = useSavedSharkIds();

    const { requestConfirm, confirmModal } = useConfirmModal();

    // Allow user to reset saved whale sharks
    const clearSaved = () =>
        requestConfirm(buildClearAllConfirm("saved whale sharks", clearFavorites));

    return (
        <div className="logbook-section saved-sharks">
            <div className="visited-saved-header">
                <h3>Saved Sharks</h3>
                <button onClick={clearSaved} className="btn btn-sm btn-secondary">
                    Clear All
                </button>
            </div>

            <div className="saved-grid">
                {saved.size > 0 ? <CondensedGrid saved={saved} /> : <p>No whale sharks saved</p>}
            </div>

            {confirmModal}
        </div>
    );
}

export default SavedSharks;
