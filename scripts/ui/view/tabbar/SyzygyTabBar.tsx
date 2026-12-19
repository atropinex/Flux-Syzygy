import type {CSSProperties, ReactNode} from "react";
import {goToTab, TABS, useTab, type Tab} from "../../controller/tabs/SyzygyTabs.Controller";
import {cx} from "../../../common/utils/ClassHelper";
import styles from "./SyzygyTabBar.module.css";

const icon = (children: ReactNode) => (
    <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);

const TAB_INFO: Record<Tab, { text: string; icon: ReactNode }> = {
    projects: {text: "Projects", icon: icon(<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>)},
    search: {text: "Search", icon: icon(<><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5"/></>)},
    settings: {text: "Settings", icon: icon(<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>)}
};

/** The tabs along the top of the panel. The line under the open one slides between them. */
export default function SyzygyTabBar() {
    const tab = useTab();
    return (
        <nav className={styles.tabbar} role="tablist">
            {TABS.map((id) => (
                <button key={id} role="tab" aria-selected={tab === id} data-tab={id}
                        className={cx(styles.tab, tab === id && styles.tabActive)} onClick={() => goToTab(id)}>
                    {TAB_INFO[id].icon}
                    {TAB_INFO[id].text}
                </button>
            ))}
            <span className={styles.tabIndicator} style={{"--index": TABS.indexOf(tab)} as CSSProperties}/>
        </nav>
    );
}
