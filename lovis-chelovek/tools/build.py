#!/usr/bin/env python3
"""Build the portable game from the same index and recording banks used on disk."""
import argparse
import base64
import re
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
NAME = "Lovis-Chelovek"
SCRIPT = re.compile(r'<script src="([^"]+)"></script>')
SHEET = re.compile(r'<link rel="stylesheet" href="([^"]+)">')
FONT = re.compile(r'url\((\.\./fonts/[^)]+\.woff2)\)')
BANK = re.compile(r"window\.LC\.recording\('(\w+)',\s*'([a-zA-Z0-9+/=]+)'\);")
LICENSES = ['js/lib/three.LICENSE.txt', 'fonts/OFL-shantell-sans.txt', 'fonts/OFL-rubik-spray-paint.txt']


def render():
    files = {}

    def add(name):
        path = (ROOT / name).resolve()
        name = path.relative_to(ROOT).as_posix()
        if name not in files:
            files[name] = path.read_bytes()
        return files[name]

    def read(name):
        return add(name).decode('utf-8')

    def font(match):
        data = add('css/' + match[1])
        if not data.startswith(b'wOF2'):
            raise ValueError(f'Bad font {match[1]}')
        return 'url(data:font/woff2;base64,' + base64.b64encode(data).decode('ascii') + ')'

    def sheet(match):
        return '<style>\n' + FONT.sub(font, read(match[1])) + '\n</style>'

    def script(match):
        js = read(match[1])
        if '</script' in js.lower():
            raise ValueError(f'Unescaped closing script in {match[1]}')
        return '<script>\n' + js + '\n</script>'

    def bank(role):
        name = f'audio/{role}.js'
        data = BANK.fullmatch(read(name).strip())
        if not data or data[1] != role:
            raise ValueError(f'Bad recording wrapper {name}')
        raw = base64.b64decode(data[2], validate=True)
        if len(raw) < 1000 or not (raw.startswith(b'ID3') or raw[0] == 255):
            raise ValueError(f'Bad MP3 {name}')
        return f'<script type="application/octet-stream" id="voice-{role}">{data[2]}</script>'

    add('README.md')
    assets = re.findall(r'^\s+(\w+): \{', read('audio/cues.js'), re.M)
    if len(set(assets)) != 14 or 'fx' not in assets:
        raise ValueError('Expected 13 recordings and the sound-effects bank')
    banks = '\n'.join(bank(role) for role in assets)
    notices = '\n'.join(read(name) for name in LICENSES)
    if '</script' in notices.lower():
        raise ValueError('Unexpected markup in license text')
    html = read('index.html')
    first = SCRIPT.search(html).start()
    html = html[:first] + banks + '\n' + html[first:]
    html = SHEET.sub(sheet, html)
    html = SCRIPT.sub(script, html)
    html = html.replace('</body>', '<script type="text/plain" id="licenses">\n' + notices + '\n</script>\n</body>')
    if '<script src=' in html or '<link rel="stylesheet"' in html or '../fonts/' in html:
        raise ValueError('Standalone page still has external assets')
    return files, html.encode('utf-8')


def build(output):
    files, html = render()
    output.mkdir(parents=True, exist_ok=True)
    standalone = output / (NAME + '.html')
    archive = output / (NAME + '.zip')
    standalone.write_bytes(html)
    # index.html is at the archive root for direct extraction or static hosting.
    with ZipFile(archive, 'w') as bundle:
        for name, data in sorted(files.items()):
            entry = ZipInfo(name, (2026, 12, 27, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            bundle.writestr(entry, data, compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(archive, 'r') as bundle:
        if bundle.testzip() or set(bundle.namelist()) != files.keys():
            raise ValueError('Archive verification failed')
        for name, expected in files.items():
            if bundle.read(name) != expected:
                raise ValueError(f'Content mismatch {name}')
    if standalone.read_bytes() != html:
        raise ValueError('Standalone page verification failed')
    print(f'{archive}  ({len(files)} files, {archive.stat().st_size:,} bytes)')
    print(f'{standalone}  ({len(html):,} bytes)')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path, help='Directory for the ZIP and single-file HTML')
    build(parser.parse_args().output.resolve())
