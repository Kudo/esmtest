#!/usr/bin/env node
import minimist from "minimist";
import { readFile } from "node:fs/promises";
import { basename } from "node:path";
import { buildGreeting } from "./lib/greeting";
const usage = `
Usage: esmtest [command] [options]

Commands:
  greet              Print a friendly greeting (default)

Options:
  --name <value>     Provide the name to greet
  -h, --help         Show this help output
  -v, --version      Show CLI version
`;
async function getPackageVersion() {
    const pkgUrl = new URL("../package.json", import.meta.url);
    const pkgJson = await readFile(pkgUrl, "utf8");
    const pkg = JSON.parse(pkgJson);
    return pkg.version ?? "0.0.0";
}
async function main(argv) {
    const parsed = minimist(argv, {
        alias: {
            h: "help",
            v: "version"
        },
        boolean: ["help", "version"],
        string: ["name"],
        default: {
            help: false,
            version: false
        }
    });
    if (parsed.version) {
        const version = await getPackageVersion();
        console.log(version);
        return;
    }
    if (parsed.help) {
        printUsage();
        return;
    }
    const command = parsed._[0] ?? "greet";
    switch (command) {
        case "greet": {
            const name = parsed.name ?? "";
            console.log(buildGreeting(name));
            break;
        }
        default: {
            console.error(`Unknown command: ${command}`);
            printUsage();
            process.exitCode = 1;
        }
    }
}
function printUsage() {
    const binName = basename(process.argv[1] ?? "esmtest");
    console.log(usage.replace(/esmtest/g, binName));
}
main(process.argv.slice(2)).catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
});
//# sourceMappingURL=index.js.map