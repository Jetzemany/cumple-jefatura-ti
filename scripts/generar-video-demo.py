#!/usr/bin/env python3
"""
Genera `video-demo-cumple.mp4`: recorrido automatizado de CUMPLE — Jefatura de TI
en 1280x720 con narración en español de México.

Cómo funciona
-------------
1. Sintetiza cada bloque de narración con edge-tts y mide su duración.
2. Abre la app en Chromium (Playwright) y graba la pantalla con el screencast
   de DevTools, rellenando a 30 fps constantes con el reloj de pared.
3. Ejecuta el recorrido bloque por bloque: cada bloque dura al menos lo que
   dura su audio, y las acciones se reparten dentro de él (`b.hasta(0.6)`
   espera al 60 % de la frase). Se anota el instante real en que empezó.
4. Coloca cada clip de voz en el instante anotado (adelay) y lo une al video,
   así la sincronía no depende de estimaciones.

Uso
---
    python3 -m venv .venv-video
    .venv-video/bin/pip install playwright edge-tts static-ffmpeg
    .venv-video/bin/python -m playwright install chromium
    .venv-video/bin/python scripts/generar-video-demo.py            # build + preview local
    .venv-video/bin/python scripts/generar-video-demo.py --url https://cumple-jefatura-ti.vercel.app

Opciones: --voz es-MX-DaliaNeural · --salida otra.mp4 · --sin-build · --conservar-temporales
"""

from __future__ import annotations

import argparse
import asyncio
import base64
import json
import os
import queue
import re
import shutil
import signal
import subprocess
import sys
import tempfile
import threading
import time
import urllib.request
from dataclasses import dataclass
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ANCHO, ALTO, FPS = 1280, 720, 30
PUERTO = 4317
LEAD = 0.15  # s entre el inicio del bloque y el inicio de la voz
PAUSA = 0.45  # s de respiro al final de cada bloque

EVALUADORA = 'Mtra. Iris Nayeli Corona Aceves'
ROL_EVALUADORA = 'Docente evaluadora de la asignatura'

# ═══════════════════════════════ Narración ═══════════════════════════════
# Abreviaturas escritas como se pronuncian, para que la voz no las deletree mal.
NARRACION = {
    # ── Escena 1 · Inicio y congruencia ética y legal (Criterio 7)
    'intro': (
        'Esto es CUMPLE, Jefatura de TI: un juego serio sobre ética y legislación informática '
        'en México. Antes de jugar, el propio juego presenta su Aviso de Privacidad, redactado '
        'conforme a la ley de datos personales de 2025.'
    ),
    'nombre': (
        'Escribimos el nombre de la evaluadora, Maestra Iris Nayeli Corona Aceves, para que la '
        'constancia final salga a su nombre, y otorgamos el consentimiento expreso: el avance '
        'se guarda sólo en este navegador, nunca en un servidor.'
    ),
    'licencia': (
        'El código se publica bajo licencia M I T y el contenido bajo Creative Commons, con la '
        'autoría y los créditos documentados.'
    ),
    # ── Escena 2 · Mecánica, interfaz y Unidad I (Criterios 1, 5 y 6)
    'oficina': (
        'La Jefatura de TI es una oficina que se recorre: cinco zonas, del Cuarto de Servidores '
        'a Atención a Clientes. Se camina con el teclado o tocando el plano, y cada alerta roja '
        'es un caso pendiente.'
    ),
    'caso_u1': (
        'Vamos a Recursos Humanos: piden que el filtro de currículos descarte a mayores de '
        'cuarenta años. Consultamos la ficha constitucional del Expediente, y el reloj de '
        'jornada baja una unidad.'
    ),
    'decision_u1': (
        'Elegimos rediseñar el filtro sobre competencias verificables. Cae el sello de aprobado, '
        'y el dictamen explica la consecuencia, el fundamento y el matiz.'
    ),
    'sellado': (
        'De vuelta en la oficina, el caso queda sellado, los medidores se mueven y el ticker de '
        'noticias reacciona. El estante de Legal abre el Expediente completo.'
    ),
    # ── Escena 3 · Unidades II, III y IV (Criterios 2, 3 y 4)
    'unidad_2': (
        'Con la botonera uno, dos, tres, cuatro saltamos a la Unidad dos. En Atención a Clientes, '
        'un titular ejerce sus derechos ARCO conforme a la ley de 2025. En Dirección, quieren '
        'patentar un software que en México no se patenta: se registra ante el INDAUTOR y el '
        'algoritmo se protege como secreto industrial.'
    ),
    'unidad_3': (
        'Unidad tres, delitos informáticos. En el Cuarto de Servidores, un acceso ilícito al '
        'panel de administración, tipificado en el artículo doscientos once bis uno del Código '
        'Penal Federal. Y en Legal, una petición basada en el Convenio de Budapest: la ficha '
        'aclara que México sólo es observador, no Estado Parte.'
    ),
    'unidad_4': (
        'Unidad cuatro. El caso U cuatro, cero siete pide quitar el botón para cancelar '
        'suscripciones. Desde la reforma de diciembre de 2025 al artículo setenta y seis bis, '
        'la cancelación debe ser inmediata: elegimos cancelar por el mismo medio por el que '
        'se contrata.'
    ),
    'ia': (
        'El dictamen cita la fracción nueve y la ficha de patrones oscuros. La unidad incluye '
        'licenciamiento de software y ética en inteligencia artificial.'
    ),
    # ── Escena 4 · Compendio y Constancia final
    'compendio': (
        'El Compendio verifica la cobertura completa del temario: diez, catorce, catorce y diez '
        'casos. Cuarenta y ocho en total, con sesenta y ocho fichas legales.'
    ),
    'docente': (
        'El Modo evaluación docente revela la decisión correcta y su fundamento en cada caso.'
    ),
    'jornada': (
        'Cerramos la jornada del Acto cuatro recorriendo la oficina, caso por caso. Cada acierto '
        'encadena un multiplicador de racha y suma puntos; cada dictamen añade fichas al '
        'Expediente; y el registro interno guarda las decisiones que volverán en actos '
        'posteriores.'
    ),
    'fin_jornada': (
        'Mientras tanto, el reloj de jornada cambia de color al agotarse, porque no alcanza para '
        'todo. La pantalla de cierre resume el estado del área, la mejor racha y lo que quedó '
        'sin atender, con sus consecuencias: no decidir, también es decidir.'
    ),
    'constancia': (
        'Se emite la Constancia de Auditoría a nombre de la Maestra Iris Nayeli Corona Aceves, '
        'con el puntaje en la escala D G T y P y el desglose por unidad.'
    ),
    'final': (
        'CUMPLE: decidir qué es correcto, qué es legal, y qué hacer cuando no coinciden.'
    ),
}


