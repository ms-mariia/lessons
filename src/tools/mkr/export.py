import sys, json, random
sys.path.insert(0, '/home/claude/scripts')
import lib
from lib import Chapter
import re
LOG = {}
def wrap(name):
    orig = getattr(Chapter, name)
    def f(self, *a, **k):
        LOG.setdefault(self.num, []).append((name, a, k))
        return orig(self, *a, **k)
    setattr(Chapter, name, f)
for n in ['mc','match','tf','gaps','open','ftable','custom']:
    wrap(n)
from c1 import ch1, ch2, ch3
from c2 import ch4, ch5
from c3 import ch6
from c4 import ch7, ch8
from c5 import ch9, appendix, exam
from c6 import ch10
chs = [ch1(), ch2(), ch3(), ch4(), ch5(), ch6(), ch7(), ch8(), ch9(), ch10()]
exam()
out = {}
for c in chs:
    out[str(c.num)] = dict(title=c.title, sub=c.sub, items=[dict(kind=n, args=list(a), kw=k) for n,a,k in LOG.get(c.num, [])])
for num in LOG:
    if str(num) not in out: out[str(num)] = dict(title='exam', sub='', items=[dict(kind=n, args=list(a), kw=k) for n,a,k in LOG[num]])
json.dump(out, open('/home/claude/site/raw.json','w'), ensure_ascii=False, indent=1, default=str)
for k,v in out.items():
    from collections import Counter
    print(k, v['title'], dict(Counter(i['kind'] for i in v['items'])))
