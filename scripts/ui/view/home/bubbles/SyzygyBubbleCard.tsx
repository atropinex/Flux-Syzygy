import {memo, type CSSProperties} from "react";
import {cx} from "../../../../common/utils/ClassHelper";
import styles from "./SyzygyBubbleRow.module.css";

interface Props {
    index: number;
    itemKey: string;       // the project's id
    label: string;
    color: string;         // the project kind's colour
    missing: boolean;      // the folder no longer exists
    isSelected: boolean;
    entranceDelay: number; // bubbles further from the middle appear a little later
    register: (index: number, element: HTMLDivElement | null) => void;
    onClick: (index: number) => void;
}

/**
 * One bubble: a round disc in the project's colour with its initial, and the name over it when it is in the middle.
 * Where it sits, how big it is and how bright its ring glows are set by the row (see bubbleLayout.ts).
 */
export const SyzygyBubbleCard = memo(function SyzygyBubbleCard(
    {index, itemKey, label, color, missing, isSelected, entranceDelay, register, onClick}: Props
) {
    return (
        <div
            ref={(element) => register(index, element)}
            role="button"
            title={label}
            data-row
            data-row-type="project"
            data-row-id={itemKey}
            className={cx(styles.bubble, isSelected && styles.selected, missing && styles.missing)}
            style={{"--d": entranceDelay, "--kind": color} as CSSProperties}
            onClick={() => onClick(index)}
        >
            <div className={styles.bubbleArt}>
                <span className={styles.bubbleInitial}>{label.charAt(0).toUpperCase()}</span>
                <span className={styles.bubbleShade}/>
                <span className={styles.bubbleLabel}>{label}</span>
            </div>
        </div>
    );
});
