import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'

type SignatureCanvasProps = {
  value: string
  onChange: (value: string) => void
}

export function SignatureCanvas({ value, onChange }: SignatureCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const drawingRef = useRef(false)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrapper = wrapperRef.current
    if (!canvas || !wrapper) return

    const ratio = window.devicePixelRatio || 1
    const rect = wrapper.getBoundingClientRect()
    canvas.width = rect.width * ratio
    canvas.height = 220 * ratio
    canvas.style.width = `${rect.width}px`
    canvas.style.height = '220px'

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.scale(ratio, ratio)
    ctx.lineWidth = 2
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#0f172a'
    setIsReady(true)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !isReady) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    if (!value) return

    const image = new Image()
    image.onload = () => {
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
    }
    image.src = value
  }, [isReady, value])

  const getPoint = (event: PointerEvent | React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    }
  }

  const startDrawing = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const point = getPoint(event)
    drawingRef.current = true
    ctx.beginPath()
    ctx.moveTo(point.x, point.y)
  }

  const draw = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!drawingRef.current || !canvas || !ctx) return

    const point = getPoint(event)
    ctx.lineTo(point.x, point.y)
    ctx.stroke()
  }

  const stopDrawing = () => {
    const canvas = canvasRef.current
    if (!drawingRef.current || !canvas) return
    drawingRef.current = false
    onChange(canvas.toDataURL('image/png'))
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    onChange('')
  }

  return (
    <div className='space-y-3'>
      <div
        ref={wrapperRef}
        className='rounded-xl border bg-white shadow-xs'
      >
        <canvas
          ref={canvasRef}
          className='block w-full touch-none rounded-xl'
          onPointerDown={startDrawing}
          onPointerMove={draw}
          onPointerUp={stopDrawing}
          onPointerLeave={stopDrawing}
        />
      </div>
      <div className='flex items-center justify-between'>
        <p className='text-sm text-muted-foreground'>
          Assine com mouse ou toque.
        </p>
        <Button variant='outline' type='button' onClick={clearCanvas}>
          Limpar
        </Button>
      </div>
    </div>
  )
}
