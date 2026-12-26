"""Render original ACK contribution graphics from GitHub's public calendar.

No extra packages, third-party stats services, PATs, or fabricated data.
"""
from __future__ import annotations
import datetime as dt
import html
import json
import os
from pathlib import Path
import sys
import urllib.request
from typing import NamedTuple
from v3_analytics import draw as analytics

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "contributions"
QUERY = """query($login:String!) {
  user(login:$login) { contributionsCollection {
    contributionCalendar { totalContributions weeks {
      contributionDays { date contributionCount weekday }
    } }
  } }
}"""
BLUE = ("#263649", "#164e71", "#087fae", "#00afe2", "#7ddfff")
TEXT, MUTED, BG = "#f5f7fa", "#9dafc2", "#07111f"

class Day(NamedTuple):
    col: int
    row: int
    date: str
    count: int

def fetch(login: str, token: str) -> dict:
    if not token:
        raise ValueError("GITHUB_TOKEN is required to query the public GitHub calendar.")
    body = json.dumps({"query":QUERY,"variables":{"login":login}}).encode()
    req = urllib.request.Request("https://api.github.com/graphql", data=body,
        headers={"Authorization":"Bearer "+token, "Content-Type":"application/json",
                 "User-Agent":"ACK-contribution-visualizer"})
    with urllib.request.urlopen(req, timeout=30) as reply:
        result = json.load(reply)
    if result.get("errors"):
        raise RuntimeError("GitHub GraphQL query failed; prior artwork will be retained.")
    return result["data"]["user"]["contributionsCollection"]["contributionCalendar"]

def parse(calendar: dict) -> tuple[list[Day],int]:
    days = []
    for x, week in enumerate(calendar["weeks"]):
        for day in week["contributionDays"]:
            date = dt.date.fromisoformat(day["date"])
            y = int(day["weekday"])
            n = int(day["contributionCount"])
            if not 0 <= y <= 6 or n < 0 or y != (date.weekday()+1)%7:
                raise ValueError("Invalid contribution cell")
            days.append(Day(x, y, date.isoformat(), n))
    if not days or len({d.date for d in days}) != len(days):
        raise ValueError("Calendar is empty or contains duplicate dates")
    total = int(calendar["totalContributions"])
    if total < 0 or sum(d.count for d in days) != total:
        raise ValueError("Calendar total does not match the daily contribution counts")
    return days,total

