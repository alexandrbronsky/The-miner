from PIL import Image,ImageChops
from pathlib import Path
import json
for row in json.loads(Path('layout.json').read_text()):
 s,w=row['scene'],row['w']
 fn=lambda a,e:Path(f'output/{s}-{a}-{w}.{e}')
 ref=Image.open(f'cache/{s}{w}.png').convert('RGB')
 base=Image.open(fn('base','png')).convert('RGBA')
 logo=Image.open(fn('logo','png')).convert('RGBA')
 x,y,a,b=row['placement']
 assert logo.size==(a,b)
 assert base.size==(w,w*9//16)
 box=ImageChops.difference(ref,base.convert('RGB')).getbbox()
 assert box[0]>=x and box[1]>=y and box[2]<=x+a and box[3]<=y+b
 base.alpha_composite(logo,(x,y))
 peak=max(t[1] for t in ImageChops.difference(ref,base.convert('RGB')).getextrema())
 assert peak<=3
 print(s,w,'PNG max error per channel',peak,'outside changes 0')
 for path in Path('output').glob(f'{s}-*-{w}.*'):
  with Image.open(path) as im: im.load()
