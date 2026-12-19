import {useEffect} from "react";
import {announceReady, useAccent, useAppKeyboard} from "../../controller/app/SyzygyApp.Controller";
import {useTab} from "../../controller/tabs/SyzygyTabs.Controller";
import {handleStagePointerDown} from "../../controller/panel/SyzygyPanel.Controller";
import SyzygyContextMenu from "../contextmenu/SyzygyContextMenu";
import SyzygyHomePage from "../home/SyzygyHomePage";
import SyzygyNavbar from "../navbar/SyzygyNavbar";
import SyzygySettingsPage from "../settings/SyzygySettingsPage";
import SyzygyTabBar from "../tabbar/SyzygyTabBar";
import SyzygyToast from "../toast/SyzygyToast";
import {cx} from "../../../common/utils/ClassHelper";
import styles from "./SyzygyApp.module.css";

export default function SyzygyApp() {
    const tab = useTab();
    useAccent();
    useAppKeyboard();
    useEffect(() => announceReady(), []);

    return (
        <div className={styles.stage} onPointerDown={handleStagePointerDown}>
            <div className={styles.panel} data-panel>
                <div className={styles.backdrop}/>
                <SyzygyTabBar/>
                <div className={styles.views}>
                    {/* Both pages stay mounted so the list keeps its scroll position and selection across tabs. */}
                    <section className={cx(styles.view, tab !== "settings" && styles.viewActive)} inert={tab === "settings"}>
                        <SyzygyNavbar/>
                        <SyzygyHomePage/>
                    </section>
                    <section className={cx(styles.view, tab === "settings" && styles.viewActive)} inert={tab !== "settings"}>
                        <SyzygySettingsPage/>
                    </section>
                    <SyzygyToast/>
                </div>
            </div>
            <SyzygyContextMenu/>
        </div>
    );
}
