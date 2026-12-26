"""Unified ACK analytics: derive all figures from the same GitHub calendar."""
from __future__ import annotations
import datetime as dt
import html
from collections import defaultdict

C = {'bg':'#07111F','panel':'#10253F','stroke':'#203953','cyan':'#7DDFFF','blue':'#00B4F0','white':'#F5F7FA','muted':'#9DAFC2','silver':'#C0C9D4'}

def stats(days):
    ordered = sorted(days, key=lambda d: d.date)
    if not ordered:
        raise ValueError('Activity calendar is empty')
    first, last = map(dt.date.fromisoformat, (ordered[0].date, ordered[-1].date))
    months = defaultdict(int)
    weekdays = [0]*7
    streak = best = active = recent = peak = 0
    previous = None
    for day in ordered:
        date = dt.date.fromisoformat(day.date)
        count = day.count
        months[date.strftime('%Y-%m')] += count
        weekdays[date.weekday()] += count
        if count:
            active += 1
            streak = streak + 1 if previous and date - previous == dt.timedelta(days=1) else 1
            best = max(best, streak)
        else:
            streak = 0
        if date >= last - dt.timedelta(days=29):
            recent += count
        peak = max(peak, count)
        previous = date
    return dict(first=first.isoformat(),last=last.isoformat(),total=sum(d.count for d in ordered),
                active=active,recent=recent,longest=best,current=streak,peak=peak,
                months=dict(months),weekdays=weekdays,days=len(ordered))

def draw(days, total):
    s = stats(days)
    if s['total'] != total:
        raise ValueError('Mismatch between calendar and analytics total')
    parts = []
    def rect(x,y,w,h,r=8,fill=C['panel'],stroke=C['stroke']):
        parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}"/>')
    def txt(x,y,value,size=12,color=C['silver'],weight=400,anchor='start'):
        fw = '' if weight == 400 else f' font-weight="{weight}"'
        ta = '' if anchor == 'start' else f' text-anchor="{anchor}"'
        parts.append(f'<text x="{x}" y="{y}" font-size="{size}"{fw} fill="{color}"{ta}>{html.escape(str(value))}</text>')
    desc = f"{total} contributions, {s['active']} active days, {s['recent']} contributions in the latest 30 calendar days, {s['longest']} day longest streak, {s['current']} day current streak through {s['last']}, and {s['peak']} contributions on the highest activity day. Calendar range {s['first']} to {s['last']}."
    parts.extend(['<svg xmlns="http://www.w3.org/2000/svg" width="760" height="518" viewBox="0 0 760 518" role="img" aria-label="Developer analytics, GitHub contribution trends">',
                  '<title>Developer analytics</title>',f'<desc>{html.escape(desc)}</desc>',
                  '<style>text{font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif}</style>'])
    rect(1,1,758,516,19,C['bg'],'#304A65')
    txt(25,35,'Developer analytics',23,C['white'],700)
    txt(25,55,'GitHub contribution calendar • '+s['first']+' to '+s['last'],12,C['muted'])
    metrics=[(total,'Contributions'),(s['active'],'Active days'),(s['recent'],'Latest 30 days'),(s['longest'],'Longest streak · days'),(s['current'],'Streak at snapshot · days'),(s['peak'],'Peak daily contributions')]
    for i,(value,label) in enumerate(metrics):
        x = 25 + (i%3)*239
        y = 71 + (i//3)*64
        rect(x,y,232,56)
        txt(x+13,y+26,f'{value:,}',23,C['cyan'],700)
        txt(x+13,y+43,label,12,C['muted'])
    rect(25,202,710,165,10,'#0C192A')
    txt(39,224,'Monthly contributions',15,C['white'],650)
    txt(721,224,'Calendar totals',11,C['muted'],400,'end')
    months=list(s['months'].items())
    # API contribution calendar spans up to 13 months including partial boundary months.
    count=len(months); space=660/max(count,1); maximum=max(s['months'].values(),default=0)
    for i,(month,n) in enumerate(months):
        x=49+i*space+space/2
        h=72*n/max(maximum,1)
        rect(round(x-13,2),round(333-max(h,2),2),26,round(max(h,2),2),3,C['blue'] if n else '#263649','none')
        txt(round(x,2),round(327-max(h,2),2),str(n),10,C['cyan'] if n else C['muted'],650,'middle')
        m=dt.date.fromisoformat(month+'-01')
        txt(round(x,2),348,m.strftime('%b'),10,C['silver'],500,'middle')
        if i==0 or m.month==1: txt(round(x,2),360,m.strftime('%Y'),9,C['muted'],400,'middle')
    rect(25,378,710,105,10,'#0C192A')
    txt(39,401,'Activity by weekday',15,C['white'],650)
    wmax=max(s['weekdays'],default=0)
    for i,(day,n) in enumerate(zip(('Mon','Tue','Wed','Thu','Fri','Sat','Sun'),s['weekdays'])):
        x=39+i*98
        txt(x,422,day,11,C['silver'],500)
        txt(x+84,422,n,11,C['cyan'],650,'end')
        rect(x,433,84,10,5,'#263649','none')
        if n: rect(x,433,round(84*n/max(wmax,1),2),10,5,C['blue'],'none')
    txt(39,467,'Counts by weekday, summed across the displayed calendar.',11,C['muted'])
    txt(25,504,'Source: GitHub contribution calendar • boundary months may be partial • counts are not commit-only totals.',11,C['muted'])
    parts.append('</svg>')
    return '\n'.join(parts)
