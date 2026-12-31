import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react"

import {
  CATARO_META,
  buildWhatsAppUrl,
  formatCOP,
} from "../data/catalogoAdapter"

function prefiereMovimientoReducido() {
  return window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches
}

/* -------------------------------------------------------
   Araña CATARO
------------------------------------------------------- */

function SpiderMark({ className = "w-14 h-12" }) {
  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <ellipse
        cx="60"
        cy="48"
        rx="9"
        ry="15"
        fill="currentColor"
      />

      <circle
        cx="60"
        cy="30"
        r="6"
        fill="currentColor"
      />

      <path
        d="
          M52 38L24 14L12 34
          M51 45L18 39L7 60
          M52 53L22 65L16 84
          M55 59L38 80L35 89
          M68 38L96 14L108 34
          M69 45L102 39L113 60
          M68 53L98 65L104 84
          M65 59L82 80L85 89
        "
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* -------------------------------------------------------
   Reveal on Scroll
   Un único observer para el catálogo.
------------------------------------------------------- */

function useEditorialReveal(rootRef, seccionActiva) {
  useEffect(() => {
    const root = rootRef.current

    if (!root) return

    const elementos = Array.from(
      root.querySelectorAll("[data-reveal]")
    )

    if (
      !("IntersectionObserver" in window) ||
      prefiereMovimientoReducido()
    ) {
      elementos.forEach((elemento) => {
        elemento.classList.remove("reveal-pending")
        elemento.classList.add("reveal-visible")
      })

      return
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          entry.target.classList.remove("reveal-pending")
          entry.target.classList.add("reveal-visible")

          currentObserver.unobserve(entry.target)
        })
      },
      {
        root: null,
        threshold: 0.08,
        rootMargin: "0px 0px 0px 0px",
      }
    )

    elementos.forEach((elemento) => {
      if (elemento.classList.contains("reveal-visible")) {
        return
      }

      const rect = elemento.getBoundingClientRect()

      /*
        Los elementos que ya están a la vista permanecen
        visibles. Esto evita parpadeos durante la carga.
      */

      if (rect.top < window.innerHeight) {
        elemento.classList.remove("reveal-pending")
        elemento.classList.add("reveal-visible")
        return
      }

      elemento.classList.add("reveal-pending")
      observer.observe(elemento)
    })

    return () => {
      observer.disconnect()

      elementos.forEach((elemento) => {
        elemento.classList.remove("reveal-pending")
      })
    }
  }, [rootRef, seccionActiva])
}

/* -------------------------------------------------------
   Modal fotográfico
   Dialog nativo con cierre animado y gestión de foco.
------------------------------------------------------- */

function PhotoModal({ foto, onClose }) {
  const dialogRef = useRef(null)
  const closeTimerRef = useRef(null)
  const [cerrando, setCerrando] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    const elementoAnterior = document.activeElement
    const overflowAnterior = document.body.style.overflow

    dialog.showModal()
    document.body.style.overflow = "hidden"

    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current)
      }

      if (dialog.open) {
        dialog.close()
      }

      document.body.style.overflow = overflowAnterior

      if (elementoAnterior instanceof HTMLElement) {
        elementoAnterior.focus({
          preventScroll: true,
        })
      }
    }
  }, [])

  const cerrar = () => {
    if (cerrando) return

    if (prefiereMovimientoReducido()) {
      onClose()
      return
    }

    setCerrando(true)

    closeTimerRef.current = window.setTimeout(() => {
      onClose()
    }, 200)
  }

  return (
    <dialog
      ref={dialogRef}
      className={`cataro-photo-dialog ${
        cerrando ? "is-closing" : ""
      }`}
      aria-labelledby="cataro-photo-title"
      onCancel={(event) => {
        event.preventDefault()
        cerrar()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          cerrar()
        }
      }}
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <p className="font-cataro text-[10px] uppercase tracking-[0.2em] text-cataro-gray">
              Archivo CATARO
            </p>

            <h2
              id="cataro-photo-title"
              className="font-editorial text-2xl leading-tight"
            >
              {foto.titulo}
            </h2>
          </div>

          <button
            type="button"
            onClick={cerrar}
            autoFocus
            className="cataro-action px-4 py-2 rounded-full border border-cataro-paper bg-cataro-paper text-cataro-ink text-xs font-cataro font-bold uppercase"
          >
            Cerrar
          </button>
        </div>

        <img
          src={foto.src}
          alt={foto.titulo}
          className="cataro-modal-image"
        />
      </div>
    </dialog>
  )
}

/* -------------------------------------------------------
   Tarjeta de producto
------------------------------------------------------- */

