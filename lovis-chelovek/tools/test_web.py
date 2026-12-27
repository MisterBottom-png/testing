#!/usr/bin/env python3
"""Exercise real DOM, WebGL, AudioContext, saves and controls in a disposable browser."""
import argparse
import os
import shutil
import threading
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
NAME = 'Lovis-Chelovek'


class Local(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        if self.path == '/favicon.ico':
            self.send_response(204)
            self.end_headers()
        else:
            super().do_GET()


@contextmanager
def serve(folder):
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Local, directory=str(folder))) as http:
        t = threading.Thread(target=http.serve_forever, daemon=True)
        t.start()
        try:
            yield f'http://127.0.0.1:{http.server_port}'
        finally:
            http.shutdown()
            t.join()


# The game's ?test switch pauses requestAnimationFrame. Step the same movement,
# physics, clocks and scripted promises at 30 Hz, rendering at scene changes.
STEP = """() => {
  const G = LC.game;
  window.moveGame = async (sec, until = '') => {
    const dt = 1/30;
    for (let i=0; i<Math.round(sec/dt); i++) {
      if ((until && G.mode === until) || LC.ui.veil) break;
      LC.timeStep(dt);
      LC.tweenStep(dt);
      G.update(dt);
      LC.weather.update(dt, G.weatherId(), LC.expedition);
      G.cam().updateMatrixWorld();
      await Promise.resolve();
      await Promise.resolve();
    }
    return G.mode;
  };
  window.state = () => [G.mode, LC.st.caught, LC.st.money, LC.st.hour,
    LC.st.onHook?.rec.id, LC.st.onHook?.rec.sp, LC.st.best.depth];
}"""

AUDIT = """async () => {
  const snd = LC.snd;
  if (!snd.ready || snd.ctx.state !== 'running') throw Error('AudioContext did not start');
  let regions=0, banks=0, seconds=0;
  for (const [id, lines] of Object.entries(LC.cues)) {
    const b = await snd.preload(id);
    if (!b || b.duration < 1) throw Error('Cannot decode ' + id);
    banks++;
    seconds += b.duration;
    const pcm = b.getChannelData(0);
    for (const [label, [start, duration]] of Object.entries(lines)) {
      if (start < 0 || duration <= 0 || start + duration > b.duration + .02) throw Error(id + ' bounds ' + label);
      let peak=0;
      for(let i=Math.floor(start*b.sampleRate); i<Math.floor((start+duration)*b.sampleRate);i+=11)
        peak = Math.max(peak, Math.abs(pcm[i]));
      if (!(peak > .001)) throw Error(id + ' silent ' + label);
      regions++;
    }
  }
  return [banks, regions, Math.round(seconds)];
}"""


