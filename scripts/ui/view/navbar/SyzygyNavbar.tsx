import {useEffect} from "react";
import {createGroup} from "../../controller/group/SyzygyGroup.Controller";
import {useSummary} from "../../controller/list/SyzygyList.Controller";
import {addProject, setQuery, useProjectState} from "../../controller/project/SyzygyProject.Controller";
import {useTab} from "../../controller/tabs/SyzygyTabs.Controller";
import {cx} from "../../../common/utils/ClassHelper";
import controls from "../shared/SyzygyControls.module.css";
import styles from "./SyzygyNavbar.module.css";

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`;

/** The title row of the project list: the title and actions on the Projects tab, the search box on the Search tab. */
export default function SyzygyNavbar() {
    const {query} = useProjectState();
    const summary = useSummary();
    const tab = useTab();
    const count = plural(summary.projects, "project") + (summary.groups ? `, ${plural(summary.groups, "group")}` : "");

    useEffect(() => {
        if (tab === "search") document.querySelector<HTMLInputElement>("[data-search]")?.focus();
    }, [tab]);

    if (tab === "search") {
        return (
            <header className={styles.navbar}>
                <label className={styles.search}>
                    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                        <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8"/>
                        <path d="M13 13l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                    </svg>
                    <input
                        className={styles.searchInput}
                        data-search
                        type="search"
                        value={query}
                        placeholder="Search projects"
                        autoComplete="off"
                        aria-label="Search projects"
                        onChange={(event) => setQuery(event.target.value)}
                    />
                </label>
            </header>
        );
    }

    return (
        <header className={styles.navbar}>
            <div className={styles.brand}>
                <span className={styles.brandMark} aria-hidden="true"/>
                <div>
                    <h1 className={styles.brandName}>Projects</h1>
                    <p className={styles.brandCount}>{count}</p>
                </div>
            </div>
            <button className={controls.btn} onClick={() => void createGroup()}>New group</button>
            <button className={cx(controls.btn, controls.btnPrimary)} onClick={() => void addProject()}>Add project</button>
        </header>
    );
}
