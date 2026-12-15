"""Build the stage 016 B UI demo from the original approved 015.5 HTML and selected 016 concept PNG. Requires Pillow."""
from pathlib import Path
from PIL import Image, ImageDraw
import base64, io, sys
base, concept, output = map(Path, sys.argv[1:4])
im=Image.open(concept).convert('RGBA')
# Polygon around the reward plaque only; coordinates in the 1648 x 928 reference view.
points=[(456,359),(493,313),(538,306),(583,275),(602,273),(630,280),(659,251),(746,251),(788,228),(825,218),(864,228),(905,250),(988,251),(1017,279),(1053,273),(1112,306),(1150,313),(1192,359),(1192,445),(1213,473),(1192,502),(1192,604),(1171,622),(1163,655),(1162,708),(1113,734),(1060,743),(1030,756),(859,755),(825,781),(792,755),(620,755),(587,743),(535,735),(486,709),(486,655),(479,621),(456,605),(456,500),(435,473),(456,444)]
poly=[(round(x*im.width/1648),round(y*im.height/928)) for x,y in points]
mask=Image.new('L',im.size); ImageDraw.Draw(mask).polygon(poly,fill=255); im.putalpha(mask); im=im.crop(mask.getbbox()); buf=io.BytesIO(); im.save(buf,format='PNG'); art=base64.b64encode(buf.getvalue()).decode()
s=base.read_text(); s=s.replace('THE MINER — 015.5','THE MINER — 016 B')
css='''
.reward-total{position:absolute;left:64.7%;top:88.5%;width:9%;height:4.1%;display:grid;place-items:center;background:radial-gradient(ellipse,#271b10,#160f09 75%);color:#ffe7ab;font:bold 1.55cqw Arial,sans-serif;z-index:4;border-radius:4px}.reward-total[hidden]{display:none}.bonus-result{position:absolute;inset:0;z-index:20;display:grid;place-items:center;background:#08050355;isolation:isolate}.bonus-result[hidden]{display:none}.reward-plaque{position:absolute;left:26.4%;top:23.5%;width:47.2%;height:60.65%;filter:drop-shadow(0 .6cqw 1cqw #0009)}.reward-plaque img{width:100%;height:100%;display:block;pointer-events:none}.reward-continue{position:absolute;left:22%;top:72%;width:56%;height:20%;border:0;background:transparent;border-radius:.8cqw;cursor:pointer;touch-action:manipulation}.reward-continue:focus-visible,.reward-continue:hover{outline:2px solid #fff2b0;outline-offset:2px}.reward-continue:active{background:#ffffff24}.sr-only{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.bonus-result:not([hidden]) .reward-plaque{animation:appear .24s ease-out both}@keyframes appear{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:scale(1)}}@media(prefers-reduced-motion:reduce){.reward-plaque{animation:none!important}}
'''
s=s.replace('</style>',css+'</style>',1)
markup='''<div class="reward-total" id="rewardTotal" hidden>1,250.00</div><div class="bonus-result" id="bonusResult" hidden><section class="reward-plaque" role="dialog" aria-modal="true" aria-labelledby="rewardTitle"><h2 class="sr-only" id="rewardTitle">Bonus complete</h2><p class="sr-only">12 free spins finished. Total win: 1,250.00 demo credits.</p><img alt="" src="data:image/png;base64,'''+art+'''"><button class="reward-continue" id="rewardContinue" aria-label="Continue"></button></section></div>'''
s=s.replace('</div></div><dialog class="settings"',markup+'</div></div><dialog class="settings"',1)
s=s.replace('<button id="reset">Сбросить</button>','<button id="reset">Сбросить</button><button id="showReward">Показать итог бонуса</button>')
js='''
const reward=$('bonusResult'), rewardContinue=$('rewardContinue');let rewardShown=false;
function showReward(){if(rewardShown)return;rewardShown=true;$('rewardTotal').hidden=false;reward.hidden=false;$('menu').inert=true;$('play').inert=true;document.querySelector('.qa').inert=true;rewardContinue.focus({preventScroll:true});}
function hideReward(){reward.hidden=true;$('menu').inert=false;$('play').inert=false;document.querySelector('.qa').inert=false;}
const advance=$('play').onclick;$('play').onclick=()=>{advance();if(remaining===0)showReward();};
rewardContinue.onclick=()=>{hideReward();$('panelStatus').textContent='Бонус завершён. Возврат в демонстрационный интерфейс; основная игра ещё не подключена.';$('menu').focus({preventScroll:true});};
reward.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();rewardContinue.focus();}});
const resetOriginal=resetPanel;resetPanel=function(){hideReward();rewardShown=false;$('rewardTotal').hidden=true;resetOriginal();};
$('showReward').onclick=()=>{remaining=0;renderPanel();rewardShown=false;showReward();};
if(new URLSearchParams(location.search).get('preview')==='1'){$('showReward').onclick();}
'''
s=s.replace('</script>',js+'</script>',1)
output.parent.mkdir(parents=True,exist_ok=True);output.write_text(s)
