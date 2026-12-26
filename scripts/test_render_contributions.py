import datetime as dt
import tempfile
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path
from render_contributions import parse, write, Day
from v3_analytics import stats, draw

def fixture():
    start=dt.date(2026,1,4)
    weeks=[]
    for col in range(52):
        cells=[]
        for row in range(7):
            d=start+dt.timedelta(days=col*7+row)
            cells.append({"date":d.isoformat(),"weekday":row,"contributionCount":(col*row)%9})
        weeks.append({"contributionDays":cells})
    return {"weeks":weeks,"totalContributions":sum(c["contributionCount"] for w in weeks for c in w["contributionDays"])}

class RenderTest(unittest.TestCase):
    def test_four_valid_graphics(self):
        data=fixture()
        with tempfile.TemporaryDirectory() as temp:
            p=Path(temp);write(data,p)
            self.assertEqual({x.name for x in p.iterdir()},{"snake.svg","pacman.svg","city.svg","analytics.svg"})
            for name in p.glob("*.svg"):
                xml=ET.parse(name).getroot()
                self.assertEqual(xml.tag,"{http://www.w3.org/2000/svg}svg")
                self.assertIn(f'{data["totalContributions"]:,}',name.read_text())
                self.assertIn("2026-01-04",name.read_text())
    def test_analytics_exact_calendar(self):
        data = [Day(0, 1, "2026-12-21", 2), Day(0, 2, "2026-12-22", 5),
                Day(0, 3, "2026-12-23", 0), Day(0, 4, "2026-12-24", 3)]
        m = stats(data)
        self.assertEqual((m['total'],m['active'],m['recent'],m['longest'],m['current'],m['peak']),(10,3,10,2,1,5))
        self.assertEqual(m['months'],{'2026-12':10})
        self.assertEqual(m['weekdays'],[2,5,0,3,0,0,0])
        ET.fromstring(draw(data,10))
        with self.assertRaises(ValueError): draw(data,11)
    def test_streak_breaks_on_missing_date(self):
        data = [Day(0, 1, "2026-12-21", 1), Day(0, 3, "2026-12-23", 2)]
        self.assertEqual(stats(data)['longest'],1)
    def test_invalid_total(self):
        data=fixture();data["totalContributions"]+=1
        with self.assertRaises(ValueError):parse(data)
    def test_zero_calendar(self):
        data=fixture()
        for w in data["weeks"]:
            for day in w["contributionDays"]:day["contributionCount"]=0
        data["totalContributions"]=0
        with tempfile.TemporaryDirectory() as temp:write(data,Path(temp))

if __name__=="__main__":unittest.main()
