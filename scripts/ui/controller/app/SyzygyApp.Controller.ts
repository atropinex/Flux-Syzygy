import {useEffect} from "react";
import {KIND_STYLES} from "../../../common/projects/SyzygyBadgeStyle";
import {closeContextMenu, isContextMenuOpen} from "../contextmenu/SyzygyContextMenu.Controller";
import {loadIdes} from "../editor/SyzygyEditor.Controller";
import {loadGroups} from "../group/SyzygyGroup.Controller";
import {moveSelection, setEntranceEnabled} from "../list/SyzygyList.Controller";
import {hidePanel, initializePanel} from "../panel/SyzygyPanel.Controller";
import {loadProjects, projectStore, setQuery, useProjectState} from "../project/SyzygyProject.Controller";
import {loadSettings} from "../settings/SyzygySettings.Controller";
import {closeSettings, currentTab, goToTab, isSettingsOpen} from "../tabs/SyzygyTabs.Controller";
import {applyAccent, initializeTheme} from "../theme/SyzygyTheme.Controller";

/** Each time the panel opens, start with a clean slate: no menu, back on the Projects tab. */
function onPanelOpened(): void {
    closeContextMenu();
    goToTab("projects");
}

/** Loads everything the page shows. Runs once, before the first render. */
export async function loadAppData(): Promise<void> {
    // Settings and theme first, so the window never flashes the wrong colours or layout.
    const settings = await loadSettings();
    await initializeTheme(settings.themeId);

    setEntranceEnabled(settings.windowStyle !== "panel"); // opening the panel already slides the list in
    initializePanel(onPanelOpened);

    await Promise.all([loadIdes(), loadProjects(), loadGroups()]);
}

let announced = false;

/** Tells the main process the page is drawn, so it can show the window. */
export function announceReady(): void {
    if (announced) return;
    announced = true;
    void window.api.panelReady();
}

/** Tints the app with the selected project's engine colour (unless the theme pins its own accent). */
export function useAccent(): void {
    const {projects, selectedId} = useProjectState();
    const project = projects.find((item) => item.id === selectedId);
    const color = project ? KIND_STYLES[project.kind].color : null;

    useEffect(() => applyAccent(color), [color]);
}

/** Escape and the arrow keys. */
export function useAppKeyboard(): void {
    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            const target = event.target as HTMLElement;
            const inSearch = target.matches("[data-search]");
            const inField = Boolean(target.closest("input, select, textarea")) && !inSearch;

            if (event.key === "Escape") {
                if (isContextMenuOpen()) return; // the menu closes itself
                if (isSettingsOpen()) return closeSettings();
                if (inSearch && projectStore.get().query) return setQuery(""); // the first Escape clears the search
                if (currentTab() === "search") return goToTab("projects");
                if (inField) return;
                return hidePanel();
            }

            // Left and Right move the bubbles. Up and Down do too, and keep working while typing in the search box.
            const sideways = event.key === "ArrowRight" || event.key === "ArrowLeft";
            const vertical = event.key === "ArrowDown" || event.key === "ArrowUp";
            if ((vertical ? !inField : sideways && !target.closest("input, select, textarea")) && !isSettingsOpen() && !isContextMenuOpen()) {
                event.preventDefault();
                moveSelection(event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1);
            }
        };

        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, []);
}
