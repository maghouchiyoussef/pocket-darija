import re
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
