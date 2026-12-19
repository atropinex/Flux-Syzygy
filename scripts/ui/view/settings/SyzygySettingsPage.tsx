import {closeSettings} from "../../controller/tabs/SyzygyTabs.Controller";
import controls from "../shared/SyzygyControls.module.css";
import SyzygyEngineSection from "./SyzygyEngineSection";
import SyzygyIdeSection from "./SyzygyIdeSection";
import SyzygyThemeSection from "./SyzygyThemeSection";
import SyzygyWindowSection from "./SyzygyWindowSection";
import styles from "./SyzygySettingsPage.module.css";

/** The Settings tab. */
export default function SyzygySettingsPage() {
    return (
        <div className={styles.settingsPage} aria-label="Settings">
            <div className={styles.settingsHead}>
                <h2 className={styles.settingsTitle}>Settings</h2>
                <button className={controls.btn} onClick={closeSettings}>Done</button>
            </div>

            <div className={styles.settingsBody}>
                <SyzygyThemeSection/>
                <SyzygyWindowSection/>
                <SyzygyEngineSection/>
                <SyzygyIdeSection/>
            </div>
        </div>
    );
}
