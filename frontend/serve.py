#!/usr/bin/env python3
"""Tiny static dev server (no caching). Usage: python3 serve.py [port]

Listens on this computer only, on both 127.0.0.1 and ::1: Chrome and Edge try ::1 first for
"localhost", and on Windows a refused IPv6 connection costs ~300 ms on every new connection.
"""
import socket
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class Handler(SimpleHTTPRequestHandler):
    # On Windows, Python takes file types from the registry, and some installed software maps .js to
    # text/plain; browsers then refuse to run the page's modules and the site stays blank. Fixed here.
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".html": "text/html; charset=utf-8",
        ".js": "text/javascript; charset=utf-8",
        ".mjs": "text/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".json": "application/json; charset=utf-8",
        ".svg": "image/svg+xml",
        ".woff2": "font/woff2",
        ".woff": "font/woff",
        ".wasm": "application/wasm",
        ".jpg": "image/jpeg",
        ".png": "image/png",
        ".webp": "image/webp",
        ".ico": "image/x-icon",
    }
    # Keep connections open between requests (every response carries Content-Length), so the ~100
    # font slices don't each pay for a new connection. Idle connections close after 30 s.
    protocol_version = "HTTP/1.1"
    timeout = 30

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    # No line per request: on the Windows 10 console, clicking in the window (QuickEdit) pauses every
    # program that writes to it, which froze the whole site. Errors are still printed.
    def log_request(self, code="-", size="-"):
        pass


class Server(ThreadingHTTPServer):
    # The Chinese fonts come in ~100 small files that the browser requests at once; the default
    # backlog of 5 makes macOS reset some of those connections and the page loads half-broken.
    request_queue_size = 256
    daemon_threads = True
    # On Windows SO_REUSEADDR lets a second server take a port that is already in use.
    allow_reuse_address = sys.platform != "win32"


class Server6(Server):
    address_family = socket.AF_INET6

    def server_bind(self):
        try:
            self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 1)
        except (AttributeError, OSError):
            pass
        super().server_bind()


def quick_edit_off():
    """Windows console: clicking in the window starts a selection that pauses this program."""
    if sys.platform != "win32":
        return
    try:
        import ctypes
        kernel32 = ctypes.windll.kernel32
        handle = kernel32.GetStdHandle(-10)  # STD_INPUT_HANDLE
        mode = ctypes.c_uint()
        if kernel32.GetConsoleMode(handle, ctypes.byref(mode)):
            kernel32.SetConsoleMode(handle, (mode.value | 0x80) & ~0x40)  # EXTENDED_FLAGS, no QUICK_EDIT
    except Exception:
        pass


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 5173
    try:
        server = Server(("127.0.0.1", port), Handler)
    except OSError as err:
        print(
            f"Port {port} cannot be used ({err}). Another program may be using it, or Windows may have "
            f"reserved it (Hyper-V / WSL / Docker; see: netsh int ipv4 show excludedportrange protocol=tcp). "
            f"Change FRONTEND_PORT in config.env and try again.\n"
            f"端口 {port} 用不了（{err}）。可能被其他程序占用，或被 Windows 保留（Hyper-V / WSL / Docker）。"
            f"请在 config.env 里把 FRONTEND_PORT 改成别的端口后重试。",
            file=sys.stderr,
        )
        sys.exit(1)
    try:
        server6 = Server6(("::1", port), Handler)
        threading.Thread(target=server6.serve_forever, daemon=True).start()
    except OSError:
        server6 = None  # no IPv6 on this computer: 127.0.0.1 alone is fine
    quick_edit_off()
    print(f"Marea frontend: http://localhost:{port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
