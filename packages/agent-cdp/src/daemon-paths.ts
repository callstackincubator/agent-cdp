import path from "node:path";

const STATE_DIR = path.join(process.env.HOME || process.env.USERPROFILE || "/tmp", ".agent-cdp");

const SOCKET_FILE_NAME = "daemon.sock";

// Windows named pipe for daemon IPC. Node/libuv cannot bind an AF_UNIX socket
// to a filesystem path on Windows (listen() fails with EACCES), so use a named pipe.
const SOCKET_PIPE_NAME = "\\\\.\\pipe\\agent-cdp-daemon";

function getDaemonInfoPath(): string {
  return path.join(STATE_DIR, "daemon.json");
}

function getSocketPath(): string {
  if (process.platform === "win32") {
    return SOCKET_PIPE_NAME;
  }
  return path.join(STATE_DIR, SOCKET_FILE_NAME);
}

export { getDaemonInfoPath, getSocketPath, STATE_DIR };
