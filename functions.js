function setCanvasSize(w, h) {
     canvas.width = w
     canvas.height = h
     canvas.style.width = w + 'px'
     canvas.style.height = h + 'px'
     ctx.imageSmoothingEnabled = false
}

function canvasXToEdutTargetX(x) {
     return Math.floor((x - offsetX) / zoomF)
}

function canvasYToEdutTargetY(y) {
     return Math.floor((y - offsetY) / zoomF)
}

function editTargetXTocanvasX(x) {
     return x * zoomF + offsetX
}

function editTargetYTocanvasY(y) {
     return y * zoomF + offsetY
}


function normarizedSelection() {
     const s = [...selection]
     if (s[0] > s[2]) {
          s[0] = selection[2]
          s[2] = selection[0]
     }

     if (s[1] > s[3]) {
          s[1] = selection[3]
          s[3] = selection[1]
     }
     return s
}

function setLineWidth(w) {
     if (w < 1 || 100 < 100) return
     lineWidth = w
     elements.lineWidthText.valueAsNumber = lineWidth
     elements.lineWidth.valueAsNumber = lineWidth
}

function zoomCanvas(value, x, y) {
     if (!x) x = Math.floor(canvas.width / 2)
     if (!y) y = Math.floor(canvas.height / 2)
     
     if (isNaN(value)) return
     if (value < 10 || 4000 < value) return

     const bx = canvasXToEdutTargetX(x)
     const by = canvasYToEdutTargetY(y)
     
     zoom = value
     zoomF = zoom * 0.01
     elements.zoom.valueAsNumber = zoom
     elements.zoomText.valueAsNumber = zoom

     offsetX = Math.floor(x - bx * zoomF)
     offsetY = Math.floor(y - by * zoomF)
     elements.offsetX.valueAsNumber = offsetX
     elements.offsetY.valueAsNumber = offsetY
     
     updateCanvas()
}

function moveCanvas(x, y) {
     if (isNaN(x) || isNaN(y)) return
     offsetX = x
     offsetY = y
     elements.offsetX.valueAsNumber = x
     elements.offsetY.valueAsNumber = y
     updateCanvas()
}

function onColorChange(colorEl, index) {
     const colorString = colorEl.value
     const color = [
          parseInt(colorString.substring(1, 3), 16),
          parseInt(colorString.substring(3, 5), 16),
          parseInt(colorString.substring(5, 7), 16),
          255
     ]
     palette[index] = color
     colorEls[index].style.background = colorString
}

function copyImage() {
     if (!selection) return
     const [sx, sy, ex, ey] = normarizedSelection()
     editTarget.copyImage(sx, sy, ex, ey)
}


/**
@param {ClipboardEvent} e
 */
function pasteImage(e) {
     if (mode === pasteMode) {
          endPaste()
     }
     
     for (const item of e.clipboardData.items) {
          console.log(item.type)
          if (item.type.startsWith('image/')) {
               const file = item.getAsFile()
               pastedImage = new Image()
               pastedImage.src = URL.createObjectURL(file)
               pastedImage.onload = () => {
                    changeMode(null, pasteMode)
                    pastedX = canvasXToEdutTargetX(pointerX)
                    pastedY = canvasYToEdutTargetY(pointerY)
                    pastedWidth = pastedImage.width
                    pastedHeight = pastedImage.height
                    isPastedImageMoving = false
                    updateEditTarge()
                    updateCanvas()
                    URL.revokeObjectURL(pastedImage.src)
               }
               break
          }
     }
}

function endPaste() {
     if (!mode === pasteMode) return
     editTarget.update()
     editTarget.beforeEdit()
     editTarget.drawImage(pastedImage, pastedX, pastedY)
     editTarget.copyFromImageData(pastedX, pastedY, pastedX + pastedWidth - 1, pastedY + pastedHeight - 1, 0)
}

function cancelPaste() {
     if (!mode === pasteMode) return
     changeMode(elements.pen, penMode, true)
     editTarget.update()

}

function updateEditTarge() {
     editTarget.update()
     if (mode === pasteMode) {
          editTarget.drawImage(pastedImage, pastedX, pastedY)
     }
}

function changeMode(el, m, isCancelPaste) {
     if (mode === m) return
     if (toolEl) toolEl.style.background = '#eee'
     if (el) el.style.background = '#aaa'
     if (mode === pasteMode && !isCancelPaste) {
          endPaste()
     }
     mode = m
     toolEl = el
     mode.init && mode.init()
}

function _spuit1(x, y, index) {
     color1 = editTarget.colorAt(x, y)
     elements.color1.value = toStyleColor(color1)
     onColorChange(elements.color1, index)
}

function spuit1(cx, cy, index) {
     const x = canvasXToEdutTargetX(cx)
     const y = canvasYToEdutTargetY(cy)
     _spuit1(x, y, index)
}

function putPixel(x, y, c) {
     const r = (lineWidth - 1) / 2
     const r1 = Math.floor(r)
     editTarget.beforeEdit()
     editTarget.fillCircle(x, y, r1, c, alpha)
     updateEditTarge()
     updateCanvas()
}

function showNewImageDialog() {
     dialogMode = 'image'
     elements.sizeDailog.showModal()
}

function showChangeCanvasSizeDialog() {
     dialogMode = 'canvas'
     elements.sizeDailog.showModal()
}

async function openFile() {
     const [handle] = await showOpenFilePicker({type: [{accept: {'image/*': ['.png', '.jpg', '.jpeg', '.gif']}}]})
     if (!handle) return
     
     const file = await handle.getFile()
     const image = new Image()
     image.src = URL.createObjectURL(file)
     image.onload = () => {
          editTarget = new EditTarget(image)
          updateCanvas()
          URL.revokeObjectURL(image.src)
          fileHandle = handle
     }
}

async function saveImage() {
     if (fileHandle) {
          editTarget.saveImage(fileHandle)
     } else {
          fileHandle = await editTarget.saveImageAs()
     }
}

async function saveImageAs() {
     fileHandle = await editTarget.saveImageAs()
}

function undo() {
     if (mode === pasteMode) {
          cancelPaste()
     }
     editTarget.undo()
     updateEditTarge()
     updateCanvas()
}

function redo() {
     if (mode === pasteMode) {
          cancelPaste()
     }
     editTarget.redo()
     updateEditTarge()
     updateCanvas()
}

function zoomIn() {
     zoomCanvas(Math.min(Math.floor(zoom * 1.1), 4000), canvas.width / 2, canvas.height / 2)
}

function zoomOut() {
     zoomCanvas(Math.floor(zoom * 0.9), canvas.width / 2, canvas.height / 2)
}
