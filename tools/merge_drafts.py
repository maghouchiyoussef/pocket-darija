import json, re, sys
sys.path.insert(0, 'tools'); from drafts import ROWS, TOPICS, TIPS
L = ['en','es','fr','pt','de']
RULES = {
 'en': [],
 'fr': [('sh','ch'),('kh','kh'),('gh','r'),('ee','i'),('oo','ou'),('ay','aï'),('w','ou'),('q','k'),('aa','a')],
 'es': [('sh','ch'),('kh','j'),('gh','gh'),('ee','i'),('oo','u'),('ay','ái'),('w','u'),('q','k'),('j','y'),('aa','a'),('z','s')],
 'pt': [('sh','x'),('kh','kh'),('gh','gh'),('ee','i'),('oo','u'),('ay','ai'),('w','u'),('q','k'),('aa','a')],
 'de': [('sh','sch'),('kh','ch'),('gh','r'),('ee','i'),('oo','u'),('ay','ai'),('y','j'),('j','dsch'),('q','k'),('aa','a'),('z','s')],
}
def conv(base, lg):
    if lg == 'en': return base
    def part(m):
        w = m.group(0); up = w.isupper() and any(c.isalpha() for c in w)
        s = w.lower(); out = ''; i = 0
        while i < len(s):
            for a, b in RULES[lg]:
                if s.startswith(a, i): out += b; i += len(a); break
            else: out += s[i]; i += 1
        return out.upper() if up else out
    return re.sub(r"[A-Za-z']+", part, base)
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
