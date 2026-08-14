const selectMode = {
     onpointerdown: e => {
          if (e.button === 0) {
               isSelecting = true
               const x = canvasXToEdutTargetX(e.offsetX)
               const y = canvasYToEdutTargetY(e.offsetY)
               selection = [x, y, x, y]
          }
     },
     onpointerup: e => {
          if (e.button === 0) {
               isSelecting = false
          }
     },
     onpointermove: e => {
          if (isSelecting) {
               const x = canvasXToEdutTargetX(e.offsetX)
               const y = canvasYToEdutTargetY(e.offsetY)
               selection[2] = x
               selection[3] = y
               updateCanvas()
          }
     }
}
