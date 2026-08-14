class EditTarget {
     canvas
     ctx
     imageData
     data

     undoLimit = 10
     undoStack = []
     redoStack = []

     isComposite = true

     constructor(image, w, h) {
          this.canvas = document.createElement('canvas')
          this.canvas.width = w || image.width
          this.canvas.height  = h || image.height
          this.ctx = this.canvas.getContext('2d', { willReadFrequently: true })
          this.ctx.imageSmoothingEnabled = false
          if (image) {
               this.ctx.drawImage(image, 0, 0)
               this.imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height)
          } else {
               this.imageData = this.ctx.createImageData(this.canvas.width, this.canvas.height)
          }
          this.data = this.imageData.data
          if (!image) {
               this.clear()
          }
     }
     
     get width() {
          return this.canvas.width
     }

     get height() {
          return this.canvas.height
     }

     beforeEdit() {
          if (this.undoStack.length >= this.undoLimit) {
               this.undoStack.shift()
          }
          this.undoStack.push(this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height))
          this.redoStack = []
     }

     undo() {
          if (this.undoStack.length === 0) return
          this.redoStack.push(this.imageData)
          this.imageData = this.undoStack.pop()
          this.data = this.imageData.data
     }

     redo() {
          if (this.redoStack.length === 0) return
          this.undoStack.push(this.imageData)
          this.imageData = this.redoStack.pop()
          this.data = this.imageData.data
     }
     
     clear() {
          for (let y = 0; y < this.canvas.height; y++) {
               for (let x = 0; x < this.canvas.width; x++) {
                    const index = this.index(x, y)
                    this.data[index] = 255
                    this.data[index + 1] = 255
                    this.data[index + 2] = 255
                    this.data[index + 3] = 255
               }
          }
     }
     
     copyFromImageData(x1, y1, x2, y2, r) {
          x1 -= r
          y1 -= r
          x2 += r
          y2 += r
          if (x1 < 0) x1 = 0
          if (y1 < 0) y1 = 0
          if (x2 >= this.canvas.width) x2 = this.canvas.width - 1
          if (y2 >= this.canvas.height) y2 = this.canvas.height - 1
          if (x2 - x1 <= 0) return
          if (y2 - y1 <= 0) return
          const w = x2 - x1 + 1
          const h = y2 - y1 + 1
          const src = this.ctx.getImageData(x1, y1, w, h).data
          const stride = (this.canvas.width - w) * 4
          let index = this.index(x1, y1)
          let srcIndex = 0
          for (let y = 0; y < h; y++) {
               for (let x = 0; x < w; x++) {
                    this.data[index++] = src[srcIndex++]
                    this.data[index++] = src[srcIndex++]
                    this.data[index++] = src[srcIndex++]
                    this.data[index++] = src[srcIndex++]
               }
              index += stride
          }
     }

     index(x, y) {
          return (y * this.canvas.width + x) * 4
     }

     colorEqual(c, index) {
          return c[0] === this.data[index]
               && c[1] === this.data[index + 1]
               && c[2] === this.data[index + 2]
               && c[3] === this.data[index + 3]
     }

     colorEqualWithAlpha(c, a, index) {
          return c[0] === this.data[index]
               && c[1] === this.data[index + 1]
               && c[2] === this.data[index + 2]
               && a === this.data[index + 3]
     }

     colorAt(x, y) {
          const index = this.index(x, y)
          return this.data.subarray(index, index + 4)
     }

     setPixelSimple(i, c, a) {
          this.data[i] = c[0]
          this.data[i + 1] = c[1]
          this.data[i + 2] = c[2]
          this.data[i + 3] = a
     }

     composite(cf, cb, af, ab, a) {
          return Math.min(255, Math.floor(cf * af + cb * ab * (1.0 - af) / a))
     }
     
     setPixelComposite(i, c, a) {
          const prevData = this.undoStack[this.undoStack.length - 1].data
          const ab = Math.floor(prevData[i + 3]/ 255)
          const newAlpha = a + ab * (1.0 - a)
          this.data[i] = this.composite(c[0], prevData[i], a, ab, newAlpha)
          this.data[i + 1] = this.composite(c[1], prevData[i + 1], a, ab, newAlpha)
          this.data[i + 2] = this.composite(c[2], prevData[i + 2], a, ab, newAlpha)
          this.data[i + 3] = Math.min(255, newAlpha * 255)
     }

     setPixel(i, c, a) {
          if (this.isComposite) {
               if (alpha >= 1.0) {
                    this.setPixelSimple(i, c, 255)
               } else {
                    this.setPixelComposite(i, c, a)
               }
          } else {
               this.setPixelSimple(i, c, Math.floor(a * 255))
          }
          
     }

     fillCircle = (cx, cy, r, color, alpha) => {
          const x1 = cx - r, y1 = cy - r, x2 = cx + r, y2 = cy + r
          const r2 = r * r
          for (let y = y1; y <= y2; y++) {
               const dy = y - cy
               const dy2 = dy * dy
               for (let x = x1; x <= x2; x++) {
                    const dx = x - cx
                    const dx2 = dx * dx
                    if (dx2 + dy2 > r2) continue

                    this.setPixel(this.index(x, y), color, alpha)
               }
          }
     }

     fillCircleR = (cx, cy, r, color, alpha) => {
          this.fillCircle(cy, cx, r, color, alpha)
     }
     
     fillRect = (x1, y1, x2, y2, color, alpha) => {
          if (x1 < 0) x1 = 0
          if (y1 < 0) y1 = 0
          if (x2 >= this.canvas.width) x2 = this.canvas.width -1
          if (y2 >= this.canvas.height) y2 = this.canvas.height -1
          
          for (let i = y1; i <= y2; i++) {
               let index = this.index(x1, i)
               for (let j = x1; j <= x2; j++) {
                    this.setPixel(index, color, alpha)
                    index += 4
               }
          }
     }

     fillRectR = (y1, x1, y2, x2, color, alpha) => {
          this.fillRect(x1, y1, x2, y2, color, alpha)
     }
     
     drawLine2(s, e, n, abs, sign, fillFn, r1, r2, color, alpha) {
          let b = 0
          for (let m = s; m <= e; m++) {
               fillFn(m, n, r1, color, alpha)
               b += abs
               if (b >= 0.5) {
                    n += sign
                    b -= 1
               }
          }
     }

     drawLine1(x1, y1, x2, y2, r1, r2, color, alpha) {
          if (y1 === y2) {
               this.fillCircle(x1, y1, r1, color, alpha)
               this.fillCircle(x2, y1, r1, color, alpha)
               this.fillRect(x1, y1 - r1, x2, y1 + r2, color, alpha)
          } else {
               const a = (y2 - y1) / (x2 - x1)
               const absA = Math.abs(a)
               if (absA < 1) {
                    this.drawLine2(x1, x2, y1, absA, Math.sign(a), this.fillCircle, r1, r2, color, alpha)
               } else if (absA > 1) {
                    const ra = 1 / a
                    if (y1 < y2) {
                         this.drawLine2(y1, y2, x1, Math.abs(ra), Math.sign(ra), this.fillCircleR, r1, r2, color, alpha)
                    } else {
                         this.drawLine2(y2, y1, x2, Math.abs(ra), Math.sign(ra), this.fillCircleR, r1, r2, color, alpha)
                    }
               } else {
                    let y = y1
                    const signA = Math.sign(a)
                    for (let x = x1; x <= x2; x++) {
                         this.fillCircle(x, y, r1, color, alpha)
                         y += signA
                    }
               }
          }
     }

     drawLine(x1, y1, x2, y2, color, alpha, lineWidth) {
          const r = (lineWidth - 1) / 2
          const r1 = Math.floor(r)
          const r2 = Math.ceil(r)
          if (x1 < x2) {
               this.drawLine1(x1, y1, x2, y2, r1, r2, color, alpha)
          } else if (x1 > x2){
               this.drawLine1(x2, y2, x1, y1, r1, r2, color, alpha)
          } else {
               this.fillCircle(x1, y1, r1, color, alpha)
               this.fillCircle(x1, y2, r1, color, alpha)
               if (y1 < y2) {
                    this.fillRect(x1 - r1, y1, x1 + r2, y2, color, alpha)
               } else {
                    this.fillRect(x1 - r1, y2, x1 + r2, y1, color, alpha)
               }
          }
     }

     fillSameColor(x, y, color, alpha) {
          alpha = Math.floor(alpha * 255)
          const index = this.index(x, y)
          if (this.colorEqualWithAlpha(color, alpha, index)) return false
          const targetColor = this.data.slice(index, index + 4)
          
          const stack = [[x, y]]
          while (stack.length > 0) {
               const [x, y] = stack.pop()
               if (0 <= x && x < this.canvas.width && 0 <= y && y < this.canvas.height) {
                    const index = this.index(x, y)
                    if (this.colorEqual(targetColor, index)) {
                         this.data[index] = color[0]
                         this.data[index + 1] = color[1]
                         this.data[index + 2] = color[2]
                         this.data[index + 3] = alpha
                         
                         stack.push([x - 1, y])
                         stack.push([x, y - 1])
                         stack.push([x + 1, y])
                         stack.push([x, y + 1])
                    }
               }
          }
          return true
     }

     copyImage(sx, sy, ex, ey) {
          const w = ex - sx + 1
          const h = ey - sy + 1
     
          const copyCanvas = document.createElement('canvas')
          copyCanvas.width = w
          copyCanvas.height = h
          const copyCtx = copyCanvas.getContext('2d')
          copyCtx.drawImage(this.canvas, sx, sy, w, h, 0, 0, w, h)
     
          copyCanvas.toBlob(blob => {
               navigator.clipboard.write([new ClipboardItem({[blob.type]: blob})])
          }, 'image/png')
     }
     
     async saveImage(handle) {
          const file = await handle.getFile()
          this.canvas.toBlob(async (blob) => {
               const writable = await handle.createWritable()
               await writable.write(blob)
               writable.close()
          }, file.type)
     }

     async saveImageAs() {
          const handle = await showSaveFilePicker({type: [{accept: {'image/png': ['.png']}}]})
          await this.saveImage(handle)
          return handle
     }
     
     update() {
          this.ctx.putImageData(this.imageData, 0, 0)
     }

     drawImage(image, x, y) {
          this.ctx.drawImage(image, x, y)
     }
}
