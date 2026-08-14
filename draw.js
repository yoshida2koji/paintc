function drawGrid() {
     let gridSize, gridLevel
     if (zoomF >= 10) {
          gridSize = 1
          gridLevel = 3
     } else if (zoomF >= 4) {
          gridSize = 4
          gridLevel = 2
     } else {
          gridSize = 16
          gridLevel = 1
     }
     const interval = gridSize * zoomF
     const width = editTarget.width * zoomF
     const height = editTarget.height * zoomF
     const endX = offsetX + width
     const endY = offsetY + height


     let i
     function setGridColor() {
          if (gridLevel === 3) {
               if (i % 16 == 0) {
                    ctx.fillStyle = '#faa'
               } else if (i % 4 === 0) {
                    ctx.fillStyle = '#afa'
               } else {
                    ctx.fillStyle = '#ccf'
               }
          } else if (gridLevel === 2) {
               if (i % 4 === 0) {
                    ctx.fillStyle = '#faa'
               } else {
                    ctx.fillStyle = '#afa'
               }
          } else {
               ctx.fillStyle = '#faa'
          }
          i++
     }

     i = 1
     for (let y = offsetY + interval; y < endY; y += interval) {
          setGridColor()
          ctx.fillRect(offsetX, Math.floor(y), width, 1)
     }

     i = 1
     for (let x = offsetX + interval; x < endX; x += interval) {
          setGridColor()
          ctx.fillRect(Math.floor(x), offsetY, 1, height)
     }
}

function drawSelection() {
     const [sx, sy, ex, ey] = normarizedSelection()
     ctx.setLineDash([4, 8])
     ctx.strokeStyle = '#00f'
     ctx.strokeRect(
          editTargetXTocanvasX(sx),
          editTargetYTocanvasY(sy),
          (ex - sx + 1) * zoomF,
          (ey - sy + 1) * zoomF
     )
}

function drawCursor() {
     ctx.strokeStyle = '#00f'
     ctx.strokeRect(
          editTargetXTocanvasX(drawStartX),
          editTargetYTocanvasY(drawStartY),
          zoomF,
          zoomF
     )
}

function drawPastedRect() {
     const x = editTargetXTocanvasX(pastedX)
     const y = editTargetYTocanvasY(pastedY)
     ctx.setLineDash([4, 8])
     ctx.strokeStyle = '#0ff'
     ctx.strokeRect(x, y, pastedWidth * zoomF, pastedHeight * zoomF)
}


function updateCanvas() {
     ctx.clearRect(0, 0, canvas.width, canvas.height)
     ctx.fillStyle = '#aaa'
     const w = editTarget.width * zoomF
     const h = editTarget.height * zoomF
     const tileSize = 16 * zoomF

     ctx.save()
     ctx.beginPath()
     ctx.rect(offsetX, offsetY, w, h)
     ctx.clip()
     let row = 0
     for (let y = offsetY; y < offsetY + h; y += tileSize) {
          for (let x = offsetX + ((row % 2 === 0) ? 0 : tileSize); x < offsetX + w; x += tileSize * 2) {
               ctx.fillRect(x, y, tileSize, tileSize)
          }
          row++
     }
     ctx.restore()

     ctx.drawImage(editTarget.canvas, 0, 0, editTarget.width, editTarget.height, offsetX, offsetY, w, h)
     if (gridCheckbox.checked && zoomF >= 0.5) {
          drawGrid()
     }
     
     if (selection) {
          drawSelection()
     }

     if (mode === pasteMode) {
          drawPastedRect()
     }

     if (mode === dotMode) {
          drawCursor()
     }
}
