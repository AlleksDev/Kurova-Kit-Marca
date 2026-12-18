from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
f=TTFont('public/barlow.woff2')
g=f.getGlyphSet()
p=SVGPathPen(g)
x=0
for c in 'KUROVA':
 a=g[f.getBestCmap()[ord(c)]]
 a.draw(TransformPen(p,(.05,0,0,-.05,x,40)))
 x+=a.width*.05
print(x)
open('word.js','w').write("export default '"+p.getCommands()+"'")
