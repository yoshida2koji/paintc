const penMode = {
     onpointerdown: e => {
          if (elements.rightButtonSpuit.checked && e.button === 2) {
               isDrawing = false
               spuit1(e.offsetX, e.offsetY, 0)
          } else if (e.button === 0 || e.button === 2) {
               isDrawing = true
               drawColor = e.button === 0 ? color1 : color2
               const x = canvasXToEdutTargetX(e.offsetX)
               const y = canvasYToEdutTargetY(e.offsetY)
               putPixel(x, y, drawColor)
               drawStartX = x
               drawStartY = y
          }
     },
     onpointerup: e => {
          if (e.button === 0 || e.button === 2) {
               isDrawing = false
          }
     },
     onpointermove: e => {
          if (isDrawing) {
               const x = canvasXToEdutTargetX(e.offsetX)
               const y = canvasYToEdutTargetY(e.offsetY)
               editTarget.drawLine(drawStartX, drawStartY, x, y, drawColor, alpha, lineWidth)
               drawStartX = x
               drawStartY = y
               updateEditTarge()
               updateCanvas()
          }
     },
     onkeydown: e => {
          if (!e.ctrlKey && !e.altKey && !e.metaKey) {
               const num = parseInt(e.key)
               if (isNaN(num)) return
               if (num === 0) {
                    changeColor1(9)
               } else {
                    changeColor1(num - 1)
               }
          }
     }
}
