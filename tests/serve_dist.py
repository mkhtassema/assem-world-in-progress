"""Static server for the production build that behaves like the .htaccess in public/:
unknown paths fall back to index.html and the same security headers are sent.
Used by the test suite so the tests see what the hosting will serve."""
import http.server, os, re, socketserver, sys, threading

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
DIST = os.path.join(ROOT, 'dist')


def htaccess_headers():
    """Read `Header always set Name "value"` lines from public/.htaccess so tests use the real values."""
    out = {}
    with open(os.path.join(ROOT, 'public', '.htaccess'), encoding='utf-8') as f:
        for line in f:
            m = re.match(r'\s*Header always set (\S+) "(.*)"\s*$', line)
            if m:
                out[m.group(1)] = m.group(2)
    return out


HEADERS = htaccess_headers()


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=DIST, **k)

    def translate_path(self, path):
        p = super().translate_path(path)
        if os.path.exists(p) and not os.path.isdir(p):
            return p
        if os.path.isdir(p) and os.path.exists(os.path.join(p, 'index.html')):
            return p
        return os.path.join(DIST, 'index.html')  # same as the RewriteRule in .htaccess

    def end_headers(self):
        for k, v in HEADERS.items():
            self.send_header(k, v)
        super().end_headers()

    def log_message(self, *a):
        pass


def start(port=4190):
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', port), Handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


if __name__ == '__main__':
    start(int(sys.argv[1]) if len(sys.argv) > 1 else 4190)
    print('serving dist on http://127.0.0.1:4190 (Ctrl+C to stop)')
    threading.Event().wait()