def shade(count: int, maximum: int) -> str:
    if count == 0:
        return BLUE[0]
    return BLUE[4 if maximum <= 1 else min(4,1+3*(count-1)//(maximum-1))]

def label(x,y,text,size=12,color=TEXT,weight=400):
    fw = "" if weight == 400 else f' font-weight="{weight}"'
    return f'<text x="{x}" y="{y}" font-size="{size}"{fw} fill="{color}">{html.escape(str(text))}</text>'

def frame(width,height,title,description,extra_css=""):
    return [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}" role="img" aria-label="{html.escape(title,quote=True)}">',
        f'<title>{html.escape(title)}</title><desc>{html.escape(description)}</desc>',
        f'<style>text{{font-family:system-ui,-apple-system,Segoe UI,sans-serif}}{extra_css}</style>',
        f'<rect width="{width}" height="{height}" rx="14" fill="{BG}"/>',
        f'<rect x="1" y="1" width="{width-2}" height="{height-2}" rx="13" fill="none" stroke="#203953"/>']

def grid(days,total,mode):
    # Traverse the rectangular calendar in a continuous, alternating row path.
    cols = max(d.col for d in days)+1
    step, ox, oy = 12, 58, 129
    width = 760
    height = 263
    max_count = max(d.count for d in days)
    title = "ACK · Orbit Snake" if mode=="snake" else "ACK · Pixel Chase"
    desc = f"{total} GitHub contributions from {days[0].date} to {days[-1].date}. Cyan intensity reflects contributions."
    out=frame(width,height,title,desc,".moving{display:inline}@media(prefers-reduced-motion:reduce){.moving{display:none}}")
    out.extend([label(25,35,title,21,TEXT,700),label(25,55,f"GitHub activity • {days[0].date} to {days[-1].date}",12,MUTED)])
    sorted_days=sorted(days,key=lambda d:d.date)
    streak=best=active=0
    last=None
    for d in sorted_days:
        date=dt.date.fromisoformat(d.date)
        if d.count:
            active+=1
            streak=streak+1 if last is not None and date-last==dt.timedelta(days=1) else 1
            best=max(best,streak)
        else:
            streak=0
        last=date
    cutoff=dt.date.fromisoformat(sorted_days[-1].date)-dt.timedelta(days=29)
    recent=sum(d.count for d in sorted_days if dt.date.fromisoformat(d.date)>=cutoff)
    for i,(value,name) in enumerate([(total,"Contributions"),(active,"Active days"),(recent,"Last 30 days"),(best,"Longest streak (days)")]):
        x=25+i*180
        out.append(f'<rect x="{x}" y="68" width="165" height="48" rx="9" fill="#10253f" stroke="#203953"/>')
        out.extend([label(x+12,88,f"{value:,}",16,"#7ddfff",700),label(x+12,104,name,10,MUTED)])
    for row,word in [(1,"Mon"),(3,"Wed"),(5,"Fri")]:
        out.append(label(20,oy+row*step+8,word,9,MUTED))
    for d in days:
        x,y=ox+d.col*step,oy+d.row*step
        out.append(f'<rect x="{x}" y="{y}" width="10" height="10" rx="2" fill="{shade(d.count,max_count)}"><title>{d.date}: {d.count}</title></rect>')
    # Straight row segments need only endpoints, not individual cell centres.
    # This preserves the same continuous serpentine geometry and duration.
    left, right = ox+5, ox+(cols-1)*step+5
    path = f"M{left} {oy+5}"
    for row in range(7):
        path += f"H{right if row%2==0 else left}"
        if row < 6:
            path += f"V{oy+(row+1)*step+5}"
    duration=27
    # Each loop is forward and back so the reset occurs at the same point.
    motion=f'<animateMotion dur="{duration}s" repeatCount="indefinite" path="{path}" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear" rotate="auto"/>'
    if mode=="snake":
        out.append('<g class="moving">')
        for j in range(5,0,-1):
            delay=j*0.12
            out.append(f'<circle r="{5-j*.45}" fill="#38c9f5" opacity="{1-j*.12}"><animateMotion begin="-{delay}s" dur="{duration}s" repeatCount="indefinite" path="{path}" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear"/></circle>')
        out.append(f'<g><circle r="5.25" fill="#dcf9ff"/><circle cx="2" cy="-1.6" r="1" fill="#063254"/>{motion}</g></g>')
    else:
        out.append(f'<g class="moving"><path fill="#ffd55d" d="M0 0 L5 -3 A6 6 0 1 0 5 3 Z"><animate attributeName="d" values="M0 0 L5 -3 A6 6 0 1 0 5 3 Z;M0 0 L6 -0.5 A6 6 0 1 0 6 0.5 Z;M0 0 L5 -3 A6 6 0 1 0 5 3 Z" dur=".35s" repeatCount="indefinite"/></path>{motion}</g>')
    out.append(label(25,246,"Low",10,MUTED))
    for i,color in enumerate(BLUE):
        out.append(f'<rect x="{51+i*12}" y="236" width="10" height="10" rx="2" fill="{color}"/>')
    out.append(label(115,246,"High",10,MUTED))
    out.append(label(186,246,"Public contribution calendar • animated path",10,MUTED))
    out.append("</svg>")
    return "\n".join(out)

def city(days,total):
    cols=max(d.col for d in days)+1
    W,H=760,285
    max_count=max(d.count for d in days)
    title="ACK · Contribution City"
    desc=f"{total} contributions. Each column represents one day; taller columns indicate more activity."
    out=frame(W,H,title,desc,".a{opacity:.68}.b{opacity:.44}")
    out.extend([label(25,35,title,21,TEXT,700),label(25,55,f"{total:,} contributions • each column is a day",12,MUTED)])
    dx=min(11, (W-110)/(cols+6)); dy=3.3
    ox=70; base_y=67
    # Draw from the back to the front for natural occlusion.
    for d in sorted(days,key=lambda q:q.col+q.row):
        x=ox+d.col*dx-d.row*dx*.68
        y=base_y+d.col*dy*.55+d.row*dy
        a=dx*.86; b=dy*.9
        height=2+67*(d.count/max(max_count,1))**.6 if d.count else 1
        top=y-height
        # Keep high columns below the header: baseline shifted 65px.
        y+=61; top+=61
        c=shade(d.count,max_count)
        # Inherit fill and use compact relative face paths, retaining each
        # daily title and the original rendering order and face opacities.
        f = lambda n: f"{n:.2f}".rstrip("0").rstrip(".")
        d1=f"M{f(x)} {f(y)}l{f(a)} {f(b)}v{f(-height)}l{f(-a)} {f(-b)}Z"
        d2=f"M{f(x+a)} {f(y+b)}l{f(.65*a)} {f(-b)}v{f(-height)}l{f(-.65*a)} {f(b)}Z"
        d3=f"M{f(x)} {f(top)}l{f(a)} {f(b)} {f(.65*a)} {f(-b)} {-a:.2f} {f(-b)}Z"
        out.append(f'<g fill="{c}"><title>{d.date}: {d.count}</title><path d="{d1}" class="a"/><path d="{d2}" class="b"/><path d="{d3}"/></g>')
    out.append(label(20,270,"Height and color encode daily contribution count • not repository count",10,MUTED))
    out.append("</svg>")
    return "\n".join(out)

def write(calendar: dict, out: Path=OUT):
    days,total=parse(calendar)
    rendered={"snake.svg":grid(days,total,"snake"),"pacman.svg":grid(days,total,"pacman"),"city.svg":city(days,total),"analytics.svg":analytics(days,total)}
    out.mkdir(parents=True,exist_ok=True)
    for name,content in rendered.items():
        temp=out/(name+".tmp")
        temp.write_text(content,encoding="utf-8",newline="\n")
        temp.replace(out/name)
    print(f"Rendered {len(rendered)} graphics using {len(days)} days and {total} actual contributions.")

if __name__=="__main__":
    login=os.environ.get("GITHUB_OWNER","amruthck177")
    if len(sys.argv)==2:
        with open(sys.argv[1],encoding="utf-8") as f:
            write(json.load(f))
    else:
        write(fetch(login,os.environ.get("GITHUB_TOKEN","")))
