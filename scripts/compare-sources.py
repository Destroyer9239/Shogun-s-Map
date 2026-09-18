import xml.etree.ElementTree as E
r=E.parse('assets/source/provinces.svg').getroot(); s=E.parse('assets/source/provinces-names.svg').getroot()
a={p.get('id'):p.get('d') for p in r.iter() if p.tag.endswith('path')};b={p.get('id'):p.get('d') for p in s.iter() if p.tag.endswith('path')}
print('Shared geometry paths:',len(set(a)&set(b)))
print('Different path definitions:',[id for id in a if id in b and a[id]!=b[id]])