function ProductCard({
  item,
  index,
  onAbrirFoto,
  onAbrir3DBolso,
}) {
  return (
    <div
      data-reveal
      style={{
        "--reveal-delay": `${(index % 3) * 80}ms`,
      }}
    >
      <article className="cataro-product-card cataro-card-shadow rounded-[28px] p-4 flex flex-col justify-between">
        <div>
          {item.imagen ? (
            <button
              type="button"
              onClick={() =>
                onAbrirFoto({
                  src: item.imagen,
                  titulo: item.nombre,
                })
              }
              aria-label={`Ampliar fotografía de ${item.nombre}`}
              className="cataro-product-image w-full aspect-[4/5] rounded-[20px] flex items-center justify-center mb-4"
            >
              <img
                src={item.imagen}
                alt={`${item.nombre} ${item.color || ""}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </button>
          ) : (
            <div className="cataro-product-image w-full aspect-[4/5] rounded-[20px] flex items-center justify-center mb-4">
              <span className="font-cataro text-xs font-semibold uppercase px-3 text-center text-cataro-ink/60">
                {item.id}.jpg
              </span>
            </div>
          )}

          <div className="flex items-baseline justify-between gap-2 px-1">
            <h3 className="font-cataro font-extrabold italic text-lg uppercase leading-tight">
              {item.nombre}
            </h3>

            <span className="font-cataro font-extrabold italic text-base whitespace-nowrap">
              {formatCOP(item.precio)}
            </span>
          </div>

          <p className="font-cataro italic text-xs uppercase text-cataro-gray px-1 mt-1">
            {item.color || item.material || "EDICIÓN"}
          </p>

          {item.talla && (
            <p className="font-cataro text-[11px] uppercase tracking-wider text-cataro-gray px-1 mt-0.5">
              TALLA: {item.talla}
            </p>
          )}
        </div>

        <div className="mt-4 space-y-2">
          <a
            href={buildWhatsAppUrl(item)}
            target="_blank"
            rel="noreferrer"
            className="cataro-action block w-full text-center py-2.5 rounded-full border border-cataro-paper/35 bg-cataro-ink text-cataro-paper text-xs font-cataro font-bold italic uppercase tracking-[0.16em] underline underline-offset-4"
          >
            COMPRA AQUÍ
          </a>

          {item.tiene_3d && (
            <button
              type="button"
              onClick={() => onAbrir3DBolso(item)}
              className="cataro-action w-full py-2.5 rounded-full border border-cataro-paper bg-cataro-paper text-cataro-ink text-[11px] font-cataro font-bold uppercase tracking-wider hover:bg-cataro-gray"
            >
              Ver en Modelador 3D
            </button>
          )}
        </div>
      </article>
    </div>
  )
}

/* -------------------------------------------------------
   Catálogo principal
------------------------------------------------------- */

export default function CatalogoCanva({
  items,
  onAbrir3DBolso,
}) {
  const rootRef = useRef(null)
  const filterTimerRef = useRef(null)
  const feedbackTimerRef = useRef(null)
  const arrivalTimerRef = useRef(null)
  const scrollFrameRef = useRef(null)

  const [seccionActiva, setSeccionActiva] = useState(null)
  const [fotoModal, setFotoModal] = useState(null)
  const [filtrando, setFiltrando] = useState(false)
  const [feedback3D, setFeedback3D] = useState(null)

  useEditorialReveal(rootRef, seccionActiva)

  const itemsFiltrados = seccionActiva
    ? items.filter(
        (item) => item.seccion_canva === seccionActiva
      )
    : []

  const scrollAlCatalogo = useCallback(() => {
    if (scrollFrameRef.current) {
      window.cancelAnimationFrame(scrollFrameRef.current)
    }

    scrollFrameRef.current = window.requestAnimationFrame(() => {
      document
        .getElementById("catalogo-grid-canva")
        ?.scrollIntoView({
          behavior: prefiereMovimientoReducido()
            ? "instant"
            : "smooth",
          block: "start",
        })
    })
  }, [])

  /* -----------------------------------------------------
     Filtrado fluido
  ----------------------------------------------------- */

  const irASeccion = (seccionId) => {
    if (filterTimerRef.current) {
      window.clearTimeout(filterTimerRef.current)
      filterTimerRef.current = null
    }

    if (seccionId === seccionActiva) {
      setFiltrando(false)
      scrollAlCatalogo()
      return
    }

    if (
      !seccionActiva ||
      prefiereMovimientoReducido()
    ) {
      setFiltrando(false)
      setSeccionActiva(seccionId)
      scrollAlCatalogo()
      return
    }

    setFiltrando(true)

    filterTimerRef.current = window.setTimeout(() => {
      setSeccionActiva(seccionId)
      setFiltrando(false)
      filterTimerRef.current = null

      scrollAlCatalogo()
    }, 160)
  }

  const ocultarSeccion = () => {
    if (filterTimerRef.current) {
      window.clearTimeout(filterTimerRef.current)
      filterTimerRef.current = null
    }

    setFiltrando(false)
    setSeccionActiva(null)
  }

  /* -----------------------------------------------------
     Feedback hacia el Modelador 3D
     Conserva el callback original de App.jsx.
  ----------------------------------------------------- */

  const abrirModelador = (item) => {
    if (feedbackTimerRef.current) {
      window.clearTimeout(feedbackTimerRef.current)
    }

    if (arrivalTimerRef.current) {
      window.clearTimeout(arrivalTimerRef.current)
    }

    const destino = document.getElementById(
      "configurador-3d-bolsos"
    )

    setFeedback3D(item.nombre)

    if (destino) {
      destino.classList.remove("cataro-3d-arrived")

      /*
        Reinicia la animación si se abre otro producto
        mientras la sección ya está resaltada.
      */

      void destino.offsetWidth

      destino.classList.add("cataro-3d-arrived")

      arrivalTimerRef.current = window.setTimeout(() => {
        destino.classList.remove("cataro-3d-arrived")
      }, 1600)
    }

    onAbrir3DBolso(item)

    feedbackTimerRef.current = window.setTimeout(() => {
      setFeedback3D(null)
    }, 1800)
  }

  useEffect(() => {
    return () => {
      if (filterTimerRef.current) {
        window.clearTimeout(filterTimerRef.current)
      }

      if (feedbackTimerRef.current) {
        window.clearTimeout(feedbackTimerRef.current)
      }

      if (arrivalTimerRef.current) {
        window.clearTimeout(arrivalTimerRef.current)
      }

      if (scrollFrameRef.current) {
        window.cancelAnimationFrame(scrollFrameRef.current)
      }

      document
        .getElementById("configurador-3d-bolsos")
        ?.classList.remove("cataro-3d-arrived")
    }
  }, [])

  return (
    <div
      ref={rootRef}
      className="w-full bg-cataro-paper text-cataro-ink"
    >
      {/* Banda superior */}

      <div
        className="cataro-collection-band"
        aria-label="Nueva colección"
      >
        <div aria-hidden="true">
          <p className="cataro-collection-line">
            NUEVA COLECCIÓN
          </p>

          <p className="cataro-collection-line">
            NUEVA COLECCIÓN
          </p>

          <p className="cataro-collection-line">
            NUEVA COLECCIÓN
          </p>
        </div>
      </div>

      {/* Araña y logotipo */}

      <header className="bg-cataro-paper pt-4 pb-3 flex flex-col items-center">
        <SpiderMark
          className="w-16 h-12 text-cataro-ink cataro-spider"
        />

        <div className="w-full bg-cataro-ink text-cataro-paper mt-3 py-2.5 text-center">
          <h1 className="font-cataro font-extrabold italic tracking-[0.22em] text-3xl sm:text-5xl">
            {CATARO_META.nombre}
          </h1>
        </div>
      </header>

      {/* Fotografía editorial */}

      <section
        data-reveal
        className="max-w-xl mx-auto px-4 pt-3"
        aria-label="Editorial CATARO"
      >
        <div className="relative overflow-hidden rounded-[24px] bg-cataro-gray cataro-card-shadow">
          <img
            src={CATARO_META.heroImage}
            alt="CATARO Editorial"
            className="w-full h-[360px] sm:h-[430px] object-cover grayscale contrast-125"
            onError={(event) => {
              event.currentTarget.style.display = "none"
            }}
          />

          <div className="p-4 bg-cataro-ink text-cataro-paper flex flex-wrap items-center justify-between gap-3">
            <span className="font-cataro text-xs tracking-[0.18em] uppercase text-cataro-gray">
              Archivo / Colección Oficial
            </span>

            <a
              href="#configurador-3d-bolsos"
              className="cataro-action px-4 py-2 rounded-full border border-cataro-paper bg-cataro-paper text-cataro-ink text-xs font-cataro font-bold uppercase tracking-wider"
            >
              Ir al Modelador 3D de Bolsos
            </a>
          </div>
        </div>
      </section>

      {/* Cuatro píldoras de sección */}

      <nav
        aria-label="Categorías del catálogo"
        className="max-w-xl mx-auto px-4 py-6 grid grid-cols-2 gap-3.5"
      >
        {CATARO_META.seccionesCanva.map((sec, index) => {
          const activa = seccionActiva === sec.id

          return (
            <div
              key={sec.id}
              data-reveal
              style={{
                "--reveal-delay": `${index * 60}ms`,
              }}
            >
              <button
                type="button"
                aria-pressed={activa}
                aria-controls="catalogo-grid-canva"
                onClick={() => irASeccion(sec.id)}
                className="cataro-pill cataro-pill-shadow w-full h-full rounded-[22px] py-3.5 px-4 text-center"
              >
                {sec.labelTop && (
                  <span className="block font-editorial uppercase tracking-[0.12em] text-sm sm:text-base leading-none">
                    {sec.labelTop}
                  </span>
                )}

                <span className="block font-script text-2xl sm:text-3xl leading-tight -mt-0.5">
                  {sec.labelScript}
                </span>
              </button>
            </div>
          )
        })}
      </nav>

      {/* Lookbook circular */}

      <section
        aria-label="Lookbook CATARO"
        className="max-w-xl mx-auto px-4 pb-8 grid grid-cols-3 gap-3"
      >
        {CATARO_META.lookbookCirculos.map((src, index) => (
          <div
            key={src}
            data-reveal="circle"
            style={{
              "--reveal-delay": `${index * 100}ms`,
            }}
          >
            <button
              type="button"
              onClick={() =>
                setFotoModal({
                  src,
                  titulo: `Lookbook CATARO #${index + 1}`,
                })
              }
              aria-label={`Ampliar fotografía del lookbook ${index + 1}`}
              className="cataro-lookbook-button cataro-pill-shadow w-full aspect-square rounded-full overflow-hidden bg-cataro-gray border border-cataro-ink/15"
            >
              <img
                src={src}
                alt={`Lookbook ${index + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover grayscale contrast-125"
                onError={(event) => {
                  event.currentTarget.style.display = "none"
                }}
              />
            </button>
          </div>
        ))}
      </section>

      {/* Acerca de la Marca */}

      <section
        data-reveal="frame"
        className="max-w-xl mx-auto px-4 pb-10"
        aria-labelledby="cataro-brand-title"
      >
        <div className="bg-cataro-ink text-cataro-paper rounded-[34px] p-5 cataro-card-shadow">
          <div className="cataro-frame-ornate px-5 py-8 text-center">
            <p className="font-editorial uppercase tracking-[0.2em] text-xl leading-none">
              {CATARO_META.manifiestoMano.tituloTop}
            </p>

            <h2
              id="cataro-brand-title"
              className="font-script text-4xl leading-none mb-5"
            >
              {CATARO_META.manifiestoMano.tituloScript}
            </h2>

            <div className="space-y-4 font-cataro text-xs sm:text-sm leading-relaxed text-cataro-paper">
              {CATARO_META.manifiestoMano.parrafos.map(
                (parrafo) => (
                  <p key={parrafo}>{parrafo}</p>
                )
              )}

              <p className="font-semibold tracking-[0.14em] uppercase pt-2">
                {CATARO_META.manifiestoMano.cierre}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Catálogo filtrado */}

      <section
        id="catalogo-grid-canva"
        className="max-w-5xl mx-auto px-4 pb-12 scroll-mt-5"
        aria-label="Productos de la sección"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <p className="font-cataro text-xs uppercase tracking-[0.2em] text-cataro-ink/60">
              Catálogo
            </p>

            <h2 className="font-cataro font-extrabold italic text-2xl sm:text-3xl uppercase">
              {seccionActiva ||
                "Selecciona una categoría arriba"}
            </h2>
          </div>

          {seccionActiva && (
            <button
              type="button"
              onClick={ocultarSeccion}
              className="cataro-action px-4 py-2 rounded-full border border-cataro-ink text-xs font-cataro font-semibold uppercase tracking-wider hover:bg-cataro-ink hover:text-cataro-paper"
            >
              Ocultar sección
            </button>
          )}
        </div>

        {seccionActiva && (
          <div
            key={seccionActiva}
            className="cataro-grid-enter"
          >
            <div
              className={`cataro-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ${
                filtrando ? "is-filtering" : ""
              }`}
              aria-busy={filtrando}
            >
              {itemsFiltrados.map((item, index) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  index={index}
                  onAbrirFoto={setFotoModal}
                  onAbrir3DBolso={abrirModelador}
                />
              ))}
            </div>

            {itemsFiltrados.length === 0 && (
              <p className="font-cataro text-sm text-cataro-ink/60 py-6">
                No hay productos registrados en esta sección.
              </p>
            )}
          </div>
        )}
      </section>

      {/* Modal de fotografías */}

      {fotoModal && (
        <PhotoModal
          foto={fotoModal}
          onClose={() => setFotoModal(null)}
        />
      )}

      {/* Confirmación visual del Modelador 3D */}

      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {feedback3D && (
          <div className="cataro-3d-feedback">
            <p className="font-cataro text-[10px] uppercase tracking-[0.2em] text-cataro-gray">
              Laboratorio 3D
            </p>

            <p className="font-editorial text-xl font-semibold">
              Abriendo {feedback3D}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}