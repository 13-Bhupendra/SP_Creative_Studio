const net = require("node:net");
const { spawn } = require("node:child_process");
const path = require("node:path");

const firstPort = Number.parseInt(process.env.PORT || "3000", 10);
const lastPort = Math.min(firstPort + 100, 65535);

function isPortAvailable(port) {
    return new Promise((resolve, reject) => {
        const server = net.createServer();
        server.once("error", (error) => {
            if (error.code === "EADDRINUSE") {
                resolve(false);
            } else {
                reject(error);
            }
        });
        server.listen(port, "0.0.0.0", () => {
            server.close((error) => (error ? reject(error) : resolve(true)));
        });
    });
}

async function findAvailablePort() {
    for (let port = firstPort; port <= lastPort; port += 1) {
        if (await isPortAvailable(port)) return port;
    }
    throw new Error(`No available development port found between ${firstPort} and ${lastPort}.`);
}

async function start() {
    if (!Number.isInteger(firstPort) || firstPort < 1 || firstPort > 65535) {
        throw new Error(`Invalid PORT value: ${process.env.PORT}`);
    }

    const port = await findAvailablePort();
    const child = spawn(
        process.platform === "win32" ? "npm.cmd" : "npm",
        ["run", "start"],
        {
            cwd: __dirname,
            env: { ...process.env, PORT: String(port) },
            shell: process.platform === "win32",
            stdio: "inherit",
        },
    );

    process.on("SIGINT", () => child.kill("SIGINT"));
    process.on("SIGTERM", () => child.kill("SIGTERM"));

    const exitCode = await new Promise((resolve, reject) => {
        child.once("error", reject);
        child.once("exit", (code, signal) => resolve(signal ? 1 : code ?? 1));
    });
    process.exitCode = exitCode;
}

start().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
