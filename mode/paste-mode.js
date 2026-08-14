const pasteMode = {
     onpointerdown: e => {
          if (e.button === 0) {
               const x = canvasXToEdutTargetX(e.offsetX)
               const y = canvasYToEdutTargetY(e.offsetY)
               if (pastedX <= x && x < pastedX + pastedWidth
                    && pastedY <= y && y < pastedY + pastedHeight
               ) {
                    isPastedImageMoving = true
                    pastedMoveX = x
                    pastedMoveY = y
               }
          }
     },
     onpointerup: e => {
          if (e.button === 0) {
               isPastedImageMoving = false
          }
     },
     onpointermove: e => {
          if (isPastedImageMoving) {
               x = canvasXToEdutTargetX(e.offsetX)
               y = canvasYToEdutTargetY(e.offsetY)
               pastedX += x - pastedMoveX
               pastedY += y - pastedMoveY
               pastedMoveX = x
               pastedMoveY = y
               updateEditTarge()
               updateCanvas()
          }
     }
}
