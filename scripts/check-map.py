import urllib.request,hashlib,xml.etree.ElementTree as E
name='Provinces_of_Japan-Yamashiro.svg'
h=hashlib.md5(name.encode()).hexdigest()
u=f'https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{name}'
raw=urllib.request.urlopen(u).read()
open('assets/source/yamashiro-reference.svg','wb').write(raw)
r=E.fromstring(raw)
print([(e.get('id'),e.get('style','')[:90]) for e in r.iter() if '#ff0000' in e.get('style','').lower() or 'red' in e.get('style','').lower()])