# ═══════════════════════════════ Utilidades ═══════════════════════════════
def log(msg: str) -> None:
    print(f'[video] {msg}', flush=True)


def localizar_ffmpeg() -> tuple[str, str]:
    if not (shutil.which('ffmpeg') and shutil.which('ffprobe')):
        try:
            import static_ffmpeg  # type: ignore

            static_ffmpeg.add_paths(weak=True)
        except ImportError:
            pass
    ffmpeg, ffprobe = shutil.which('ffmpeg'), shutil.which('ffprobe')
    if not (ffmpeg and ffprobe):
        sys.exit('No se encontró ffmpeg/ffprobe. Instala `static-ffmpeg` en el venv o ffmpeg en el sistema.')
    return ffmpeg, ffprobe


def duracion(ffprobe: str, ruta: Path) -> float:
    salida = subprocess.run(
        [ffprobe, '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(ruta)],
        capture_output=True, text=True, check=True,
    )
    return float(salida.stdout.strip())


def cargar_contenido() -> dict:
    """Lee los casos y fichas reales del juego para no codificar respuestas a mano."""
    codigo = f"""
      const base = {json.dumps((RAIZ / 'src/data').as_uri())};
      const {{ ARTEFACTOS }} = await import(base + '/artefactos.js');
      const {{ FICHAS, obtenerFicha }} = await import(base + '/fichas.js');
      const casos = ARTEFACTOS.map((a) => ({{
        id: a.id, acto: a.acto, unidad: a.unidad, asunto: a.asunto, costo: a.costoTiempo,
        correcta: a.acciones.find((x) => x.dictamen.veredicto === 'correcta').etiqueta,
        fichas: a.fichasConsultables.map((f) => {{
          const x = obtenerFicha(f);
          return {{ id: f, ordenamiento: x.ordenamiento, articulo: x.articulo }};
        }}),
      }}));
      console.log(JSON.stringify({{ casos, totalFichas: FICHAS.length }}));
    """
    salida = subprocess.run(
        ['node', '--input-type=module', '-e', codigo], cwd=RAIZ, capture_output=True, text=True, check=True
    )
    datos = json.loads(salida.stdout)
    datos['por_id'] = {c['id']: c for c in datos['casos']}
    return datos


# ═══════════════════════════════ Grabador ═══════════════════════════════
class Grabador:
    """Convierte los cuadros del screencast (que sólo llegan cuando algo cambia)
    en un H.264 a FPS constantes, repitiendo el último cuadro según el reloj."""

    def __init__(self, ffmpeg: str, salida: Path):
        self.proc = subprocess.Popen(
            [
                ffmpeg, '-y', '-loglevel', 'error',
                '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', str(FPS), '-i', '-',
                '-vf', f'scale={ANCHO}:{ALTO}:flags=lanczos,format=yuv420p',
                # Captura «ultrafast»: casi no usa CPU, que en equipos modestos se
                # necesita para el navegador. La compresión buena se hace al final.
                '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '14', '-r', str(FPS),
                str(salida),
            ],
            stdin=subprocess.PIPE,
        )
        self.cola: queue.Queue = queue.Queue()
        self.hilo = threading.Thread(target=self._escribir, daemon=True)
        self.hilo.start()
        self.t0: float | None = None
        self.escritos = 0
        self.ultimo: bytes | None = None
        self.primer_cuadro = asyncio.Event()

    def _escribir(self) -> None:
        while True:
            item = self.cola.get()
            if item is None:
                break
            datos, veces = item
            for _ in range(veces):
                self.proc.stdin.write(datos)

    def ahora(self) -> float:
        return time.monotonic() - self.t0 if self.t0 is not None else 0.0

    def cuadro(self, datos: bytes) -> None:
        if self.t0 is None:
            self.t0 = time.monotonic()
            self.primer_cuadro.set()
        objetivo = int(self.ahora() * FPS)
        if self.ultimo is not None and objetivo > self.escritos:
            self.cola.put((self.ultimo, objetivo - self.escritos))
            self.escritos = objetivo
        self.ultimo = datos

    def cerrar(self) -> float:
        fin = int(self.ahora() * FPS) + 1
        if self.ultimo is not None and fin > self.escritos:
            self.cola.put((self.ultimo, fin - self.escritos))
            self.escritos = fin
        self.cola.put(None)
        self.hilo.join()
        self.proc.stdin.close()
        self.proc.wait()
        return self.escritos / FPS


# ═══════════════════════════════ Cursor visible ═══════════════════════════════
# El screencast no dibuja el puntero, así que se inyecta uno para que se vea qué se pulsa.
CURSOR_JS = r"""
(() => {
  const montar = () => {
    if (document.getElementById('__cursor_demo')) return;
    const c = document.createElement('div');
    c.id = '__cursor_demo';
    c.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24"><path d="M4 2l15 11-6.5 1.2L16 21l-3 1.4-3.4-6.9L4 20z" fill="#fff" stroke="#0f172a" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    // La transición hace que el puntero se deslice con un solo evento real de
    // mousemove: cada paso intermedio por CDP cuesta un viaje de ida y vuelta.
    Object.assign(c.style, {position:'fixed', left:'0', top:'0', zIndex:'2147483647', pointerEvents:'none',
      transform:'translate(640px,360px)', filter:'drop-shadow(0 2px 3px rgba(0,0,0,.5))',
      transition:'transform .55s cubic-bezier(.45,0,.25,1)', willChange:'transform'});
    document.body.appendChild(c);
    document.addEventListener('mousemove', (e) => {
      c.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 2}px)`;
    }, true);
    document.addEventListener('mousedown', (e) => {
      const r = document.createElement('div');
      Object.assign(r.style, {position:'fixed', left:(e.clientX-16)+'px', top:(e.clientY-16)+'px', width:'32px', height:'32px',
        borderRadius:'50%', border:'3px solid rgba(34,211,238,.9)', zIndex:'2147483646', pointerEvents:'none',
        transition:'transform .45s ease-out, opacity .45s ease-out'});
      document.body.appendChild(r);
      requestAnimationFrame(() => { r.style.transform = 'scale(1.9)'; r.style.opacity = '0'; });
      setTimeout(() => r.remove(), 500);
    }, true);
  };
  if (document.body) montar(); else document.addEventListener('DOMContentLoaded', montar);

  // Animaciones que corren dentro de la página (requestAnimationFrame), sin
  // depender de la latencia entre Python y el navegador.
  const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
  const contenedor = (el) => {
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const oy = getComputedStyle(n).overflowY;
      if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 1) return n;
    }
    return document.scrollingElement;
  };
  window.__demo = {
    desplazar(el, dy, ms) {
      const caja = contenedor(el);
      const desde = caja.scrollTop;
      const hasta = Math.max(0, Math.min(desde + dy, caja.scrollHeight - caja.clientHeight));
      return new Promise((listo) => {
        const t0 = performance.now();
        const paso = (t) => {
          const k = Math.min(1, (t - t0) / ms);
          const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          caja.scrollTop = desde + (hasta - desde) * e;
          k < 1 ? requestAnimationFrame(paso) : listo();
        };
        requestAnimationFrame(paso);
      });
    },
    async escribir(el, texto, ms) {
      const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      el.focus();
      for (let i = 1; i <= texto.length; i++) {
        set.call(el, texto.slice(0, i));
        el.dispatchEvent(new Event('input', { bubbles: true }));
        await esperar(ms);
      }
    },
  };
})();
"""


# Un solo viaje al navegador: si algún contenedor con scroll (o la ventana)
# recorta el elemento, lo desplaza a la vista; luego devuelve su caja. Sin esto,
# un botón tapado por el pie de un panel recibe el clic... el elemento de encima.
VISIBLE_Y_CAJA_JS = """el => {
  const r0 = el.getBoundingClientRect();
  let recortado = r0.top < 0 || r0.bottom > innerHeight;
  for (let p = el.parentElement; p && !recortado; p = p.parentElement) {
    if (/(auto|scroll|hidden)/.test(getComputedStyle(p).overflowY)) {
      const q = p.getBoundingClientRect();
      if (r0.top < q.top - 1 || r0.bottom > q.bottom + 1) recortado = true;
    }
  }
  if (recortado) el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  const r = el.getBoundingClientRect();
  return { x: r.x, y: r.y, width: r.width, height: r.height };
}"""


@dataclass
class Clip:
    clave: str
    ruta: Path
    dur: float


class Bloque:
    def __init__(self, rec: Grabador, clip: Clip):
        self.rec, self.clip = rec, clip
        self.inicio = rec.ahora()

    async def hasta(self, fraccion: float) -> None:
        """Espera hasta cierta fracción de la frase narrada."""
        objetivo = self.inicio + LEAD + self.clip.dur * fraccion
        espera = objetivo - self.rec.ahora()
        if espera > 0:
            await asyncio.sleep(espera)


# ═══════════════════════════════ Recorrido ═══════════════════════════════
class Demo:
    def __init__(self, page, rec: Grabador, clips: dict[str, Clip], contenido: dict):
        self.page, self.rec, self.clips, self.c = page, rec, clips, contenido
        self.linea: list[tuple[Clip, float]] = []
        self.x, self.y = ANCHO / 2, ALTO / 2

    # ── primitivas de interacción ──────────────────────────────────
    async def mover(self, x: float, y: float, deslizar: float = 0.6) -> None:
        """Un único mousemove real; el cursor visible se desliza por CSS."""
        await self.page.mouse.move(x, y)
        self.x, self.y = x, y
        await asyncio.sleep(deslizar)

    async def mover_a(self, loc, deslizar: float = 0.6) -> None:
        # Cada orden al navegador cuesta un viaje de ida y vuelta, que mientras
        # se graba en un equipo modesto llega a medio segundo: sólo se desplaza
        # la página cuando el elemento queda fuera de la vista. (Tampoco se usa
        # `scroll_into_view_if_needed`: espera a que el elemento esté quieto, y
        # las alertas del mapa nunca lo están.)
        await loc.wait_for(state='visible')
        caja = await loc.evaluate(VISIBLE_Y_CAJA_JS)
        await self.mover(caja['x'] + caja['width'] / 2, caja['y'] + caja['height'] / 2, deslizar)

    async def clic(self, loc, pausa: float = 0.15, deslizar: float = 0.6) -> None:
        await self.mover_a(loc, deslizar)
        await asyncio.sleep(pausa)
        # El puntero ya está encima: basta presionar y soltar.
        await self.page.mouse.down()
        await self.page.mouse.up()

    async def rueda(self, dy: float, duracion: float = 1.2) -> None:
        """Desplaza suavemente el contenedor que está bajo el cursor."""
        await self.page.evaluate(
            '([x, y, dy, ms]) => window.__demo.desplazar(document.elementFromPoint(x, y), dy, ms)',
            [self.x, self.y, dy, int(duracion * 1000)],
        )

    async def rueda_hasta(self, loc, y_objetivo: float, duracion: float = 1.5) -> None:
        """Desplaza suave hasta que `loc` quede a la altura indicada."""
        caja = await loc.bounding_box()
        if caja and caja['y'] > y_objetivo:
            await loc.evaluate(
                '(el, [dy, ms]) => window.__demo.desplazar(el, dy, ms)',
                [caja['y'] - y_objetivo, int(duracion * 1000)],
            )

    async def escribir(self, loc, texto: str, ms_por_letra: int = 55) -> None:
        await loc.evaluate('(el, [t, ms]) => window.__demo.escribir(el, t, ms)', [texto, ms_por_letra])

    def boton(self, nombre: str, exacto: bool = True):
        return self.page.get_by_role('button', name=nombre, exact=exacto).first

    def estacion(self, caso_id: str):
        """La persona que espera el caso en el mapa de la oficina."""
        return self.page.locator(f'[data-caso="{caso_id}"]')

    def ficha_consulta(self, caso_id: str, ficha_id: str):
        f = next(x for x in self.c['por_id'][caso_id]['fichas'] if x['id'] == ficha_id)
        return (
            self.page.locator('article button')
            .filter(has_text=f['ordenamiento'])
            .filter(has_text=f['articulo'])
            .first
        )

    def accion_correcta(self, caso_id: str):
        etiqueta = self.c['por_id'][caso_id]['correcta']
        return self.page.locator('article footer button').filter(has_text=etiqueta).first

    async def saltar_acto(self, romano: str, titulo: str) -> None:
        await self.clic(self.page.get_by_role('button', name=f'Acto {romano} — {titulo}', exact=True))
        await self.page.get_by_text(f'· {titulo}').first.wait_for()
        await self.page.locator('g.jugador').wait_for()

    async def caminar(self, tecla: str, segundos: float) -> None:
        """Mantiene una tecla de dirección: el avatar camina dentro de la página."""
        await self.page.keyboard.down(tecla)
        await asyncio.sleep(segundos)
        await self.page.keyboard.up(tecla)

    async def ir_a_caso(self, caso_id: str, deslizar: float = 0.6) -> None:
        """Clic sobre la persona: el avatar camina hasta ella y se abre su caso."""
        await self.clic(self.estacion(caso_id), deslizar=deslizar)
        asunto = self.c['por_id'][caso_id]['asunto']
        await self.page.locator('article h2').filter(has_text=asunto).wait_for()

    async def volver_a_oficina(self) -> None:
        await self.clic(self.boton('← Volver a la oficina'), deslizar=0.45)
        await self.page.locator('article footer').wait_for(state='detached')

    async def resolver(self, caso_id: str, lectura: float = 0.8, deslizar: float = 0.6) -> None:
        await self.ir_a_caso(caso_id, deslizar=deslizar)
        await asyncio.sleep(lectura)
        await self.clic(self.accion_correcta(caso_id), pausa=0.1, deslizar=deslizar)
        await self.page.get_by_role('dialog').wait_for()

    async def resolver_rapido(self, caso_id: str) -> bool:
        """Camina al caso, lo atiende con su acción correcta y cierra el Dictamen.
        Devuelve False si la jornada ya terminó."""
        if await self.page.get_by_text('Fin de la jornada').count():
            return False
        await self.resolver(caso_id, lectura=0.25, deslizar=0.4)
        await asyncio.sleep(0.75)
        await self.clic(self.boton('Continuar'), pausa=0.05, deslizar=0.35)
        await asyncio.sleep(0.2)
        return True

    async def continuar_dictamen(self) -> None:
        await self.clic(self.boton('Continuar'))
        await self.page.get_by_role('dialog').wait_for(state='detached')

    # ── control de bloques narrados ────────────────────────────────
    async def bloque(self, clave: str, accion) -> None:
        clip = self.clips[clave]
        b = Bloque(self.rec, clip)
        self.linea.append((clip, b.inicio + LEAD))
        await accion(b)
        fin = b.inicio + LEAD + clip.dur + PAUSA
        resto = fin - self.rec.ahora()
        if resto > 0:
            await asyncio.sleep(resto)
        elif resto < -0.3:
            log(f'  aviso: las acciones de «{clave}» rebasaron la narración por {-resto:.1f} s')
        log(f'  {clave:<16} {b.inicio:6.1f}s  voz {clip.dur:4.1f}s')

    # ── guion ──────────────────────────────────────────────────────
    async def escena_1(self) -> None:
        p = self.page
        campo_nombre = p.get_by_placeholder('Ej. Mtra. Iris Nayeli Corona Aceves')

        async def intro(b):
            await self.mover(640, 420)
            await b.hasta(0.3)
            await self.rueda(520, 2.6)
            await b.hasta(0.72)
            await self.rueda_hasta(campo_nombre, 300, 2.0)

        async def nombre(b):
            await self.clic(campo_nombre)
            await self.escribir(campo_nombre, EVALUADORA, 30)
            rol = p.get_by_placeholder('Ej. Evaluador — Docente de la asignatura')
            await self.clic(rol, pausa=0.1, deslizar=0.4)
            await self.escribir(rol, ROL_EVALUADORA, 8)
            casilla = p.locator('footer input[type=checkbox]')
            await self.rueda_hasta(casilla, 380, 0.8)
            await b.hasta(0.66)
            await self.clic(casilla)
            await b.hasta(0.86)
            await self.clic(self.boton('Acepto y quiero guardar mi avance'))
            await p.get_by_text('Selector de actos').first.wait_for()

        async def licencia(b):
            await self.clic(self.boton('Licencia y créditos'))
            await p.get_by_text('Contenido educativo').first.wait_for()
            await self.mover_a(p.get_by_text('MIT', exact=True).first)
            await b.hasta(0.5)
            await self.mover_a(p.get_by_text('CC BY-SA 4.0', exact=True).first)
            await b.hasta(0.88)
            await self.clic(self.boton('Menú'))
            await p.get_by_text('Selector de actos').first.wait_for()

        await self.bloque('intro', intro)
        await self.bloque('nombre', nombre)
        await self.bloque('licencia', licencia)

    async def escena_2(self) -> None:
        p = self.page

        async def oficina(b):
            await self.clic(p.get_by_role('button').filter(has_text='La primera semana'))
            await p.locator('g.jugador').wait_for()
            await b.hasta(0.25)
            await self.mover_a(p.get_by_text('Estado del área').first)
            await self.mover(self.x, self.y + 100)
            await b.hasta(0.55)
            await self.caminar('d', 0.9)
            await self.caminar('a', 0.9)
            await b.hasta(0.8)
            await self.mover_a(self.estacion('U1-08'))

        async def caso_u1(b):
            await self.ir_a_caso('U1-05')
            await b.hasta(0.55)
            await self.clic(self.ficha_consulta('U1-05', 'cpeum-1-no-discriminacion'))
            await p.get_by_text('Consulta actual').first.wait_for()
            await self.mover(1000, 320)
            await b.hasta(0.86)
            await self.clic(self.boton('Cerrar ✕'))
            await self.mover_a(p.get_by_role('meter'))

        async def decision_u1(b):
            await self.clic(self.accion_correcta('U1-05'))
            await p.get_by_role('dialog').wait_for()
            await self.mover(640, 440, deslizar=0.3)
            await b.hasta(0.55)
            await self.rueda(450, 2.0)

        async def sellado(b):
            await self.continuar_dictamen()
            await self.mover_a(self.estacion('U1-05'))
            await b.hasta(0.3)
            await self.mover_a(p.get_by_text('Estado del área').first)
            await self.mover(self.x, self.y + 110)
            await b.hasta(0.52)
            await self.mover_a(p.locator('div.bg-rose-600').first)
            await b.hasta(0.7)
            await self.clic(p.locator('[data-estante]'))
            await p.get_by_role('heading', name='Expediente Legal').wait_for()
            await self.mover(1000, 300)

        await self.bloque('oficina', oficina)
        await self.bloque('caso_u1', caso_u1)
        await self.bloque('decision_u1', decision_u1)
        await self.bloque('sellado', sellado)

    async def escena_3(self) -> None:
        p = self.page

        async def unidad_2(b):
            await self.clic(self.boton('Cerrar ✕'), deslizar=0.4)
            await self.saltar_acto('II', 'El lanzamiento')
            await self.ir_a_caso('U2-03')
            await b.hasta(0.6)
            await self.volver_a_oficina()
            await self.ir_a_caso('U2-11')
            await self.mover_a(self.accion_correcta('U2-11'))

        async def unidad_3(b):
            await self.saltar_acto('III', 'El incidente')
            await self.ir_a_caso('U3-03')
            await self.mover_a(self.ficha_consulta('U3-03', 'cpf-211bis1-particulares'))
            await b.hasta(0.55)
            await self.volver_a_oficina()
            await self.ir_a_caso('U3-13')
            await self.clic(self.ficha_consulta('U3-13', 'budapest-estatus-mexico'))
            await p.get_by_text('Consulta actual').first.wait_for()
            await self.mover(1000, 300)

        async def unidad_4(b):
            await self.clic(self.boton('Cerrar ✕'), deslizar=0.4)
            await self.saltar_acto('IV', 'La escala')
            await self.ir_a_caso('U4-07')
            await b.hasta(0.45)
            await self.mover_a(self.ficha_consulta('U4-07', 'lfpc-76bis-comercio'))
            await b.hasta(0.84)
            await self.clic(self.accion_correcta('U4-07'), pausa=0.1)
            await p.get_by_role('dialog').wait_for()

        async def ia(b):
            await self.mover(640, 440, deslizar=0.3)
            await b.hasta(0.1)
            await self.rueda(600, 2.2)
            await b.hasta(0.45)
            await self.continuar_dictamen()
            await self.resolver('U4-10', lectura=0.5, deslizar=0.45)
            await asyncio.sleep(1.1)
            await self.continuar_dictamen()

        await self.bloque('unidad_2', unidad_2)
        await self.bloque('unidad_3', unidad_3)
        await self.bloque('unidad_4', unidad_4)
        await self.bloque('ia', ia)

    async def escena_4(self) -> None:
        p = self.page
        # Agrupados por zona para caminar menos. Con la jornada que queda alcanzan
        # seis: los dos restantes cuentan como no atendidos.
        restantes = ['U4-04', 'U4-03', 'U4-02', 'U4-08', 'U4-01', 'U4-06', 'U4-05', 'U4-09']

        async def compendio(b):
            await self.clic(self.boton('CUMPLE'), deslizar=0.45)
            await self.clic(self.boton('Compendio de contenidos'), deslizar=0.45)
            await p.get_by_text('Verificación de cobertura').first.wait_for()
            tarjetas = p.locator('div.hoja').filter(has_text='pts de la rúbrica')
            for i, frac in enumerate((0.25, 0.37, 0.49, 0.61)):
                await b.hasta(frac)
                await self.mover_a(tarjetas.nth(i), deslizar=0.4)
            await b.hasta(0.78)
            await self.mover_a(p.get_by_role('button').filter(has_text='Fichas legales ('))

        async def docente(b):
            await self.clic(p.get_by_text('Modo evaluación docente', exact=True), deslizar=0.45)
            await p.locator('select').select_option('4')
            await self.clic(p.locator('article button').filter(has_text='U4-07').first, deslizar=0.45)
            await p.get_by_text('Decisión correcta', exact=True).first.wait_for()
            await self.mover(640, 500, deslizar=0.3)
            await self.rueda(420, 1.8)

        async def jornada(b):
            await self.rueda(-2000, 0.5)
            await self.clic(self.boton('Menú'), deslizar=0.4)
            await self.clic(p.get_by_role('button').filter(has_text='Continuar partida'), deslizar=0.4)
            await p.locator('g.jugador').wait_for()
            for caso in restantes[:3]:
                await self.resolver_rapido(caso)

        async def fin_jornada(b):
            for caso in restantes[3:]:
                if not await self.resolver_rapido(caso):
                    break
            await p.get_by_text('Fin de la jornada').first.wait_for()
            await self.mover(640, 420, deslizar=0.3)
            await self.rueda(380, 1.4)

        async def constancia(b):
            await self.rueda(-1000, 0.4)
            await self.clic(self.boton('Emitir Constancia de Auditoría'), deslizar=0.45)
            await p.get_by_text('Constancia de Auditoría Ético-Jurídica').first.wait_for()
            await b.hasta(0.3)
            await self.mover_a(p.get_by_text(EVALUADORA).first)
            await b.hasta(0.62)
            await self.mover(640, 420)
            await self.rueda(360, 1.6)

        async def final(b):
            await self.rueda(700, 2.2)
            await b.hasta(0.75)
            await self.rueda(-3000, 1.0)

        await self.bloque('compendio', compendio)
        await self.bloque('docente', docente)
        await self.bloque('jornada', jornada)
        await self.bloque('fin_jornada', fin_jornada)
        await self.bloque('constancia', constancia)
        await self.bloque('final', final)


# ═══════════════════════════════ Etapas ═══════════════════════════════
async def sintetizar(voz: str, tmp: Path, ffprobe: str) -> dict[str, Clip]:
    import edge_tts  # type: ignore

    clips: dict[str, Clip] = {}
    for clave, texto in NARRACION.items():
        ruta = tmp / f'voz-{clave}.mp3'
        for intento in range(3):
            try:
                await edge_tts.Communicate(texto, voz, rate='+5%').save(str(ruta))
                break
            except Exception as e:  # red inestable: reintenta
                if intento == 2:
                    raise
                log(f'  reintento TTS «{clave}»: {e}')
                await asyncio.sleep(2)
        clips[clave] = Clip(clave, ruta, duracion(ffprobe, ruta))
    total = sum(c.dur for c in clips.values())
    log(f'{len(clips)} bloques de voz sintetizados ({total:.0f} s de narración, voz {voz})')
    return clips


async def grabar(url: str, ffmpeg: str, tmp: Path, clips, contenido) -> tuple[Path, float, list]:
    from playwright.async_api import async_playwright  # type: ignore

    video = tmp / 'pantalla.mp4'
    async with async_playwright() as pw:
        # Chromium completo con aceleración por GPU (ANGLE/OpenGL): en equipos
        # modestos el render por software (SwiftShader) no pasa de ~3 fps con
        # los desenfoques de la interfaz. Si no hay GPU, Chromium cae solo a software.
        navegador = await pw.chromium.launch(
            channel='chromium',
            args=['--hide-scrollbars', '--force-color-profile=srgb', '--enable-gpu',
                  '--ignore-gpu-blocklist', '--use-gl=angle', '--use-angle=gl'],
        )
        contexto = await navegador.new_context(
            viewport={'width': ANCHO, 'height': ALTO}, device_scale_factor=1,
            locale='es-MX', timezone_id='America/Mexico_City',
        )
        await contexto.add_init_script(CURSOR_JS)
        page = await contexto.new_page()
        page.set_default_timeout(20000)
        # La botonera de actos pide confirmación con confirm(): se acepta sola.
        page.on('dialog', lambda d: asyncio.ensure_future(d.accept()))

        await page.goto(url, wait_until='networkidle')
        await page.get_by_text('Aviso de Privacidad').first.wait_for()
        await asyncio.sleep(0.8)

        rec = Grabador(ffmpeg, video)
        cdp = await contexto.new_cdp_session(page)

        async def confirmar(sesion):
            try:
                await cdp.send('Page.screencastFrameAck', {'sessionId': sesion})
            except Exception:  # el navegador ya se cerró: no hay nada que confirmar
                pass

        def al_cuadro(params):
            rec.cuadro(base64.b64decode(params['data']))
            asyncio.ensure_future(confirmar(params['sessionId']))

        cdp.on('Page.screencastFrame', al_cuadro)
        await cdp.send('Page.startScreencast', {
            'format': 'jpeg', 'quality': 92, 'maxWidth': ANCHO, 'maxHeight': ALTO, 'everyNthFrame': 1,
        })
        await page.mouse.move(ANCHO / 2, ALTO / 2)  # provoca un primer cuadro
        await asyncio.wait_for(rec.primer_cuadro.wait(), 10)
        await asyncio.sleep(0.6)

        demo = Demo(page, rec, clips, contenido)
        try:
            log('Escena 1 — Inicio y congruencia ético-legal')
            await demo.escena_1()
            log('Escena 2 — Mecánica, UI/UX y Unidad I')
            await demo.escena_2()
            log('Escena 3 — Unidades II, III y IV')
            await demo.escena_3()
            log('Escena 4 — Compendio y Constancia')
            await demo.escena_4()
            await asyncio.sleep(1.5)  # plano final sin voz
        except Exception:
            await page.screenshot(path=str(tmp / 'error.png'))
            log(f'Falló el recorrido; captura en {tmp / "error.png"}')
            raise
        finally:
            await cdp.send('Page.stopScreencast')
            dur_video = rec.cerrar()
            await navegador.close()
    return video, dur_video, demo.linea


def mezclar(ffmpeg: str, video: Path, dur_video: float, linea, salida: Path, tmp: Path) -> None:
    entradas: list[str] = []
    filtros: list[str] = []
    for i, (clip, inicio) in enumerate(linea):
        entradas += ['-i', str(clip.ruta)]
        ms = int(round(inicio * 1000))
        filtros.append(f'[{i}:a]aresample=48000,adelay={ms}:all=1[a{i}]')
    etiquetas = ''.join(f'[a{i}]' for i in range(len(linea)))
    filtros.append(
        f'{etiquetas}amix=inputs={len(linea)}:normalize=0:dropout_transition=0,'
        f'apad,atrim=0:{dur_video:.3f},afade=t=out:st={max(0, dur_video - 1):.3f}:d=1[voz]'
    )
    audio = tmp / 'narracion.wav'
    subprocess.run(
        [ffmpeg, '-y', '-loglevel', 'error', *entradas, '-filter_complex', ';'.join(filtros),
         '-map', '[voz]', '-ac', '2', '-c:a', 'pcm_s16le', str(audio)],
        check=True,
    )
    subprocess.run(
        [ffmpeg, '-y', '-loglevel', 'error', '-i', str(video), '-i', str(audio),
         '-map', '0:v:0', '-map', '1:a:0',
         '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p',
         '-c:a', 'aac', '-b:a', '192k',
         '-t', f'{dur_video:.3f}', '-movflags', '+faststart', str(salida)],
        check=True,
    )


def verificar(ffprobe: str, salida: Path, linea) -> None:
    info = json.loads(subprocess.run(
        [ffprobe, '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(salida)],
        capture_output=True, text=True, check=True,
    ).stdout)
    v = next(s for s in info['streams'] if s['codec_type'] == 'video')
    a = next(s for s in info['streams'] if s['codec_type'] == 'audio')
    dv, da = float(v['duration']), float(a['duration'])
    ultima_voz = max(inicio + clip.dur for clip, inicio in linea)
    log(f'Video: {v["codec_name"]} {v["width"]}x{v["height"]} @ {v["r_frame_rate"]} · {dv:.2f} s')
    log(f'Audio: {a["codec_name"]} {a["sample_rate"]} Hz {a["channels"]} canales · {da:.2f} s')
    errores = []
    if (int(v['width']), int(v['height'])) != (ANCHO, ALTO):
        errores.append('resolución distinta de 1280x720')
    if abs(dv - da) > 0.25:
        errores.append(f'duraciones de audio y video difieren {abs(dv - da):.2f} s')
    if ultima_voz > dv:
        errores.append('la narración termina después del video')
    if errores:
        sys.exit('Verificación fallida: ' + '; '.join(errores))
    log(f'Verificación OK — última frase termina en {ultima_voz:.1f} s de {dv:.1f} s')


def servidor_local(build: bool) -> subprocess.Popen:
    if build or not (RAIZ / 'dist' / 'index.html').exists():
        log('Compilando la app (npm run build:rapido)…')
        subprocess.run(['npm', 'run', 'build:rapido'], cwd=RAIZ, check=True, stdout=subprocess.DEVNULL)
    proc = subprocess.Popen(
        ['npx', 'vite', 'preview', '--host', '127.0.0.1', '--port', str(PUERTO), '--strictPort'],
        cwd=RAIZ, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True,
    )
    for _ in range(60):
        try:
            urllib.request.urlopen(f'http://127.0.0.1:{PUERTO}/', timeout=1)
            return proc
        except OSError:
            time.sleep(0.5)
    os.killpg(proc.pid, signal.SIGTERM)
    sys.exit('El servidor de vista previa no respondió.')


async def principal() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--url', help='URL de la app (por defecto: build + vite preview local)')
    ap.add_argument('--voz', default='es-MX-JorgeNeural', help='es-MX-JorgeNeural o es-MX-DaliaNeural')
    ap.add_argument('--salida', default=str(RAIZ / 'video-demo-cumple.mp4'))
    ap.add_argument('--sin-build', action='store_true', help='usar dist/ existente sin recompilar')
    ap.add_argument('--conservar-temporales', action='store_true')
    args = ap.parse_args()

    ffmpeg, ffprobe = localizar_ffmpeg()
    contenido = cargar_contenido()
    n_casos, n_fichas = len(contenido['casos']), contenido['totalFichas']
    if (n_casos, n_fichas) != (48, 68):
        log(f'AVISO: el contenido tiene {n_casos} casos y {n_fichas} fichas; la narración dice 48 y 68.')

    tmp = Path(tempfile.mkdtemp(prefix='cumple-video-'))
    servidor = None
    try:
        clips = await sintetizar(args.voz, tmp, ffprobe)
        url = args.url
        if not url:
            servidor = servidor_local(build=not args.sin_build)
            url = f'http://127.0.0.1:{PUERTO}/'
        log(f'Grabando recorrido en {url}')
        video, dur_video, linea = await grabar(url, ffmpeg, tmp, clips, contenido)
        log(f'Pantalla grabada: {dur_video:.1f} s. Mezclando narración…')
        salida = Path(args.salida).resolve()
        mezclar(ffmpeg, video, dur_video, linea, salida, tmp)
        verificar(ffprobe, salida, linea)
        log(f'Listo: {salida} ({salida.stat().st_size / 1e6:.1f} MB)')
    finally:
        if servidor:
            os.killpg(servidor.pid, signal.SIGTERM)
        if args.conservar_temporales:
            log(f'Temporales conservados en {tmp}')
        else:
            shutil.rmtree(tmp, ignore_errors=True)


if __name__ == '__main__':
    asyncio.run(principal())
