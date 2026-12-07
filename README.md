# CUMPLE — Jefatura de TI

- **Aplicación en producción:** <https://cumple-jefatura-ti.vercel.app>
- **Repositorio oficial:** <https://github.com/Jetzemany/cumple-jefatura-ti>

Juego educativo sobre **ética y legislación en Tecnologías de la Información** en el
marco jurídico mexicano. Proyecto integrador de la asignatura *Ética y Legislación en
TI* (E-ELTI-3), 7.º cuatrimestre, UTEZ.

No es una trivia. Eres el nuevo responsable de TI de una empresa mexicana y el juego
**es tu oficina**: recorres el piso con tu personaje, atiendes a las personas que te
esperan con correos, chats, tickets y pull requests, y actúas sobre cada caso con
verbos de interfaz, bajo un reloj de jornada que no alcanza para atender todo *y*
consultar todas las leyes.

## Equipo de desarrollo (Grupo 7D)

- Dana Bahena Díaz
- Isaac Leonardo Lopez Flores
- Renata Lizbeth Ortiz Chavez
- Daniel Rosales Alanis
- Jetzemany Muñiz Granda

## Mecánicas

- **Mapa interactivo de oficina.** El escritorio es un plano navegable de la oficina,
  dividido en cinco zonas conectadas por un pasillo: *Cuarto de Servidores*, *Área de
  Desarrollo y Soporte*, *Sala de Juntas / Dirección*, *Recursos Humanos y Legal* y
  *Atención a Clientes*. El personaje se mueve con **WASD / flechas** o con **clic o
  toque** (camina solo hasta el destino, rodeando muros por las puertas). Cada caso
  activo espera en un puesto de su zona con una alerta **«!»**; al acercarse (o con
  **E**) se abre el caso, y al resolverlo el puesto queda marcado con su sello. Un
  estante físico en la zona de Legal abre el Expediente Legal.
- **Reloj de jornada.** Actuar cuesta tiempo; consultar una ficha nueva del Expediente
  también. No alcanza para todo: hay que priorizar.
- **Cuatro medidores.** Reputación, Riesgo Legal, Finanzas y Equipo. Llegar al límite
  en cualquiera termina la partida con un desenlace propio.
- **Dictamen y sello.** Cada decisión se resuelve con un sello animado (correcta,
  parcial, incorrecta u omitida) y un dictamen con consecuencia, fundamento y matiz.
- **Siembras.** Cada decisión deja banderas (`acoso_ignorado`, `vigilancia_sin_aviso`)
  que condicionan qué casos aparecen en actos posteriores y alimentan la cinta de
  noticias corporativa.
- **Omisión.** No atender un asunto también produce consecuencias y también se registra.
- **Expediente Legal.** Empieza vacío y crece jugando: cada consulta y cada dictamen
  añaden una ficha. Es progresión, pedagogía y evidencia a la vez.
- **Selector rápido de actos (`I · II · III · IV`).** Una barra en el escritorio permite
  saltar directamente a cualquiera de los cuatro actos (uno por unidad) para fines de
  evaluación. Inicia una partida nueva en ese acto, previa confirmación.
- **Compendio y Modo Evaluación Docente.** El Compendio de contenidos muestra la
  cobertura por unidad (48/48 casos) y las 68 fichas legales. Al activar el *Modo
  Evaluación Docente* revela, caso por caso, la decisión correcta y su fundamento, con
  filtro por unidad, para auditar todo el contenido sin jugarlo completo.
- **Constancia de Auditoría Final.** Al terminar la jornada se emite la *Constancia de
  Auditoría Ético-Jurídica* a nombre de la persona evaluadora: califica con la escala
  DGTyP, desglosa el desempeño por unidad, lista fortalezas y hallazgos acumulados, y
  permite imprimirla o exportarla.
- **Privacidad y licencias.** El Aviso de Privacidad es la pantalla de inicio: sin
  consentimiento no se guarda nada en el navegador. La vista *Licencia y créditos*
  documenta autoría, licencias y recursos de terceros.

## Arquitectura

El principio rector: **el contenido es data, el motor nunca sabe de leyes mexicanas.**
Cualquier corrección jurídica se hace en `src/data/` sin tocar una línea del motor.

