from playwright.sync_api import sync_playwright
from pathlib import Path
import base64,json
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page()
 def serve(r):
  name=r.request.url.split('http://localhost/')[1]
  if not name:r.fulfill(content_type='text/html',body='<script src="render.js"></script>')
  else:r.fulfill(path=Path(name))
 p.route('http://localhost/**',serve)
 p.goto('http://localhost/')
 report=[]
 for scene in ['mine','main']:
  for w in [1280,1920,3840]:
   r=p.evaluate('([s,w])=>build(s,w)',[scene,w])
   print(r,flush=True)
   assert r['outside']==0 and r['max']<=3
   report.append(r)
   for key in ['base','logo','full']:
    if key=='base' and w!=3840:
     raw=p.evaluate("files.base.toDataURL().split(',')[1]")
     Path(f'output/{scene}-base-{w}.png').write_bytes(base64.b64decode(raw))
    ext='png' if key=='logo' or w==3840 else 'webp'
    blob=p.evaluate("([key,ext])=>files[key].toDataURL('image/'+ext,0.96).split(',')[1]",[key,ext])
    Path(f'output/{scene}-{key}-{w}.{ext}').write_bytes(base64.b64decode(blob))
 Path('layout.json').write_text(json.dumps(report,indent=2))
