import xml.etree.ElementTree as E,json,re
E.register_namespace('', 'http://www.w3.org/2000/svg')
r=E.parse('assets/source/provinces.svg').getroot(); ns={'s':'http://www.w3.org/2000/svg'}
layer=r.find("s:g[@id='layer1']",ns)
data=[]
for i,g in enumerate(layer):
 if g.tag.endswith('g'):
  paths=[{'d':p.get('d'),'transform':p.get('transform','')} for p in g.iter() if p.tag.endswith('path')]
  data.append({'sourceId':g.get('id'),'transform':g.get('transform'), 'paths':paths})
open('assets/source/map-groups.json','w').write(json.dumps(data))
for i,g in enumerate(layer):
 if g.tag.endswith('g'):
  t=E.SubElement(g,'{http://www.w3.org/2000/svg}text',{'x':'0','y':'0','style':'font:bold 9px sans-serif;fill:#000;stroke:#fff;stroke-width:.6;paint-order:stroke'});t.text=g.get('id')[1:]
E.ElementTree(r).write('assets/source/numbered.svg')
print(len(data))

