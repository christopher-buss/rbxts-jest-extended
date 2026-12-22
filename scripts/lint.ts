import type { Buffer } from "node:buffer";
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import process from "node:process";

interface HookInput {
	tool_input: {
		file_path: string;
	};
}

function isHookInput(value: unknown): value is HookInput {
	if (typeof value !== "object" || value === null || !("tool_input" in value)) {
		return false;
	}

	const { tool_input } = value;
	return typeof tool_input === "object" && tool_input !== null && "file_path" in tool_input;
}

// Synchronous stdin read
const input: unknown = JSON.parse(readFileSync(0, "utf-8"));

if (!isHookInput(input)) {
	throw new Error(`Unexpected hook input shape: ${JSON.stringify(input)}`);
}

const filePath = input.tool_input.file_path;

if (typeof filePath !== "string" || !/\.(ts|tsx)$/.test(filePath)) {
	process.exit(0);
}

const ERROR_REGEX = /error/i;

try {
	execSync(`pnpm exec isentinel-lint --eslint --no-agents --fix "${filePath}"`, {
		env: { ...process.env, ESLINT_IN_EDITOR: "true" },
		stdio: "pipe",
	});
} catch (err) {
	// eslint-disable-next-line ts/no-unsafe-type-assertion -- shape of an execSync failure
	const error = err as { message?: string; stderr?: Buffer; stdout?: Buffer };
	const stdout = error.stdout?.toString() ?? "";
	const stderr = error.stderr?.toString() ?? "";
	const message = error.message ?? "";

	let output = stdout;

	if (output === "") {
		output = stderr;
	}

	if (output === "") {
		output = message;
	}

	if (ERROR_REGEX.test(output)) {
		const maxErrors = 5;
		const allErrors = output.split("\n").filter((line) => ERROR_REGEX.test(line));
		const errorCount = allErrors.length;
		const errors = allErrors.slice(0, maxErrors).join("\n");
		const truncated = errorCount > maxErrors;

		const userMessage = `⚠️ Lint errors in ${filePath}:\n${errors}${truncated ? "\n..." : ""}`;
		const claudeMessage = `⚠️ Lint errors in ${filePath}:\n${errors}${truncated ? "\n(run lint to view more)" : ""}`;

		console.error(userMessage);
		console.log(
			JSON.stringify({
				hookSpecificOutput: {
					additionalContext: claudeMessage,
					hookEventName: "PostToolUse",
				},
				systemMessage: userMessage,
			}),
		);
		process.exit(0);
	}
}
