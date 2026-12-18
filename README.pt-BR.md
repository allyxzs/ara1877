<p align="center"><img src="assets/demo.gif" alt="ARA 1877 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1877 logo" width="120"></p>

# ARA 1877 — Traffic Flow Simulator

**Tempo de verde, capacidade e filas em cada aproximação — antes do congestionamento.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1877/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1877 simula aproximações semaforizadas: de faixas, verde, ciclo e demanda calcula capacidade, relação volume/capacidade, atraso estimado estilo Webster, nível de serviço A–F e a fila após dez ciclos, sinalizando aproximações saturadas.

- Dark premium dashboard with its own signal timing grid hero, accent `#f87171`
- Trilingual interface EN (default) / PT / ES with selector and saved preference
- CLI (`demo`, `plan`, `grafico`, `serve`, `--version`) + local JSON API
- Deterministic offline demo, zero dependencies, standard library only (TypeScript)

## Interface

![ARA 1877](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

```bash
./bin/ara1877 demo
./bin/ara1877 plan exemplo/approaches.json
./bin/ara1877 grafico assets/grafico.svg
./bin/ara1877 serve   # http://127.0.0.1:18770
make check
```

## Demo determinística

```text
ARA 1877 — Traffic Flow Simulator (demo, 2026-12-18)
- North Ave              score    55  busy      cap 2280 veh/h · demand 2100 · v/c 0.92 · delay 40s · LOS D · queue 0 veh
- East St                score  52.1  busy      cap 1200 veh/h · demand 1150 · v/c 0.96 · delay 46s · LOS D · queue 0 veh
- South Ave              score    52  busy      cap 2040 veh/h · demand 1980 · v/c 0.97 · delay 44s · LOS D · queue 0 veh
- West St                score  31.8  saturated cap 1040 veh/h · demand 1420 · v/c 1.37 · delay 65s · LOS E · queue 95 veh
- Market Sq              score  36.9  saturated cap 416 veh/h · demand 520 · v/c 1.25 · delay 62s · LOS E · queue 26 veh
Best: North Ave · 52 s · 1.37 · warnings: near_capacity, oversaturated
```

## Exemplo de entrada

See [`exemplo/approaches.json`](exemplo/approaches.json). Dados fictícios e fixos (data de referência 2026-12-18), totalmente offline. Edite o JSON e passe ao comando `plan`, ou envie via POST para `/api/plan`.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1877","porta":18770}` |
| GET | `/api/demo` | resultado da demo determinística |
| POST | `/api/plan` | planeja a partir de JSON como o exemplo |

## Testes

```bash
make check
```

Os testes cobrem o núcleo de domínio, a API local, a interface trilíngue (dicionários EN/PT/ES com chaves idênticas, seletor, preferência salva, inglês padrão) e estes três READMEs linkados entre si.

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1`, sem conta, sem telemetria, sem CDN e sem requisição externa. Seus dados nunca saem desta máquina.

## Limites honestos

Simulador didático com fórmula de atraso simplificada: temporização real pede contagens de campo, estágios de pedestres e o órgão viário. Não retemporize semáforos reais a partir desta página.

## Licença

MIT — veja [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
