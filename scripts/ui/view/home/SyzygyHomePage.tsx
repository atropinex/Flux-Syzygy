import {useEffect, useMemo, useState} from "react";
import type {Project} from "../../../common/CommonInterface";
import {KIND_STYLES} from "../../../common/projects/SyzygyBadgeStyle";
import {isEngineKind} from "../../../common/projects/SyzygyContract";
import {handleListContextMenu} from "../../controller/contextmenu/SyzygyContextMenu.Controller";
import {finishRemoveGroup, useGroupState} from "../../controller/group/SyzygyGroup.Controller";
import {useGroupFilter, useSummary, useVisibleProjects} from "../../controller/list/SyzygyList.Controller";
import {
    finishRemoveProject, openProject, selectProject, useProjectState
} from "../../controller/project/SyzygyProject.Controller";
import SyzygyGroupChips from "./group/SyzygyGroupChips";
import SyzygyBubbleRow, {type BubbleItem} from "./bubbles/SyzygyBubbleRow";
import SyzygyProjectDetails from "./projectcard/SyzygyProjectDetails";
import cardStyles from "./projectcard/SyzygyProjectCard.module.css";
import styles from "./SyzygyHomePage.module.css";

/** Clicking the bubble in the middle opens the project in its engine editor, or else in its IDE. */
function activate(project: Project): void {
    if (!project.exists) return;
    if (isEngineKind(project.kind) && (project.engine || project.autoEditor)) void openProject(project, "engine");
    else if (project.ide) void openProject(project, "ide");
}

/** The projects as a row of bubbles with the selected one in the middle, and its details underneath. */
export default function SyzygyHomePage() {
    const {selectedId, leaving, query} = useProjectState();
    const {groups, leaving: leavingGroups} = useGroupState();
    const filter = useGroupFilter();
    const summary = useSummary();
    const visible = useVisibleProjects();

    // There is no row to slide out any more, so a removal is finished straight away.
    useEffect(() => leaving.forEach(finishRemoveProject), [leaving]);
    useEffect(() => leavingGroups.forEach(finishRemoveGroup), [leavingGroups]);

    const projects = useMemo(() => visible.filter((project) => !leaving.includes(project.id)), [visible, leaving]);
    const items = useMemo<BubbleItem[]>(() => projects.map((project) => ({
        key: project.id, label: project.name, color: KIND_STYLES[project.kind].color, missing: !project.exists
    })), [projects]);

    // One bubble is always in the middle.
    const found = projects.findIndex((project) => project.id === selectedId);
    useEffect(() => {
        if (found < 0 && projects.length > 0) selectProject(projects[0].id);
    }, [found, projects]);

    const index = Math.max(0, found);
    const selected = projects[index];
    const group = groups.find((item) => item.id === selected?.groupId);
    const kind = selected ? KIND_STYLES[selected.kind] : null;

    const [title, body] = summary.projects === 0
        ? ["No projects yet", "Add a Unity, Unreal, Cocos, Node or any other project folder to get started."]
        : ["No matches", "Try a different name or path, or another group."];

    return (
        <main className={styles.homeList} aria-label="Projects" onContextMenu={handleListContextMenu}>
            <SyzygyGroupChips/>

            {selected && kind ? (
                <>
                    <SyzygyBubbleRow
                        items={items}
                        selectedIndex={index}
                        listKey={`${filter ?? "all"}|${query}`}
                        onSelect={(next) => selectProject(projects[next]?.id ?? null)}
                        onActivate={(next) => projects[next] && activate(projects[next])}
                    />

                    <div className={styles.info}>
                        <h2 className={styles.infoName}>{selected.name}</h2>
                        <p className={styles.infoSub}>
                            {selected.requiredVersion ? `${kind.label} ${selected.requiredVersion}` : kind.label}
                            {group ? ` · ${group.name}` : ""}
                        </p>
                        <p className={styles.infoPath} title={selected.path}>{selected.path}</p>
                        {!selected.exists && <p className={styles.infoWarn}>Folder not found</p>}
                    </div>

                    <div className={styles.detailScroll}>
                        <RevealedDetails key={selected.id} project={selected}/>
                    </div>
                </>
            ) : (
                <div className={styles.homeEmpty}>
                    <strong>{title}</strong>
                    {body}
                </div>
            )}
        </main>
    );
}

/** The details fade up one after another each time a different project comes to the middle. */
function RevealedDetails({project}: { project: Project }) {
    const [shown, setShown] = useState(false);
    useEffect(() => {
        const frame = requestAnimationFrame(() => setShown(true));
        return () => cancelAnimationFrame(frame);
    }, []);
    return <div className={shown ? cardStyles.shown : undefined}><SyzygyProjectDetails project={project}/></div>;
}
