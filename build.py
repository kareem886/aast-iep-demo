import os, shutil, glob
S = os.path.join(os.path.dirname(__file__), 'src')
D = os.path.dirname(os.path.abspath(__file__))
os.makedirs(os.path.join(D, 'assets'), exist_ok=True)
for f in ['aast.jpg', 'smarvex.png']:
    pass
css = open(os.path.join(S, 'style.css')).read() + '\n' + open(os.path.join(S, 'site.css')).read()
order = ['core.js', 'data.js', 'auth.js', 'site.js', 'p_applicant.js', 'p_parent.js', 'p_student.js', 'p_teacher.js', 'p_head.js', 'p_offices.js', 'p_british.js', 'p_teacher_uk.js', 'p_principal.js', 'p_gehan.js', 'p_admforms.js', 'p_conduct.js']
js = '\n'.join(open(os.path.join(S, f)).read() for f in order if os.path.exists(os.path.join(S, f)))
html = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>AAST IEP Smart School</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600;8..60,700&display=swap" rel="stylesheet">
<style>{css}</style></head><body>
<div id="root"><div style="padding:40px;font:16px Inter,system-ui,sans-serif;color:#13233a">Loading AAST IEP Smart School…</div></div><div id="ov"></div><div id="toasts" class="toasts" aria-live="polite"></div>
<button class="demo-fab" data-a="demo" aria-label="Demo accounts"><svg class="i" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg><span>Demo accounts</span></button>
<script>{{
{js}
load();render();window.__T={{signIn,go,NAV,USERS,get st(){{return st}},ACT}};
}}</script></body></html>'''
open(os.path.join(D, 'index.html'), 'w').write(html)
print('built', len(html))
