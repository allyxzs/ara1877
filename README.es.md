<p align="center"><img src="assets/demo.gif" alt="ARA 1877 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1877 logo" width="120"></p>

# ARA 1877 — Traffic Flow Simulator

**Tiempo de verde, capacidad y colas en cada acceso — antes del atasco.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1877/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1877 simula accesos semaforizados: desde carriles, verde, ciclo y demanda calcula capacidad, relación volumen/capacidad, demora estimada estilo Webster, nivel de servicio A–F y la cola tras diez ciclos, marcando accesos saturados.

- Dark premium dashboard with its own signal timing grid hero, accent `#f87171`
- Trilingual interface EN (default) / PT / ES with selector and saved preference
- CLI (`demo`, `plan`, `grafico`, `serve`, `--version`) + local JSON API
- Deterministic offline demo, zero dependencies, standard library only (TypeScript)

## Interfaz

![ARA 1877](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

```bash
./bin/ara1877 demo
./bin/ara1877 plan exemplo/approaches.json
./bin/ara1877 grafico assets/grafico.svg
./bin/ara1877 serve   # http://127.0.0.1:18770
make check
```

## Demo determinista

```text
ARA 1877 — Traffic Flow Simulator (demo, 2026-12-18)
- North Ave              score    55  busy      cap 2280 veh/h · demand 2100 · v/c 0.92 · delay 40s · LOS D · queue 0 veh
- East St                score  52.1  busy      cap 1200 veh/h · demand 1150 · v/c 0.96 · delay 46s · LOS D · queue 0 veh
- South Ave              score    52  busy      cap 2040 veh/h · demand 1980 · v/c 0.97 · delay 44s · LOS D · queue 0 veh
- West St                score  31.8  saturated cap 1040 veh/h · demand 1420 · v/c 1.37 · delay 65s · LOS E · queue 95 veh
- Market Sq              score  36.9  saturated cap 416 veh/h · demand 520 · v/c 1.25 · delay 62s · LOS E · queue 26 veh
Best: North Ave · 52 s · 1.37 · warnings: near_capacity, oversaturated
```

## Ejemplo de entrada

See [`exemplo/approaches.json`](exemplo/approaches.json). Datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión. Edita el JSON y pásalo al comando `plan`, o envíalo por POST a `/api/plan`.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1877","porta":18770}` |
| GET | `/api/demo` | resultado de la demo determinista |
| POST | `/api/plan` | planifica desde un JSON como el ejemplo |

## Pruebas

```bash
make check
```

Las pruebas cubren el núcleo de dominio, la API local, la interfaz trilingüe (diccionarios EN/PT/ES con claves idénticas, selector, preferencia guardada, inglés por defecto) y estos tres README enlazados entre sí.

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1`, sin cuenta, sin telemetría, sin CDN y sin peticiones externas. Tus datos nunca salen de esta máquina.

## Límites honestos

Simulador didáctico con fórmula de demora simplificada: la temporización real necesita conteos de campo, fases peatonales y la autoridad vial. No retemporices semáforos reales desde esta página.

## Licencia

MIT — ver [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
