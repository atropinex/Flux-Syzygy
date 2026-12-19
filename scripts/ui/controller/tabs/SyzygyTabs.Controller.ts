import {createStore, useStore} from "../store/SyzygyStore.Controller";
import {setQuery} from "../project/SyzygyProject.Controller";

/** The three pages along the top of the panel, like the flyout's tab bar. */
export const TABS = ["projects", "search", "settings"] as const;
export type Tab = (typeof TABS)[number];

export const tabStore = createStore<Tab>("projects");

export const useTab = () => useStore(tabStore);
export const currentTab = () => tabStore.get();

export function goToTab(tab: Tab): void {
    if (tabStore.get() === tab) return;
    if (tabStore.get() === "search") setQuery(""); // the search only filters while its tab is open
    tabStore.set(tab);
}

export const openSettings = () => goToTab("settings");
export const closeSettings = () => goToTab("projects");
export const isSettingsOpen = () => tabStore.get() === "settings";
