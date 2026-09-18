import xml.etree.ElementTree as E
r=E.parse('assets/source/provinces.svg').getroot()
for e in r:
 if e.get('id')=='layer1':
  for p in e:
   if p.tag.endswith('path'):print(p.get('id'),p.get('style')[:95],p.get('d')[:95],p.get('transform'))
