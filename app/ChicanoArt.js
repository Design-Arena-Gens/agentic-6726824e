'use client'

import { useEffect, useRef } from 'react'

export default function ChicanoArt() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const width = canvas.width = 1200
    const height = canvas.height = 1600

    // Fill background
    ctx.fillStyle = '#000000'
    ctx.fillRect(0, 0, width, height)

    // Draw woman's face base shape
    const centerX = width / 2
    const centerY = height / 2

    // Face structure with realistic shading
    ctx.save()
    ctx.translate(centerX - 100, centerY - 50)

    // Face shape - three quarter view
    const drawFace = () => {
      // Base skin tone
      const gradient = ctx.createRadialGradient(120, 0, 50, 120, 80, 200)
      gradient.addColorStop(0, '#d4d4d4')
      gradient.addColorStop(0.3, '#b8b8b8')
      gradient.addColorStop(0.6, '#9a9a9a')
      gradient.addColorStop(1, '#7a7a7a')

      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.ellipse(120, 80, 140, 180, 0.1, 0, Math.PI * 2)
      ctx.fill()

      // Highlight on forehead and cheekbone
      const highlight = ctx.createRadialGradient(150, 30, 10, 150, 50, 80)
      highlight.addColorStop(0, 'rgba(230, 230, 230, 0.5)')
      highlight.addColorStop(1, 'rgba(230, 230, 230, 0)')
      ctx.fillStyle = highlight
      ctx.fillRect(100, 0, 100, 100)

      // Cheekbone highlight
      const cheekHighlight = ctx.createRadialGradient(160, 90, 10, 160, 90, 50)
      cheekHighlight.addColorStop(0, 'rgba(220, 220, 220, 0.4)')
      cheekHighlight.addColorStop(1, 'rgba(220, 220, 220, 0)')
      ctx.fillStyle = cheekHighlight
      ctx.fillRect(130, 60, 80, 80)

      // Shadows for depth
      ctx.fillStyle = 'rgba(60, 60, 60, 0.3)'
      ctx.beginPath()
      ctx.ellipse(70, 120, 40, 80, 0, 0, Math.PI * 2)
      ctx.fill()

      // Nose shadow
      ctx.fillStyle = 'rgba(80, 80, 80, 0.2)'
      ctx.beginPath()
      ctx.moveTo(140, 70)
      ctx.quadraticCurveTo(150, 100, 145, 130)
      ctx.lineTo(155, 130)
      ctx.quadraticCurveTo(160, 100, 150, 70)
      ctx.fill()

      // Neck
      const neckGradient = ctx.createLinearGradient(80, 240, 160, 280)
      neckGradient.addColorStop(0, '#9a9a9a')
      neckGradient.addColorStop(1, '#6a6a6a')
      ctx.fillStyle = neckGradient
      ctx.fillRect(80, 240, 80, 120)
    }

    // Eyes
    const drawEyes = () => {
      // Left eye (further)
      ctx.fillStyle = '#2a2a2a'
      ctx.beginPath()
      ctx.ellipse(100, 70, 15, 8, -0.1, 0, Math.PI * 2)
      ctx.fill()

      // Eye white highlight
      ctx.fillStyle = 'rgba(200, 200, 200, 0.3)'
      ctx.beginPath()
      ctx.ellipse(105, 69, 4, 3, 0, 0, Math.PI * 2)
      ctx.fill()

      // Right eye (closer)
      ctx.fillStyle = '#2a2a2a'
      ctx.beginPath()
      ctx.ellipse(160, 75, 18, 10, 0, 0, Math.PI * 2)
      ctx.fill()

      // Eye white highlight
      ctx.fillStyle = 'rgba(200, 200, 200, 0.3)'
      ctx.beginPath()
      ctx.ellipse(165, 74, 5, 4, 0, 0, Math.PI * 2)
      ctx.fill()

      // Pupils
      ctx.fillStyle = '#000'
      ctx.beginPath()
      ctx.arc(103, 71, 5, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(163, 76, 6, 0, Math.PI * 2)
      ctx.fill()

      // Light reflection
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)'
      ctx.beginPath()
      ctx.arc(164, 75, 2, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.arc(104, 70, 1.5, 0, Math.PI * 2)
      ctx.fill()
    }

    // Día de los Muertos tattoos
    const drawTattoos = () => {
      ctx.strokeStyle = '#c41e3a'
      ctx.lineWidth = 1.5
      ctx.lineCap = 'round'

      // Eye decoration - left
      ctx.beginPath()
      ctx.moveTo(80, 60)
      ctx.quadraticCurveTo(90, 55, 100, 60)
      ctx.quadraticCurveTo(90, 65, 80, 60)
      ctx.stroke()

      // Decorative lines around left eye
      for (let i = 0; i < 5; i++) {
        ctx.beginPath()
        ctx.moveTo(75 + i * 6, 65)
        ctx.lineTo(77 + i * 6, 75)
        ctx.stroke()
      }

      // Eye decoration - right
      ctx.beginPath()
      ctx.moveTo(145, 65)
      ctx.quadraticCurveTo(155, 60, 165, 65)
      ctx.quadraticCurveTo(155, 70, 145, 65)
      ctx.stroke()

      // Decorative lines around right eye
      for (let i = 0; i < 6; i++) {
        ctx.beginPath()
        ctx.moveTo(145 + i * 7, 70)
        ctx.lineTo(147 + i * 7, 80)
        ctx.stroke()
      }

      // Ornamental design on forehead
      ctx.beginPath()
      ctx.arc(130, 25, 8, 0, Math.PI * 2)
      ctx.stroke()

      // Decorative curves on forehead
      ctx.beginPath()
      ctx.moveTo(110, 30)
      ctx.quadraticCurveTo(120, 20, 130, 25)
      ctx.quadraticCurveTo(140, 20, 150, 30)
      ctx.stroke()

      // Lip decoration
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(130, 160)
      ctx.quadraticCurveTo(140, 155, 150, 160)
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(130, 168)
      ctx.quadraticCurveTo(140, 173, 150, 168)
      ctx.stroke()

      // Vertical lines on lips
      for (let i = 0; i < 5; i++) {
        ctx.beginPath()
        ctx.moveTo(132 + i * 4, 160)
        ctx.lineTo(132 + i * 4, 168)
        ctx.stroke()
      }

      // Cheek ornament
      ctx.beginPath()
      ctx.arc(180, 110, 12, 0, Math.PI * 2)
      ctx.stroke()

      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 * i) / 6
        ctx.beginPath()
        ctx.moveTo(180 + Math.cos(angle) * 12, 110 + Math.sin(angle) * 12)
        ctx.lineTo(180 + Math.cos(angle) * 18, 110 + Math.sin(angle) * 18)
        ctx.stroke()
      }
    }

    // Lips
    const drawLips = () => {
      ctx.fillStyle = '#8a6a6a'
      ctx.beginPath()
      ctx.ellipse(140, 164, 20, 8, 0, 0, Math.PI * 2)
      ctx.fill()

      // Lip highlight
      ctx.fillStyle = 'rgba(160, 120, 120, 0.4)'
      ctx.beginPath()
      ctx.ellipse(140, 161, 15, 4, 0, 0, Math.PI)
      ctx.fill()
    }

    // Hair
    const drawHair = () => {
      ctx.fillStyle = '#1a1a1a'
      ctx.beginPath()
      ctx.ellipse(100, 20, 120, 100, -0.3, 0, Math.PI * 2)
      ctx.fill()

      // Hair highlights
      ctx.strokeStyle = 'rgba(80, 80, 80, 0.3)'
      ctx.lineWidth = 3
      for (let i = 0; i < 8; i++) {
        ctx.beginPath()
        ctx.moveTo(20 + i * 15, -20)
        ctx.quadraticCurveTo(30 + i * 15, 40, 25 + i * 15, 100)
        ctx.stroke()
      }
    }

    drawHair()
    drawFace()
    drawEyes()
    drawLips()
    drawTattoos()

    ctx.restore()

    // Draw rose
    const drawRose = (x, y, size) => {
      ctx.save()
      ctx.translate(x, y)

      // Rose petals - deep red
      const petalColors = ['#8b0000', '#a01a1a', '#c41e3a', '#e03e4e']

      // Outer petals
      for (let i = 0; i < 8; i++) {
        const angle = (Math.PI * 2 * i) / 8
        ctx.save()
        ctx.rotate(angle)
        ctx.fillStyle = petalColors[i % 4]
        ctx.beginPath()
        ctx.ellipse(size * 0.4, 0, size * 0.35, size * 0.25, 0, 0, Math.PI * 2)
        ctx.fill()

        // Petal shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)'
        ctx.beginPath()
        ctx.ellipse(size * 0.4, size * 0.05, size * 0.3, size * 0.2, 0, 0, Math.PI)
        ctx.fill()
        ctx.restore()
      }

      // Middle petals
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 * i) / 6 + 0.26
        ctx.save()
        ctx.rotate(angle)
        ctx.fillStyle = petalColors[(i + 2) % 4]
        ctx.beginPath()
        ctx.ellipse(size * 0.25, 0, size * 0.25, size * 0.18, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      // Inner petals
      for (let i = 0; i < 4; i++) {
        const angle = (Math.PI * 2 * i) / 4
        ctx.save()
        ctx.rotate(angle)
        ctx.fillStyle = '#c41e3a'
        ctx.beginPath()
        ctx.ellipse(size * 0.12, 0, size * 0.15, size * 0.12, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      // Center
      const centerGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 0.1)
      centerGrad.addColorStop(0, '#5a0000')
      centerGrad.addColorStop(1, '#2a0000')
      ctx.fillStyle = centerGrad
      ctx.beginPath()
      ctx.arc(0, 0, size * 0.1, 0, Math.PI * 2)
      ctx.fill()

      // Dewdrops
      const drawDewdrop = (dx, dy, dropSize) => {
        const dewGrad = ctx.createRadialGradient(dx, dy, 0, dx, dy, dropSize)
        dewGrad.addColorStop(0, 'rgba(255, 255, 255, 0.8)')
        dewGrad.addColorStop(0.4, 'rgba(200, 220, 255, 0.6)')
        dewGrad.addColorStop(1, 'rgba(150, 180, 220, 0.2)')
        ctx.fillStyle = dewGrad
        ctx.beginPath()
        ctx.arc(dx, dy, dropSize, 0, Math.PI * 2)
        ctx.fill()

        // Light reflection
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
        ctx.beginPath()
        ctx.arc(dx - dropSize * 0.3, dy - dropSize * 0.3, dropSize * 0.3, 0, Math.PI * 2)
        ctx.fill()
      }

      drawDewdrop(size * 0.3, -size * 0.2, 4)
      drawDewdrop(-size * 0.25, size * 0.3, 3.5)
      drawDewdrop(size * 0.1, size * 0.4, 3)

      ctx.restore()
    }

    drawRose(centerX + 200, centerY - 80, 60)

    // Baroque floral ornaments with metallic gold
    const drawFloralOrnaments = () => {
      const goldGradient = (x, y, r) => {
        const grad = ctx.createRadialGradient(x, y, 0, x, y, r)
        grad.addColorStop(0, '#ffd700')
        grad.addColorStop(0.5, '#daa520')
        grad.addColorStop(1, '#b8860b')
        return grad
      }

      ctx.lineWidth = 2.5

      // Top left ornaments
      ctx.strokeStyle = goldGradient(200, 150, 100)
      ctx.beginPath()
      ctx.moveTo(100, 100)
      ctx.bezierCurveTo(150, 50, 200, 80, 220, 120)
      ctx.bezierCurveTo(230, 140, 210, 160, 200, 150)
      ctx.stroke()

      // Flourish details
      ctx.lineWidth = 1.5
      for (let i = 0; i < 5; i++) {
        ctx.strokeStyle = goldGradient(180 + i * 10, 100 + i * 15, 30)
        ctx.beginPath()
        ctx.arc(180 + i * 10, 100 + i * 15, 8 + i * 2, 0, Math.PI * 2)
        ctx.stroke()
      }

      // Top right ornaments
      ctx.lineWidth = 2.5
      ctx.strokeStyle = goldGradient(1000, 150, 100)
      ctx.beginPath()
      ctx.moveTo(1100, 100)
      ctx.bezierCurveTo(1050, 50, 1000, 80, 980, 120)
      ctx.bezierCurveTo(970, 140, 990, 160, 1000, 150)
      ctx.stroke()

      // Right side flourishes
      ctx.lineWidth = 1.5
      for (let i = 0; i < 5; i++) {
        ctx.strokeStyle = goldGradient(1020 - i * 10, 100 + i * 15, 30)
        ctx.beginPath()
        ctx.arc(1020 - i * 10, 100 + i * 15, 8 + i * 2, 0, Math.PI * 2)
        ctx.stroke()
      }

      // Bottom ornaments
      ctx.lineWidth = 2.5
      ctx.strokeStyle = goldGradient(600, 1400, 150)
      ctx.beginPath()
      ctx.moveTo(400, 1450)
      ctx.bezierCurveTo(500, 1400, 700, 1400, 800, 1450)
      ctx.stroke()

      // Bottom flourishes
      for (let i = 0; i < 7; i++) {
        ctx.strokeStyle = goldGradient(420 + i * 60, 1420, 40)
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.moveTo(420 + i * 60, 1450)
        ctx.quadraticCurveTo(425 + i * 60, 1420, 430 + i * 60, 1450)
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(425 + i * 60, 1415, 6, 0, Math.PI * 2)
        ctx.stroke()
      }

      // Left side flowing ornaments
      ctx.lineWidth = 2
      ctx.strokeStyle = goldGradient(150, 600, 120)
      ctx.beginPath()
      ctx.moveTo(50, 400)
      ctx.bezierCurveTo(80, 500, 120, 600, 100, 700)
      ctx.bezierCurveTo(90, 750, 70, 800, 60, 850)
      ctx.stroke()

      // Left side leaves
      for (let i = 0; i < 4; i++) {
        ctx.strokeStyle = goldGradient(100, 450 + i * 120, 40)
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.moveTo(80 + i * 5, 450 + i * 120)
        ctx.quadraticCurveTo(120, 440 + i * 120, 130, 460 + i * 120)
        ctx.quadraticCurveTo(120, 480 + i * 120, 80 + i * 5, 470 + i * 120)
        ctx.stroke()
      }

      // Right side flowing ornaments
      ctx.lineWidth = 2
      ctx.strokeStyle = goldGradient(1050, 600, 120)
      ctx.beginPath()
      ctx.moveTo(1150, 400)
      ctx.bezierCurveTo(1120, 500, 1080, 600, 1100, 700)
      ctx.bezierCurveTo(1110, 750, 1130, 800, 1140, 850)
      ctx.stroke()

      // Right side leaves
      for (let i = 0; i < 4; i++) {
        ctx.strokeStyle = goldGradient(1100, 450 + i * 120, 40)
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.moveTo(1120 - i * 5, 450 + i * 120)
        ctx.quadraticCurveTo(1080, 440 + i * 120, 1070, 460 + i * 120)
        ctx.quadraticCurveTo(1080, 480 + i * 120, 1120 - i * 5, 470 + i * 120)
        ctx.stroke()
      }

      // "La Flor" text integrated into design
      ctx.font = 'italic bold 72px Georgia, serif'
      const textGrad = ctx.createLinearGradient(400, 1350, 800, 1350)
      textGrad.addColorStop(0, '#ffd700')
      textGrad.addColorStop(0.3, '#ffed4e')
      textGrad.addColorStop(0.5, '#ffd700')
      textGrad.addColorStop(0.7, '#daa520')
      textGrad.addColorStop(1, '#b8860b')
      ctx.fillStyle = textGrad
      ctx.textAlign = 'center'
      ctx.fillText('La Flor', 600, 1380)

      // Text glow effect
      ctx.shadowColor = 'rgba(255, 215, 0, 0.6)'
      ctx.shadowBlur = 20
      ctx.fillText('La Flor', 600, 1380)
      ctx.shadowBlur = 0

      // Gold accent swirls around text
      ctx.lineWidth = 2
      ctx.strokeStyle = goldGradient(450, 1350, 50)
      ctx.beginPath()
      ctx.arc(380, 1360, 25, 0, Math.PI * 2)
      ctx.stroke()

      ctx.strokeStyle = goldGradient(750, 1350, 50)
      ctx.beginPath()
      ctx.arc(820, 1360, 25, 0, Math.PI * 2)
      ctx.stroke()

      // Decorative dots with gold shimmer
      for (let i = 0; i < 8; i++) {
        const x = 350 + i * 70
        const y = 1330 - Math.abs(4 - i) * 10
        ctx.fillStyle = goldGradient(x, y, 8)
        ctx.beginPath()
        ctx.arc(x, y, 4, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    drawFloralOrnaments()

    // Soft focused lighting effect on face
    const lightGrad = ctx.createRadialGradient(centerX + 50, centerY - 50, 50, centerX + 50, centerY, 300)
    lightGrad.addColorStop(0, 'rgba(255, 245, 220, 0.08)')
    lightGrad.addColorStop(0.5, 'rgba(255, 245, 220, 0.02)')
    lightGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = lightGrad
    ctx.fillRect(0, 0, width, height)

  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        maxWidth: '100%',
        maxHeight: '100%',
        objectFit: 'contain'
      }}
    />
  )
}
