const fillMode = {
     onpointerdown: e => {
          if (e.button === 0 || e.button === 2) {
               editTarget.beforeEdit()
               drawColor = e.button === 0 ? color1 : color2
               if (editTarget.fillSameColor(canvasXToEdutTargetX(e.offsetX), canvasYToEdutTargetY(e.offsetY),
                    drawColor, alpha, lineWidth)
               ) {
                    updateEditTarge()
                    updateCanvas()
               }
          }
     },
}
