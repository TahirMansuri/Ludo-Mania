# ऐप का आइकन बनाता है: पासा और हरी गोटी।  चलाएँ: python3 make_icon.py
from playwright.sync_api import sync_playwright
import os
ART = '''<defs><linearGradient id="t" x2="0" y2="1"><stop offset="0" stop-color="#fffdf4"/><stop offset="1" stop-color="#f1e0b8"/></linearGradient><radialGradient id="k" cx=".36" cy=".25" r=".9"><stop offset="0" stop-color="#6bd982"/><stop offset=".5" stop-color="#2a8f43"/><stop offset="1" stop-color="#155c28"/></radialGradient></defs>
<g transform="rotate(-10 48 58)" stroke="#4a1a0e" stroke-width="2.4"><rect x="27" y="37" width="42" height="42" rx="9.5" fill="url(#t)"/><g fill="#c8321f" stroke="none"><circle cx="38" cy="48" r="4.2"/><circle cx="58" cy="48" r="4.2"/><circle cx="38" cy="58" r="4.2"/><circle cx="58" cy="58" r="4.2"/><circle cx="38" cy="68" r="4.2"/><circle cx="58" cy="68" r="4.2"/></g></g>
<path d="M71 31a9.200 9.200 0 0 1 5 17c.6 9 3.400 15 8 20.500 1.500 1.800 1.500 6.500 1.500 8.500h-29c0-2 0-6.700 1.500-8.500 4.600-5.500 7.400-11.500 8-20.500A9.200 9.200 0 0 1 71 31z" fill="url(#k)" stroke="#4a1a0e" stroke-width="2.4" stroke-linejoin="round"/><path d="M66.500 37.500q1.500-3 4-3.200M69 53q-1 8-5 14" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>'''
BG = '<defs><linearGradient id="g" x2="0" y2="1"><stop offset="0" stop-color="#ffc23a"/><stop offset=".5" stop-color="#e0742a"/><stop offset="1" stop-color="#a3341f"/></linearGradient></defs>'
here = os.path.dirname(os.path.abspath(__file__))
with sync_playwright() as p:
  b = p.chromium.launch(); g = b.new_page()
  def shot(svg, n, path):
    os.makedirs(os.path.dirname(path), exist_ok=True); g.set_viewport_size({'width': n, 'height': n}); g.set_content(f'<body style="margin:0;background:none">{svg}</body>'); g.screenshot(path=path, omit_background=True)
  for d, k in (('mdpi', 1), ('hdpi', 1.5), ('xhdpi', 2), ('xxhdpi', 3), ('xxxhdpi', 4)):
    shot(f'<svg width="{108*k}" height="{108*k}" viewBox="0 0 108 108" style="display:block"><g transform="translate(54 54) scale(.86) translate(-54 -53)">{ART}</g></svg>', int(108 * k), f'{here}/res/mipmap-{d}/icon_fg.png')
    shot(f'<svg width="{48*k}" height="{48*k}" viewBox="14 14 80 80" style="display:block">{BG}<rect x="16" y="16" width="76" height="76" rx="18" fill="url(#g)"/>{ART}</svg>', int(48 * k), f'{here}/res/mipmap-{d}/icon.png')
  shot(f'<svg width="512" height="512" viewBox="14 14 80 80" style="display:block">{BG}<rect x="14" y="14" width="80" height="80" fill="url(#g)"/>{ART}</svg>', 512, f'{here}/store/icon-512.png')
  b.close()
