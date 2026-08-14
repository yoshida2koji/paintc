const dotMode = {
     init: () => {
          if (!drawStartX) drawStartX = 0
          if (!drawStartY) drawStartY = 0
          updateCanvas()
     },
     onpointerdown: e => {
          if (elements.rightButtonSpuit.checked && e.button === 2) {
               spuit1(e.offsetX, e.offsetY, 0)
          } else if (e.button === 0 || e.button === 2) {
               const x = canvasXToEdutTargetX(e.offsetX)
               const y = canvasYToEdutTargetY(e.offsetY)
               drawStartX = x
               drawStartY = y
               updateCanvas()
          }
     },
     onkeydown: e => {
          if (e.ctrlKey) {
               const num = parseInt(e.key)
               if (!isNaN(num)) {
                    e.preventDefault()
                    const colorIndex = num === 0 ? 9 : num - 1
                    _spuit1(drawStartX, drawStartY, colorIndex)
               }
          } else {
               if (!e.altKey && !e.metaKey) {
                    switch (e.key) {
                    case 'ArrowLeft':
                         if (drawStartX > 0) {
                              drawStartX--
                              updateCanvas()
                         }
                         break
                    case 'ArrowRight':
                         if (drawStartX < editTarget.width - 1) {
                              drawStartX++
                              updateCanvas()
                         }
                         break
                    case 'ArrowUp':
                         if (drawStartY > 0) {
                              drawStartY--
                              updateCanvas()
                         }
                         break
                    case 'ArrowDown':
                         if (drawStartY < editTarget.height - 1) {
                              drawStartY++
                              updateCanvas()
                         }
                         break
                    default:
                         const num = parseInt(e.key)
                         if (!isNaN(num)) {
                              const colorIndex = num === 0 ? 9 : num - 1
                              putPixel(drawStartX, drawStartY, palette[colorIndex])
                         }
                    }
               }
          }
     }
}