class Game:
    def __init__(self, browser, root, filename, touch, screenshots):
        self.errors = []
        self.url = root + '/' + filename
        self.touch = touch
        self.screenshots = screenshots
        self.size = (390, 844) if touch else (1180, 720)
        w, h = self.size
        self.ctx = browser.new_context(viewport={'width': w, 'height': h},
                                       is_mobile=touch, has_touch=touch,
                                       device_scale_factor=1, service_workers='block')
        self.p = page = self.ctx.new_page()
        page.add_init_script("""(() => {
          addEventListener('DOMContentLoaded', () => {
            const old = localStorage.getItem('lovis-chelovek-v1');
            window.dispatchEvent(new Event('pagehide'));
            window.sameDuringBoot = old === localStorage.getItem('lovis-chelovek-v1');
          }, {once: true});
        })();""")
        self.cdp = self.ctx.new_cdp_session(page)
        self.run = page.evaluate
        page.on('pageerror', lambda e: self.errors.append(str(e)))
        page.on('console', lambda m: self.errors.append(m.text) if m.type == 'error' else None)
        page.on('response', lambda r: self.errors.append(str(r.status) + ': ' + r.url)
                if r.status >= 400 else None)

        # Only the extracted archive or the one HTML document may serve files.
        def network(route):
            url = route.request.url
            local = url.startswith(root + '/') and (filename == 'index.html' or
                    url.split('?')[0] in (self.url, root + '/favicon.ico'))
            if local:
                route.continue_()
            else:
                self.errors.append('Unexpected request ' + url[:120])
                route.abort()
        page.route('**/*', network)

    def start(self):
        self.p.goto(self.url + '?test' + ('&low' if self.touch else ''))
        self.p.wait_for_function('window.LC?.ready', timeout=90000)
        assert self.run('window.sameDuringBoot === true'), 'Save changed while loading'
        self.run(STEP)
        self.hit('#title .go')
        self.advance(4)

    def close(self):
        self.ctx.close()
        if self.errors:
            raise AssertionError(self.errors[:6])

    def advance(self, sec, mode=''):
        result = self.run('([sec, mode]) => moveGame(sec, mode)', [sec, mode])
        if mode and result != mode:
            raise AssertionError(f'Expected {mode}, got {result}. Errors {self.errors[:4]}')
        return result

    def hit(self, selector):
        loc = self.p.locator(selector).first
        if self.touch:
            loc.tap(timeout=12000)
        else:
            loc.click(timeout=12000)

    def frame(self, name):
        self.run('() => {for(let i=0; i<10 && LC.studio.pump(); i++); LC.frame(1/60)}')
        if self.screenshots:
            prefix = 'touch-' if self.touch else 'desktop-'
            self.p.wait_for_timeout(350)
            self.p.screenshot(path=self.screenshots / (prefix + name + '.png'))

    def catch(self, expected=None, render=False):
        self.hit('#dock .go')
        self.advance(4, 'under')
        self.advance(1)
        if render:
            self.frame('dive')
        self.advance(35, 'bite')
        if self.touch:
            self.hit('#tap')
        else:
            self.p.keyboard.press('Space')
        self.advance(4, 'reel')
        sp, good = self.run('[LC.game.r.rec.sp,LC.game.r.good]')
        assert good and (sp == expected if expected else sp not in ('admiral', 'traffic', 'moon', 'tuesday'))
        self.advance(.35)
        if render:
            self.frame(sp + '-fight')
        hold, axis = False, 0
        arrows = {-1: 'ArrowLeft', 1: 'ArrowRight'}
        w, h = self.size
        for _ in range(260):
            prompt = self.run("""() => {
              if (LC.game.mode !== 'reel') return null;
              const g = LC.reel.guide(LC.game.r), q = LC.ui.rp.getBoundingClientRect();
              if (g.text !== LC.ui.rpq.t.textContent || q.left < -1 || q.right > innerWidth+1)
                throw Error('Missing or clipped prompt ' + g.text);
              return [g.hold, g.axis];
            }""")
            active, side = prompt or (False, 0)
            if self.touch and (active != hold or active and side != axis):
                kind = 'touchMove' if hold and active else 'touchStart' if active else 'touchEnd'
                point = {'x': int(w * (.5 + .31 * side)), 'y': int(h * .7), 'id': 1}
                self.cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [point] if active else []})
            if not self.touch:
                if axis and axis != side:
                    self.p.keyboard.up(arrows[axis])
                if side and side != axis:
                    self.p.keyboard.down(arrows[side])
                if hold != active:
                    (self.p.keyboard.down if active else self.p.keyboard.up)('Space')
            hold, axis = active, side
            if prompt is None:
                break
            self.advance(.2)
        self.advance(2, 'catch')
        self.advance(.6)
        assert self.run('LC.st.onHook?.rec.sp') == sp
        if render:
            self.frame(sp + '-land')
        return sp

    def decide(self, button):
        self.hit('#card .acts ' + button)
        self.advance(11)
        for _ in range(5):
            if not self.p.locator('.veil').count():
                break
            self.hit('.veil button')
            self.advance(1.25)
        assert self.run("LC.game.mode==='pier' && !LC.st.onHook")

    def ordinary(self):
        self.start()
        assert self.run("LC.game.mode==='pier' && LC.st.caught===0")
        self.frame('pier')
        assert self.run("""Array.from(document.querySelectorAll('#top img, #dock img'))
            .every(img=>img.src.length>200)""")
        sp = self.catch(render=True)
        if self.touch:
            self.p.set_viewport_size(dict(width=320, height=568))
            self.p.wait_for_function('LC.game.w===320')
            self.advance(.5)
            assert self.run("""() => {
              const box = sel=>document.querySelector(sel).getBoundingClientRect();
              const speech = box('#talk .say.who'), tip = box('#tip'), buttons = box('#card .acts');
              return speech.left>=0 && speech.right<=innerWidth && speech.top>=0 &&
                speech.bottom<tip.top && tip.bottom<=buttons.top && buttons.bottom<=innerHeight;
            }""")
            self.frame('small-card')
            self.p.set_viewport_size(dict(width=self.size[0], height=self.size[1]))
        before = self.run('state()')
        self.start()  # close on the catch card, then reload
        assert before == self.run('state()'), (before, self.run('state()'))
        self.decide('.sea')
        self.hit('[data-id=home]')
        self.advance(4)
        self.hit('#home button:nth-child(2)')
        self.hit('#home .stories')
        self.hit('[data-tale=key] button')
        self.advance(1)
        self.hit('#card .acts button:nth-child(2)')
        self.frame('story')
        self.hit('#card .acts .sea')
        self.hit('#card .acts .moss')
        assert self.run('LC.st.tales[0].cast[0].sp') == sp
        self.hit('#home .red')
        self.advance(3)
        self.catch()
        self.decide('.yellow')
        assert self.run('LC.st.caught===2 && LC.st.tank.length===1 && LC.st.bucket.length===1')
        self.hit('[data-id=radio]')
        self.hit('[data-signal=admiral]')
        assert self.run("LC.expedition==='admiral'")
        self.hit('[data-id=radio]')
        self.hit('[data-signal=admiral]')
        assert self.run('!LC.expedition')
        self.hit('[data-id=radio]')
        self.hit('.tabs button')
        assert self.run("""() => {
          const labels=Array.from(document.querySelectorAll('.frequency span'), n=>n.getBoundingClientRect());
          const pin=document.querySelector('.frequency .needle').getBoundingClientRect();
          return labels.length === 3 && labels.every((e,i)=>e.top >= pin.bottom &&
            (!i || e.left > labels[i-1].right+3));
        }""")
        self.hit('.air-actions button:nth-child(2)')
        assert self.run('LC.st.heard.length >= 2')
        self.hit('.sheet .x')
        self.hit('#top .ico')
        assert self.run('LC.snd.muted')
        self.hit('#top .ico')
        audio = self.run(AUDIT)
        assert audio[:2] == [14, 288], audio
        assert self.run('!!LC.readSave(LC.port.snapshot())')
        print('Two casts, reload, tank, story, radio and audio OK', self.size, sp, audio, flush=True)

    def mystery(self):
        # Grant only gear so that the four gates can be exercised quickly.
        # Every bite comes from a real cast and every clue needs a completed fight.
        self.run("""() => {
          Object.assign(LC.st.up,{line:4,reel:3,rod:4,sink:3});
          LC.game.dress(); LC.ui.badges();
        }""")
        for stage, name in enumerate(['admiral', 'traffic', 'moon', 'tuesday'], 1):
            if stage == 2 and self.touch:
                self.size = (568, 320)
                self.p.set_viewport_size({'width': 568, 'height': 320})
                self.p.wait_for_timeout(200)
            self.hit('[data-id=radio]')
            self.hit('.tabs button:nth-child(2)')
            self.hit('[data-wave=' + name + ']')
            self.hit('[data-signal=' + name + ']')
            self.catch(name, render=stage in (1, 4))
            assert self.run('LC.tide.stage()') == stage
            self.decide('.moss')
            print('Signal', self.size, name, 'OK', flush=True)
        assert self.run("""LC.st.flags.calendar && LC.st.released === 4 &&
          !LC.expedition && LC.st.heard.includes('r11') &&
          Array.from({length:100},()=>LC.roll(0)).every(r=>!LC.species[r.sp].legend) &&
          !LC.pickFriend(null,true)""")
        # Revisit the first clue after solving the case. Browsing the album
        # should not turn an ordinary next cast into a challenge.
        self.hit('[data-id=album]')
        self.hit('.pcard:has-text("Адмирал ванны")')
        self.hit('.page button:has-text("К приёмнику")')
        assert self.run("""document.querySelector('[data-wave=admiral]').getAttribute('aria-pressed') === 'true'
            && !!document.querySelector('[data-signal=admiral]') && !LC.expedition""")
        self.hit('.sheet .x')
        assert self.run("LC.game.mode==='pier' && !LC.expedition")
        self.run('for(let i=0;i<10 && !LC.tuesday();i++) LC.nextHour()')
        assert self.run('LC.tuesday() && LC.sellK() === 2')
        assert self.run('!!LC.readSave(LC.port.snapshot())')


