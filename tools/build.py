"""js/-এর আলাদা ফাইল থেকে দুইটা ছোট করা ফাইল বানায়:
 app/a.js  হোম, ক্লাস, অ্যাকাউন্ট আর ল্যাবের তালিকা (আগে আসে, তাই অ্যাপ দ্রুত খোলে)
 app/b.js  সব ল্যাব (পেছনে নামে)
চালানো: python3 tools/build.py   (লাগবে: esbuild, playwright, Chrome)
js/ বা css/ বদলালে এটা চালাও; sw.js-এর সংস্করণ নিজে বদলায়।"""
import subprocess,os,re,json,hashlib,sys,http.server,threading,functools
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(R)
ES=os.environ.get('ESBUILD','/home/claude/npm/node_modules/.bin/esbuild')
A='core acct net class'.split()
B='data chem draw real play info cam camlearn face bench titr chem2 chem3 chem4 phys1 phys2 phys3 hon1 hon2 hon3 hhand vis1 vis2 vis3 vis4 bio1 bio2 bio3 bio4 bio5 more1'.split()
B=[f for f in B if os.path.exists(f'js/{f}.js')]
rd=lambda p:open(p,encoding='utf8').read()
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
def meta():
    from playwright.sync_api import sync_playwright
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=R));threading.Thread(target=s.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page();u=f'http://127.0.0.1:{s.server_port}/'
        g.goto(u+'manifest.webmanifest');g.set_content('<div id=app></div>')
        for f in ['data','chem']+A+[x for x in B if x not in('data','chem')]:g.add_script_tag(path=f'js/{f}.js')
        m=g.evaluate("()=>({hot:TVL.HOT,labs:TVL.labs.map(l=>{const o={stub:1};for(const k of ['id','title','desc','sub','lv','ic','tags','g','ch','nw','nb','noStage','noThumb','ar','fz'])if(l[k]!==undefined&&typeof l[k]!=='function')o[k]=l[k];return o})})")
        b.close()
    s.shutdown();return m
def mini(src,out):
    open('/tmp/_b.js','w',encoding='utf8').write(src)
    subprocess.run([ES,'/tmp/_b.js','--minify','--charset=utf8','--target=es2020','--legal-comments=none','--outfile='+out,'--log-level=error'],check=True)
LOAD="""(function L(n){const s=document.createElement('script');s.src='app/b.js';s.onerror=()=>{s.remove();if(n<20)setTimeout(L,2500,n+1)};document.head.append(s)})(0)"""
m=meta();print(len(m['labs']),'ল্যাব')
data='TVL.HOT=%s;TVL.labs=%s;TVL.full=false;'%(json.dumps(m['hot'],ensure_ascii=False),json.dumps(m['labs'],ensure_ascii=False,separators=(',',':')))
os.makedirs('app',exist_ok=True)
mini(';\n'.join([rd(f'js/{f}.js') for f in A]+[data,rd('js/boot.js'),LOAD]),'app/a.js')
mini(';\n'.join([rd(f'js/{f}.js') for f in B]+['TVL.loaded()']),'app/b.js')
mini_css=subprocess.run([ES,'--minify','--charset=utf8','--loader=css','--log-level=error'],input=(rd('css/app.css')+rd('css/ui.css')).replace('../','../'),capture_output=True,text=True,check=True).stdout;open('app/s.css','w',encoding='utf8').write(mini_css)
s=rd('sw.js');h=hashlib.sha256()
for f in re.findall(r'"([^"]+\.(?:js|css|html|webmanifest))"',s):h.update(open(f,'rb').read())
s=re.sub(r"V='tvl-[^']*'","V='tvl-%s'"%h.hexdigest()[:10],s,count=1);open('sw.js','w',encoding='utf8').write(s)
print({f:os.path.getsize('app/'+f) for f in os.listdir('app')},re.search(r"V='([^']+)'",s)[1])
