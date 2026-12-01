import fs from 'fs'
import { feature } from 'topojson-client'
import { geoMercator, geoPath } from 'd3-geo'
const topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/land-50m.json'))
const land = feature(topo, topo.objects.land)
const W = 1600, H = 1000
// Centre a little left of Shanghai so its label has room; ~70 degrees of longitude across
const proj = geoMercator().center([116, 30]).scale(W / (70 * Math.PI / 180)).translate([W / 2, H / 2])
const path = geoPath(proj)
const d = path(land)
const sh = proj([121.47, 31.23])
fs.writeFileSync('src/shanghai-land.json', JSON.stringify({ d, shanghai: sh.map(n => Math.round(n * 10) / 10) }))
console.log(d.length, sh)