def run(browser, root, filename, touch, args):
    game = Game(browser, root, filename, touch, args.screenshots)
    try:
        game.ordinary()
        if not args.quick:
            game.mystery()
    finally:
        game.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--release', type=Path, help='Directory created by tools/build.py')
    parser.add_argument('--chromium', default=os.getenv('CHROMIUM') or shutil.which('chromium'))
    parser.add_argument('--screenshots', type=Path)
    parser.add_argument('--quick', action='store_true', help='Skip the four longer fights')
    args = parser.parse_args()
    if args.screenshots:
        args.screenshots.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory() as tmp, sync_playwright() as pw:
        directory = ROOT
        if args.release:
            directory = Path(tmp)
            with ZipFile(args.release / (NAME + '.zip')) as z:
                assert z.testzip() is None
                z.extractall(directory)
            shutil.copyfile(args.release / (NAME + '.html'), directory / (NAME + '.html'))
        browser = pw.chromium.launch(executable_path=args.chromium, headless=True,
                                     args=['--enable-unsafe-swiftshader', '--disable-dev-shm-usage'])
        try:
            with serve(directory) as root:
                run(browser, root, 'index.html', False, args)
                run(browser, root, NAME + '.html' if args.release else 'index.html', True, args)
        finally:
            browser.close()


if __name__ == '__main__':
    main()
