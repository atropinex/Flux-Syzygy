import {useEffect, useRef} from "react";
import type {Group, Project} from "../../../../common/CommonInterface";
import {cx} from "../../../../common/utils/ClassHelper";
import {renameGroup, stopRename, useGroupState} from "../../../controller/group/SyzygyGroup.Controller";
import {setGroupFilter, useGroupFilter} from "../../../controller/list/SyzygyList.Controller";
import {useProjectState} from "../../../controller/project/SyzygyProject.Controller";
import styles from "./SyzygyGroupChips.module.css";

/** A row of chips under the title: All, then one per group. Click a group to show only its projects; right-click to manage it. */
export default function SyzygyGroupChips() {
    const {groups, renamingId} = useGroupState();
    const {projects} = useProjectState();
    const filter = useGroupFilter();

    if (groups.length === 0) return null;
    const countOf = (id: string) => projects.filter((project: Project) => project.groupId === id).length;

    return (
        <div className={styles.chips} role="tablist" aria-label="Groups">
            <button className={cx(styles.chip, filter === null && styles.active)} onClick={() => setGroupFilter(null)}>
                All <span className={styles.count}>{projects.length}</span>
            </button>
            {groups.map((group) => renamingId === group.id ? (
                <GroupNameInput key={group.id} group={group}/>
            ) : (
                <button key={group.id} data-row data-row-type="group" data-row-id={group.id}
                        className={cx(styles.chip, filter === group.id && styles.active)}
                        onClick={() => setGroupFilter(filter === group.id ? null : group.id)}>
                    {group.name} <span className={styles.count}>{countOf(group.id)}</span>
                </button>
            ))}
        </div>
    );
}

/** Enter or clicking away keeps the new name, Escape cancels. */
function GroupNameInput({group}: { group: Group }) {
    const ref = useRef<HTMLInputElement>(null);
    const finished = useRef(false);

    useEffect(() => {
        ref.current?.focus();
        ref.current?.select();
    }, []);

    const finish = (keep: boolean) => {
        if (finished.current) return;
        finished.current = true;

        const name = ref.current?.value.trim() ?? "";
        if (keep && name && name !== group.name) void renameGroup(group.id, name);
        stopRename();
    };

    return (
        <input
            ref={ref}
            className={styles.input}
            defaultValue={group.name}
            maxLength={40}
            aria-label="Group name"
            onBlur={() => finish(true)}
            onKeyDown={(event) => {
                event.stopPropagation();
                if (event.key === "Enter") finish(true);
                if (event.key === "Escape") finish(false);
            }}
        />
    );
}
