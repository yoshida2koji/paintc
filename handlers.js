// set event handler
elements.zoom.addEventListener('change', () => zoomCanvas(elements.zoom.valueAsNumber, canvas.width / 2, canvas.height / 2))
elements.zoomText.addEventListener('change', () => zoomCanvas(elements.zoomText.valueAsNumber, canvas.width / 2, canvas.height / 2))
canvas.addEventListener('wheel', e => {
     if (e.deltaY < 0) {
          zoomCanvas(Math.min(Math.floor(zoom * 1.1), 4000), e.offsetX, e.offsetY)
     } else {
          zoomCanvas(Math.floor(zoom * 0.9), e.offsetX, e.offsetY)
     }

})

elements.offsetX.addEventListener('change', () => moveCanvas(elements.offsetX.valueAsNumber, offsetY))
elements.offsetY.addEventListener('change', () => moveCanvas(offsetX, elements.offsetY.valueAsNumber))

elements.color1.addEventListener('change', e => {
     onColorChange(e.target, color1Index)
     color1 = palette[color1Index]
})
elements.color2.addEventListener('change', e => {
     onColorChange(e.target, color2Index)
     color2 = palette[color2Index]
})

elements.prevPalette.addEventListener('click', () => {
     if (paletteIndex > 0) {
          paletteIndex--
          changePalette()
     }
})

elements.nextPalette.addEventListener('click', () => {
     if (paletteIndex < palettes.length - 1) {
          paletteIndex++
          changePalette()
     }
})

elements.lineWidth.addEventListener('change', () => {
     setLineWidth(elements.lineWidth.valueAsNumber)
})
elements.lineWidthText.addEventListener('change', () => {
     setLineWidth(elements.lineWidthText.valueAsNumber)
})

elements.alpha.addEventListener('change', () => {
     alpha = elements.alpha.valueAsNumber
     elements.alphaText.valueAsNumber = alpha
})
elements.alphaText.addEventListener('change', () => {
     alpha = elements.alphaText.valueAsNumber
     elements.alpha.valueAsNumber = alpha
})

elements.newImage.addEventListener('click', showNewImageDialog)

elements.changeCanvasSize.addEventListener('click', showChangeCanvasSizeDialog)

elements.sizeDailogOK.addEventListener('click', () => {
     const w = Math.floor(elements.width.valueAsNumber)
     const h = Math.floor(elements.height.valueAsNumber)
     if (isNaN(w)) {
          alert('幅を入力してください。')
          return
     }
     if (isNaN(h)) {
          alert('高さを入力してください。')
          return
     }
     if (w <= 0 || 4096 < w) {
          alert('幅は1から4096で入力してください。')
          return
     }
     if (h <= 0 || 4096 < h) {
          alert('高さは1から4096で入力してください。')
          return
     }

     if (dialogMode === 'image') {
          editTarget = new EditTarget(null, w, h)
          updateEditTarge()
          updateCanvas()
     } else if (dialogMode === 'canvas') {
          setCanvasSize(w, h)
          updateCanvas()
     }
     sizeDailog.close()
})

elements.sizeDailogCancel.addEventListener('click', () => sizeDailog.close())

elements.fullscreen.addEventListener('click', () => canvas.requestFullscreen())

document.addEventListener('fullscreenchange', () => {
     if (document.fullscreenElement) {
          preCanvasWidth = canvas.width
          preCanvasHeight = canvas.height
          setCanvasSize(canvas.clientWidth, canvas.clientHeight)
     } else {
          setCanvasSize(preCanvasWidth, preCanvasHeight)
     }
     updateCanvas()
     
})

elements.openFile.addEventListener('click', openFile)

elements.saveImage.addEventListener('click', saveImage)

elements.saveImageAs.addEventListener('click', saveImageAs)

elements.undo.addEventListener('click', undo)
elements.redo.addEventListener('click', redo)

elements.pen.addEventListener('click', e => {
     changeMode(e.target, penMode)
})
elements.dot.addEventListener('click', e => {
     changeMode(e.target, dotMode)
})
elements.fill.addEventListener('click', e => changeMode(e.target, fillMode))
elements.select.addEventListener('click', e => {
     changeMode(e.target, selectMode)
})
elements.clearSelection.addEventListener('click', () => {
     selection = null
     updateCanvas()
})

elements.composite.addEventListener('click', () => editTarget.isComposite = true)
elements.override.addEventListener('click', () => editTarget.isComposite = false)

document.addEventListener('copy', () => {
     copyImage()
})

document.addEventListener('paste', e => {
     pasteImage(e)
})

canvas.addEventListener('pointerdown', e => {
     mode.onpointerdown && mode.onpointerdown(e)
})

document.addEventListener('pointerup', e => {
     mode.onpointerup && mode.onpointerup(e)
})

document.addEventListener('contextmenu', e => e.preventDefault())

canvas.addEventListener('pointermove', e => {
     pointerX = e.offsetX
     pointerY = e.offsetY
     if (e.buttons === 4) {
          moveCanvas(offsetX + e.movementX, offsetY + e.movementY)
     } else {
          mode.onpointermove && mode.onpointermove(e)
     }
})

elements.gridCheckbox.addEventListener('change', updateCanvas)

elements.loadPalette.addEventListener('click', loadPalettesFromFile)
elements.exportPalette.addEventListener('click', exportPalettes)

document.addEventListener('visibilitychange', savePalettes)
