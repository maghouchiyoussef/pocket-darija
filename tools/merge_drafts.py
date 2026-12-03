import json, re, sys
sys.path.insert(0, 'tools'); from drafts import ROWS, TOPICS, TIPS
from pron import L, conv
d = json.load(open('content/darija.json'))
have = {p['id'] for p in d['phrases']}
n = 0
for line in ROWS.strip().splitlines():
    f = line.split('|'); assert len(f) == 10, line
    pid, topic, dar, ar = f[:4]; tr = f[4:9]; base = f[9]
    if pid in have: continue
    d['phrases'].append({"id":pid,"topic":topic,"darija":dar,"arabic":ar,"arabic_reviewed":False,
        "tr":dict(zip(L,tr)),"pron":{lg:conv(base,lg) for lg in L},"reviewed":False,"source":"draft"}); n += 1
d['topics'] = [{"id":i,"icon":ic} for i,ic in TOPICS]
tips = {t['id'] for t in d['tips']}
for tid, topic, txt in TIPS:
    if tid not in tips: d['tips'].append({"id":tid,"topic":topic,"reviewed":False,"source":"draft","text":dict(zip(L,txt))})
# stable order: by topic order, reviewed first
order = {t:i for i,(t,_) in enumerate(TOPICS)}
d['phrases'].sort(key=lambda p: (order[p['topic']], not p['reviewed']))
json.dump(d, open('content/darija.json','w'), ensure_ascii=False, indent=1)
print('added', n, '| total', len(d['phrases']), '| drafts', sum(not p['reviewed'] for p in d['phrases']))
