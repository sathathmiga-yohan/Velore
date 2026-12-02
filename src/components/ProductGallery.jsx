import { useLayoutEffect, useRef, useState } from 'react'
import { X, ZoomIn, ZoomOut } from 'lucide-react'

export default function ProductGallery({ product, reducedMotion }) {
  const dialog = useRef(null)
  const close = useRef(null)
  const imageScroll = useRef(null)
  const [previewZoom, setPreviewZoom] = useState(false)
  const [zoomed, setZoomed] = useState(false)

  useLayoutEffect(() => {
    const frame = imageScroll.current
    if (!dialog.current.open) return
    frame.scrollTo(
      zoomed ? (frame.scrollWidth - frame.clientWidth) / 2 : 0,
      zoomed ? (frame.scrollHeight - frame.clientHeight) / 2 : 0,
    )
  }, [zoomed])

  return (
    <div className="product-gallery" data-studio={product.studioImage || undefined}>
      <button
        className="product-photo"
        type="button"
        aria-label={`View full-screen image of ${product.name}`}
        aria-haspopup="dialog"
        data-preview-zoom={previewZoom && !reducedMotion ? true : undefined}
        onPointerEnter={(event) => setPreviewZoom(event.pointerType === 'mouse')}
        onPointerLeave={() => setPreviewZoom(false)}
        onClick={() => {
          dialog.current.showModal()
          close.current.focus({ preventScroll: true })
        }}
      >
        <span className="product-photo-reveal">
          <img src={product.image} alt={product.alt} decoding="async" fetchPriority="high" />
        </span>
        <span className="product-photo-action" aria-hidden="true"><ZoomIn size={20} /></span>
      </button>

      <dialog className="product-viewer" ref={dialog} aria-labelledby="product-viewer-title" onClose={() => setZoomed(false)}>
        <div className="product-viewer-layout">
          <header className="product-viewer-toolbar">
            <p id="product-viewer-title">{product.name}</p>
            <button type="button" aria-pressed={zoomed} aria-label={zoomed ? 'Zoom out' : 'Zoom in'} onClick={() => setZoomed(!zoomed)}>
              {zoomed ? <ZoomOut size={21} /> : <ZoomIn size={21} />}
            </button>
            <form method="dialog">
              <button type="submit" aria-label="Close image viewer" ref={close}><X size={23} /></button>
            </form>
          </header>
          <div className="product-viewer-scroll" ref={imageScroll} data-zoomed={zoomed} tabIndex={zoomed ? 0 : undefined} role="region" aria-label="Watch photograph">
            <img src={product.image} alt={product.alt} loading="lazy" decoding="async" />
          </div>
        </div>
      </dialog>
    </div>
  )
}
