// Imports only the jest-diff modules we use. The package root also loads
// pretty-format, chalk and React shared code, which a standalone bundle cannot
// include.
import type { Diff } from "@rbxts-js/jest-diff/src/CleanupSemantic";
import { cleanupSemantic } from "@rbxts-js/jest-diff/src/CleanupSemantic";
import diffStrings from "@rbxts-js/jest-diff/src/DiffStrings";

export type { Diff } from "@rbxts-js/jest-diff/src/CleanupSemantic";
export { DIFF_DELETE, DIFF_EQUAL, DIFF_INSERT } from "@rbxts-js/jest-diff/src/CleanupSemantic";

/**
 * Compares two strings by character. Same as `diffStringsRaw` in the jest-diff
 * package root.
 *
 * @param a - The expected string.
 * @param b - The received string.
 * @param cleanup - Whether to merge small edits into readable parts.
 * @returns The diff operations from `a` to `b`.
 */
export function diffStringsRaw(a: string, b: string, cleanup: boolean): Array<Diff> {
	const diffs = diffStrings(a, b);
	if (cleanup) {
		cleanupSemantic(diffs);
	}

	return diffs;
}
