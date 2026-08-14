let palettes
let paletteIndex = 0
let palette

function loadPalettes(json) {
     palettes = JSON.parse(json)
     paletteIndex = 0
     palette = palettes[paletteIndex]
}

async function loadPalettesFromFile() {
     const [handle] = await showOpenFilePicker({type: [{accept: {'application/json': ['.json']}}]})
     if (!handle) return
     
     const file = await handle.getFile()
     const text = await file.text()
     loadPalettes(text)
}

function savePalettes() {
     localStorage.setItem('palettes', JSON.stringify(palettes))
}

async function exportPalettes() {
     const handle = await showSaveFilePicker({type: [{accept: {'application/json': ['.json']}}]})
     const writable = await handle.createWritable()
     await writable.write(JSON.stringify(palettes, null, 4))
     writable.close()
}

function toHexString(n) {
     return n.toString(16).padStart(2, '0')
}

function toStyleColor(color) {
     return '#' + toHexString(color[0]) + toHexString(color[1]) + toHexString(color[2])
}

function changePalette() {
     palette = palettes[paletteIndex]
     for (let i = 0; i < palette.length; i++) {
          colorEls[i].style.background = toStyleColor(palette[i])
     }
     elements.paletteIndex.innerText = paletteIndex + 1
}

function initPalette() {
     const p = localStorage.getItem('palettes')
     if (p) {
          loadPalettes(p)
     } else {
          palettes = []
          palettes.push([
               [0, 0, 0],
               [255, 255, 255],
               [255, 0, 0],
               [0, 255, 0],
               [0, 0, 255],
               [255, 255, 0],
               [255, 0, 255],
               [0, 255, 255],
               [200, 200, 200],
               [100, 100, 100],
          ])
          for (let i = 1; i < 10; i++) {
               const p = []
               for (let j = 0; j < 10; j++) {
                    p.push([255, 255, 255])
               }
               palettes.push(p)
          }
     }
     
}

initPalette()
palette = palettes[paletteIndex]

function changeColor1(i) {
     elements.color1.value = toStyleColor(palette[i])
     color1 = palette[i]
     color1Index = i
}

function changeColor2(i) {
     elements.color2.value = toStyleColor(palette[i])
     color2 = palette[i]
     color2Index = i
}

for (let i = 0; i < palette.length; i++) {
     const div = document.createElement('div')
     div.classList.add('color')
     div.addEventListener('pointerdown', e => {
          if (e.button === 0) {
               changeColor1(i)
          } else if (e.button === 2) {
               changeColor2(i)
          }
     })
     colorEls.push(div)
}

color1 = palette[color1Index]
color2 = palette[color2Index]
elements.color1.value = toStyleColor(color1)
elements.color2.value = toStyleColor(color2)
elements.palette.append.apply(elements.palette, colorEls)

