// keybind
document.addEventListener('keydown', e => {
     e.stopPropagation()
     let processed = true
     if (e.ctrlKey) {
          if (!e.altKey && !e.metaKey) {
               switch (e.key) {
               case 'z': undo(); break;
               case 'Z': redo(); break;
               case 'y': redo(); break;
               case '-': zoomOut(); e.preventDefault(); break;
               case '^': zoomIn(); e.preventDefault(); break;
               case '0': zoomCanvas(100), e.preventDefault(); break;
               case 'ArrowLeft': moveCanvas(Math.floor(offsetX + 10 * zoomF), offsetY); break;
               case 'ArrowRight': moveCanvas(Math.floor(offsetX - 10 * zoomF), offsetY); break;
               case 'ArrowUp': moveCanvas(offsetX, Math.floor(offsetY + 10 * zoomF)); break;
               case 'ArrowDown': moveCanvas(offsetX, Math.floor(offsetY - 10 * zoomF)); break;
               default: processed = false
               }
          } else {
               processed = false
          }
     } else {
          if (!e.altKey && !e.metaKey) {
               switch (e.key) {
               case 'p': changeMode(elements.pen, penMode); break;
               case 'd': changeMode(elements.dot, dotMode); break;
               case 'f': changeMode(elements.fill, fillMode); break;
               case 's': changeMode(elements.select, selectMode); break;
               case '-': setLineWidth(lineWidth - 1); break;
               case '^': setLineWidth(lineWidth + 1); break;
               case 'Escape':
                    if (mode === pasteMode) {
                         cancelPaste()
                         updateCanvas()
                    } else if (selection !== null) {
                         selection = null
                         updateCanvas()
                    }
                    break
               default: processed = false
               }
          } else {
               processed = false
          }
     }
     if (!processed && mode.onkeydown) {
          mode.onkeydown(e)
     }
})
