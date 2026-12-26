"""Structural regression tests for the V3 graphical profile."""
from html.parser import HTMLParser
from pathlib import Path
import unittest
import xml.etree.ElementTree as ET
from render_contributions import Day, grid, city

ROOT = Path(__file__).resolve().parents[1]
SVG = '{http://www.w3.org/2000/svg}'

class ProfileParser(HTMLParser):
    def __init__(self, content):
        super().__init__()
        self.images, self.links, self.anchors = [], [], set()
        self.feed(content)
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'img':
            self.images.append(a)
        if tag == 'a':
            if a.get('href'):
                self.links.append(a['href'])
            if a.get('name'):
                self.anchors.add(a['name'])

class ProfileAudit(unittest.TestCase):
    def test_local_images_and_alts(self):
        for page in ('README.md', 'PROFILE_MOBILE.md'):
            doc = ProfileParser((ROOT/page).read_text(encoding='utf-8'))
            self.assertTrue(doc.images)
            for image in doc.images:
                with self.subTest(page=page, image=image.get('src')):
                    path = image['src']
                    self.assertTrue(path.startswith('./'))
                    self.assertTrue(image.get('alt', '').strip())
                    root = ET.parse(ROOT/path).getroot()
                    self.assertEqual(root.tag, SVG+'svg')
                    self.assertTrue(root.get('viewBox'))
                    self.assertFalse(root.findall('.//'+SVG+'script'))
                    for element in root.iter():
                        for key, value in element.attrib.items():
                            if key.endswith('href'):
                                self.assertTrue(value.startswith(('#','data:')), value)
    def test_internal_links(self):
        for page in ('README.md', 'PROFILE_MOBILE.md'):
            doc = ProfileParser((ROOT/page).read_text(encoding='utf-8'))
            for href in doc.links:
                with self.subTest(page=page, href=href):
                    if href.startswith('#'):
                        self.assertIn(href[1:],doc.anchors)
                    elif href.startswith('./'):
                        path, _, fragment = href.partition('#')
                        target = ROOT/path
                        self.assertTrue(target.is_file())
                        if fragment:
                            self.assertIn(fragment,ProfileParser(target.read_text(encoding='utf-8')).anchors)
    def test_contribution_titles_and_reduced_motion(self):
        rows = [Day(0,0,'2026-12-20',0),Day(0,1,'2026-12-21',4),Day(0,2,'2026-12-22',1)]
        for output in (grid(rows,5,'snake'),grid(rows,5,'pacman'),city(rows,5)):
            xml = ET.fromstring(output)
            titles = [x.text for x in xml.findall('.//'+SVG+'title')]
            for d in rows:
                self.assertIn(f'{d.date}: {d.count}',titles)
            if 'animateMotion' in output:
                self.assertIn('prefers-reduced-motion:reduce',output)
                for motion in xml.findall('.//'+SVG+'animateMotion'):
                    self.assertLess(len(motion.attrib['path']),140)
if __name__=='__main__':
    unittest.main()