```
src/
├── data/                ← TODO el contenido. Aquí se corrige, aquí se amplía.
│   ├── artefactos.js        Casos jugables (correos, chats, tickets, PRs)
│   ├── actos/               Casos de cada acto (acto1.js … acto4.js)
│   ├── fichas.js            Expediente Legal: ordenamientos y fundamentos
│   ├── fichas/              Fichas por unidad (unidad1.js … unidad4.js)
│   ├── oficina.js           Plano de la oficina: zonas, puertas, puestos y rutas
│   ├── noticias.js          Titulares del ticker según siembras y medidores
│   ├── config.js            Balance, metas por unidad, actos, medidores, escala DGTyP
│   └── proyecto.js          Autoría, licencias y atribuciones
├── engine/              ← Motor puro, sin JSX salvo el contexto
│   ├── reducer.js           Toda la lógica de juego en un reducer puro
│   ├── estadoInicial.js     Forma del estado y partida nueva
│   ├── persistencia.js      localStorage con consentimiento obligatorio
│   ├── selectores.js        Data derivada (cobertura, calificación)
│   ├── sonido.js            Efectos sintetizados con Web Audio (sin archivos)
│   └── GameContext.jsx      Proveedor de React
└── components/          ← Interfaz
    ├── PantallaInicio.jsx   Aviso de Privacidad diegético y consentimiento
    ├── Menu.jsx             Menú principal y selección de actos
    ├── Escritorio.jsx       Oficina + selector de actos I·II·III·IV + medidores + reloj
    ├── OficinaMapa.jsx      Mapa interactivo navegable por 5 zonas (teclado, clic, toque)
    ├── Avatar.jsx           Avatares SVG de los personajes por rol
    ├── VisorArtefacto.jsx   El caso, sus fichas consultables y sus verbos de acción
    ├── Dictamen.jsx         Retroalimentación inmediata
    ├── Sello.jsx            Sello animado del veredicto
    ├── ExpedienteLegal.jsx  Panel de fichas desbloqueadas
    ├── FichaLegal.jsx       Ficha coleccionable; su rango refleja la jerarquía normativa
    ├── Medidores.jsx        Reputación, Riesgo Legal, Finanzas y Equipo
    ├── RelojJornada.jsx     Tiempo restante de la jornada
    ├── MarcadorCombo.jsx    Puntos y racha
    ├── TickerNoticias.jsx   Cinta de noticias que reacciona a tus decisiones
    ├── FinJornada.jsx       Cierre de la jornada y paso a la Constancia
    ├── FinActo.jsx          Desenlaces por medidor agotado
    ├── ConstanciaFinal.jsx  Constancia de Auditoría con escala DGTyP (imprimir / exportar)
    ├── Compendio.jsx        Verificación académica y Modo Evaluación Docente
    ├── Legal.jsx            Licencia y créditos
    └── ui/                  Primitivas de interfaz (Boton, Panel)

scripts/
├── lint-contenido.js        Linter de contenido y rigor normativo
└── generar-video-demo.py    Graba el video demostrativo narrado
```

## Ejecución local

```bash
npm install
npm run dev
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo en `http://localhost:5173` |
| `npm run lint:contenido` | Valida el contenido jurídico y de diseño |
| `npm run build` | Linter en **modo estricto** + build de producción |
| `npm run build:rapido` | Build sin exigir cobertura completa |
| `npm run preview` | Sirve el build de producción en local |

`vite.config.js` usa `base: './'`, así que el mismo build funciona en la raíz de un
dominio o en una subcarpeta. La versión de producción se despliega en Vercel.

## El linter de contenido

`npm run lint:contenido` convierte las reglas de diseño en aserciones automáticas:

1. **Concisión jugable** — ningún cuerpo de caso pasa de 55 palabras.
2. **Estructura del dictamen** — toda acción trae consecuencia + fundamento + matiz +
   siembra; cada caso tiene exactamente una acción correcta.
3. **Integridad referencial** — cada ficha citada existe en el Expediente.
4. **Rigor normativo** — falla el build si reaparece alguna de las cuatro trampas de
   vigencia jurídica detectadas al analizar la rúbrica:
   - el INAI presentado como autoridad vigente (lo es la Secretaría Anticorrupción y
     Buen Gobierno desde la LFPDPPP del 20/03/2025);
   - la LFPDPPP de 2010 citada como vigente (está abrogada);
   - la Ley de la Propiedad Industrial citada como vigente (rige la LFPPI de 2020);
   - México descrito como Estado Parte del Convenio de Budapest (es observador invitado).

   La detección es contextual: citar al INAI *para decir que fue extinto* es correcto y
   no dispara el error.
5. **Cobertura** — en `--estricto` exige 10/14/14/10 casos por unidad.

Además lista en cada ejecución las fichas marcadas `porVerificar`, cuyos datos duros
(penas, plazos, estatus de tratados) se contrastan contra el DOF.

## Estado del contenido

| Unidad | Casos | Meta | Fichas | Puntos de la rúbrica |
|---|---|---|---|---|
| U-I · Fundamentos de la ética en las TIC | 10 | 10 | 18 | 15 |
| U-II · Datos personales y derecho de la propiedad | 14 | 14 | 18 | 20 |
| U-III · Delitos informáticos | 14 | 14 | 18 | 20 |
| U-IV · Aplicaciones de la ética y la legislación | 10 | 10 | 14 | 15 |

**Contenido completo: 48/48 casos y 68 fichas.** `npm run build` pasa en modo estricto.

El Acto I cierra con un jefe de acto (`U1-10`): la redacción del Código de Conducta,
donde el paquete de cláusulas elegido **neutraliza banderas sembradas** durante el acto
mediante el campo `mitiga`.

## Licencia

Código bajo **MIT**; contenido educativo bajo **CC BY-SA 4.0**.
Ver [`LICENSE`](./LICENSE) y [`CREDITS.md`](./CREDITS.md).

Fines exclusivamente educativos. No constituye asesoría legal.
