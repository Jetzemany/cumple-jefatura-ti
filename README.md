# CUMPLE — Jefatura de TI

Juego educativo sobre **ética y legislación en Tecnologías de la Información** en el
marco jurídico mexicano. Proyecto integrador de la asignatura *Ética y Legislación en
TI* (E-ELTI-3), 7.º cuatrimestre, UTEZ.

No es una trivia. Eres el nuevo responsable de TI de una empresa mexicana y el juego
**es tu escritorio de trabajo**: te llegan correos, chats, tickets y pull requests, y
actúas sobre ellos con verbos de interfaz, bajo un reloj de jornada que no alcanza
para atender todo *y* consultar todas las leyes.

## Puesta en marcha

```bash
npm install
npm run dev
```

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo en `http://localhost:5173` |
| `npm run lint:contenido` | Valida el contenido jurídico y de diseño |
| `npm run build` | Linter en **modo estricto** + build de producción |
| `npm run build:rapido` | Build sin exigir cobertura completa (desarrollo) |
| `npm run preview` | Sirve el build de producción en local |

## Arquitectura

El principio rector: **el contenido es data, el motor nunca sabe de leyes mexicanas.**
Cualquier corrección jurídica se hace en `src/data/` sin tocar una línea del motor.

```
src/
├── data/            ← TODO el contenido. Aquí se corrige, aquí se amplía.
│   ├── artefactos.js    Casos jugables (correos, chats, tickets, PRs)
│   ├── fichas.js        Expediente Legal: ordenamientos y fundamentos
│   ├── config.js        Balance, metas por unidad, actos, medidores
│   └── proyecto.js      Autoría, licencias y atribuciones
├── engine/          ← Motor puro, sin JSX salvo el contexto
│   ├── reducer.js       Toda la lógica de juego en un reducer puro
│   ├── estadoInicial.js Forma del estado y partida nueva
│   ├── persistencia.js  localStorage con consentimiento obligatorio
│   ├── selectores.js    Data derivada (cobertura, calificación)
│   └── GameContext.jsx  Proveedor de React
├── components/      ← Interfaz
│   ├── PantallaInicio.jsx   Aviso de Privacidad diegético
│   ├── Escritorio.jsx       Bandeja + visor + medidores + reloj
│   ├── VisorArtefacto.jsx   El caso y sus verbos de acción
│   ├── Dictamen.jsx         Retroalimentación inmediata
│   ├── ExpedienteLegal.jsx  Panel de fichas desbloqueadas
│   ├── Compendio.jsx        Vista de verificación académica
│   └── Legal.jsx            Licencia y créditos
└── scripts/
    └── lint-contenido.js    Linter de contenido y rigor normativo
```

## Mecánicas

- **Reloj de jornada.** Actuar cuesta tiempo; consultar una ficha nueva del Expediente
  también. No alcanza para todo: hay que priorizar.
- **Cuatro medidores.** Reputación, Riesgo Legal, Finanzas y Equipo. Llegar al límite
  en cualquiera termina la partida con un desenlace propio.
- **Siembras.** Cada decisión deja banderas (`acoso_ignorado`, `vigilancia_sin_aviso`)
  que condicionan qué artefactos aparecen en actos posteriores.
- **Omisión.** No atender un asunto también produce consecuencias y también se registra.
- **Expediente Legal.** Empieza vacío y crece jugando: cada consulta y cada dictamen
  añaden una ficha. Es progresión, pedagogía y evidencia a la vez.

## El linter de contenido

`npm run lint:contenido` convierte las reglas de diseño en aserciones automáticas:

1. **Concisión jugable** — ningún cuerpo de artefacto pasa de 55 palabras.
2. **Estructura del dictamen** — toda acción trae consecuencia + fundamento + matiz +
   siembra; cada artefacto tiene exactamente una acción correcta.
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
5. **Cobertura** — en `--estricto` exige 10/14/14/10 artefactos por unidad.

Además lista en cada ejecución las fichas marcadas `porVerificar`, cuyos datos duros
(penas, plazos, estatus de tratados) deben confirmarse contra el DOF antes de entregar.

## Estado del contenido

| Unidad | Artefactos | Meta | Fichas | Puntos de la rúbrica |
|---|---|---|---|---|
| U-I · Fundamentos de la ética en las TIC | 10 | 10 | 18 | 15 |
| U-II · Datos personales y derecho de la propiedad | 14 | 14 | 18 | 20 |
| U-III · Delitos informáticos | 14 | 14 | 18 | 20 |
| U-IV · Aplicaciones de la ética y la legislación | 10 | 10 | 14 | 15 |

**Contenido completo: 48/48 casos y 68 fichas.** `npm run build` pasa en modo estricto.

El Acto I cierra con un jefe de acto (`U1-10`): la redacción del Código de Conducta,
donde el paquete de cláusulas elegido **neutraliza banderas sembradas** durante el acto
mediante el campo `mitiga`. Terminado el Acto IV se emite la **Constancia de Auditoría
Ético-Jurídica**, que califica con la escala DGTyP, desglosa el desempeño por unidad,
lista fortalezas y hallazgos acumulados, y permite imprimir o exportar el reporte.

## Antes de entregar

- [ ] Rellenar los marcadores `[ ... ]` en `src/data/proyecto.js`, `LICENSE` y `CREDITS.md`.
- [ ] Completar los 48 artefactos y pasar `npm run build` sin errores.
- [ ] Verificar contra el DOF las fichas marcadas `porVerificar`.
- [ ] Desplegar y probar la URL en un navegador distinto al de desarrollo.

## Despliegue

`vite.config.js` usa `base: './'`, así que el mismo build funciona en la raíz de un
dominio (Vercel) y en una subcarpeta (GitHub Pages) sin cambiar nada.

### Opción A — Vercel (la más rápida)

```bash
npm i -g vercel
cd ~/cumple-jefatura-ti
vercel login
vercel --prod
```

Cuando pregunte, responde: *framework* **Vite**, *build command* `npm run build`,
*output directory* `dist`. Te devuelve la URL pública al terminar.

Alternativa sin CLI: sube el repositorio a GitHub, entra a **vercel.com → Add New →
Project**, importa el repo y acepta los valores que detecta solos.

### Opción B — GitHub Pages

```bash
cd ~/cumple-jefatura-ti
git init && git branch -M main
git add . && git commit -m "CUMPLE — Jefatura de TI: proyecto integrador"
git remote add origin https://github.com/<TU-USUARIO>/cumple-jefatura-ti.git
git push -u origin main
```

Crea `.github/workflows/deploy.yml` con este contenido y vuelve a hacer push:

```yaml
name: Deploy
on:
  push: { branches: [main] }
permissions: { contents: read, pages: write, id-token: write }
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment: github-pages
    steps:
      - uses: actions/deploy-pages@v4
```

Después, en **Settings → Pages**, pon *Source* en **GitHub Actions**. La URL queda en
`https://<TU-USUARIO>.github.io/cumple-jefatura-ti/`.

### Antes de compartir la URL

- Ábrela en un navegador distinto al de desarrollo y en móvil.
- Comprueba que el audio funcione tras el primer clic (los navegadores lo bloquean sin
  interacción previa).
- Juega un acto completo y emite la Constancia para confirmar que todo el ciclo corre
  sobre el build de producción.

## Licencia

Código bajo **MIT**; contenido educativo bajo **CC BY-SA 4.0**.
Ver [`LICENSE`](./LICENSE) y [`CREDITS.md`](./CREDITS.md).

Fines exclusivamente educativos. No constituye asesoría legal.
