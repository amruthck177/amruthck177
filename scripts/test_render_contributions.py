import datetime as dt
import tempfile
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path
from render_contributions import parse, write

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
    def test_three_valid_graphics(self):
        data=fixture()
        with tempfile.TemporaryDirectory() as temp:
            p=Path(temp);write(data,p)
            self.assertEqual({x.name for x in p.iterdir()},{"snake.svg","pacman.svg","city.svg"})
            for name in p.glob("*.svg"):
                xml=ET.parse(name).getroot()
                self.assertEqual(xml.tag,"{http://www.w3.org/2000/svg}svg")
                self.assertIn(f'{data["totalContributions"]:,}',name.read_text())
                self.assertIn("2026-01-04",name.read_text())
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
