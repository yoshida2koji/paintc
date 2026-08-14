// parameters
let mode
let preMode
let zoomF = 1.0
let zoom = 100
let offsetX = 0
let offsetY = 0
let lineWidth = 1
let alpha = 1.0

let color1Index = 0
let color2Index = 1
let color1
let color2

let drawColor = color1

let drawStartX = 0
let drawStartY = 0
let isDrawing = false

let isSelecting = false
let selection = null

let pastedImage = null
let pastedX = 0
let pastedY = 0
let pastedWidth = 0
let pastedHeight = 0
let pastedMoveX = 0
let pastedMoveY = 0
let isPastedImageMoving = false

let pointerX = 0
let pointerY = 0

let preCanvasWidth
let preCanvasHeight
let dialogMode

let fileHandle

/** @type { Record<string, HTMLElement> } */
const elements = {
     container: null,
     zoom: null,
     zoomText: null,
     offsetX: null,
     offsetY: null,
     palette: null,
     paletteIndex: null,
     color1: null,
     color2: null,
     prevPalette: null,
     nextPalette: null,
     loadPalette: null,
     exportPalette: null,
     openFile: null,
     newImage: null,
     saveImage: null,
     saveImageAs: null,
     undo: null,
     redo: null,
     changeCanvasSize: null,
     fullscreen: null,
     pen: null,
     dot: null,
     fill: null,
     select: null,
     clearSelection: null,
     alpha: null,
     alphaText: null,
     lineWidth: null,
     lineWidthText: null,
     gridCheckbox: null,
     rightButtonSpuit: null,
     rightButtonColor2: null,
     composite: null,
     override: null,
     sizeDailog: null,
     width: null,
     height: null,
     sizeDailogOK: null,
     sizeDailogCancel: null,
}

let toolEl
const colorEls = []

for (const key of Object.keys(elements)) {
     elements[key] = document.getElementById(key)
}

elements.zoom.valueAsNumber = zoom
elements.zoomText.valueAsNumber = zoom
elements.offsetX.valueAsNumber = offsetX
elements.offsetY.valueAsNumber = offsetY
elements.lineWidth.valueAsNumber = lineWidth
elements.lineWidthText.valueAsNumber = lineWidth
elements.alpha.valueAsNumber = alpha
elements.alphaText.valueAsNumber = alpha

const canvas = document.createElement('canvas')
const ctx = canvas.getContext('2d')
elements.container.appendChild(canvas)

let editTarget
