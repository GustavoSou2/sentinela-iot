# Sentinela IOT
## Objetivo
## Objetivo

O Sentinela será um painel de gerenciamento preventivo de paineis solares. Com o objetivo de ajudar prestados de paineis a saber se é necessário fazer uma manutenção periódica, se o painel esta com um problema não mapeado e mapear por meio de OS geradas automaticamente e obter um histórico do sistema. 

---

## Conceitos e Sinônimos Relevantes

- **Energia Sustentável:** Refere-se a fontes *renováveis* e *limpas* de energia (como solar e eólica)[portalsolar.com.br](https://www.portalsolar.com.br/energia-sustentavel-tudo-o-que-voce-precisa-saber#:~:text=Energia%20sustent%C3%A1vel%20%C3%A9%20toda%20energia,solar%20fotovoltaica%20e%20a%20e%C3%B3lica). Em português, sinônimos incluem “energia renovável” e “energia limpa”[portalsolar.com.br](https://www.portalsolar.com.br/energia-sustentavel-tudo-o-que-voce-precisa-saber#:~:text=Energia%20sustent%C3%A1vel%20%C3%A9%20toda%20energia,solar%20fotovoltaica%20e%20a%20e%C3%B3lica).
- **Manutenção Preditiva/Preventiva:** Abordagem proativa que *antecip­a* falhas por meio de **monitoramento contínuo** e inspeções regulares[gdash.io](https://gdash.io/tipos-de-manutencao-para-sistemas-de-energia-solar/?srsltid=AfmBOooP6bbQSTdWSbNNNIDCh1cjP3jUPB4rLpSxnOP1BdfsNYYue4YY#:~:text=Manuten%C3%A7%C3%A3o%20preditiva%3A%20busca%20antecipar%20poss%C3%ADveis,reduzindo%20custos%20com%20manuten%C3%A7%C3%B5es%20desnecess%C3%A1rias). Termos relacionados são “manutenção preditiva” ou “preventiva”, que visam evitar interrupções.
- **Monitoramento/Vigilância:** Acompanhamento constante do sistema. Sinônimos incluem *vigilância* e *inspeção*[sinonimos.com.br](https://www.sinonimos.com.br/monitoramento/#:~:text=A%C3%A7%C3%A3o%20de%20monitorar%3A), fundamentais para detectar anomalias antes que falhem.
- **Alerta/Prevenção:** Atitude de precaução. Palavras como *precaução*, *vigilante* e *prevenido* são associadas a alarmes e alertas[sinonimos.com.br](https://www.sinonimos.com.br/alerta/#:~:text=Vigilante%3A), destacando a ideia de ação antecipada para evitar problemas.
- **Gerenciamento/Gestão:** Sinônimos de gerenciamento incluem *gestão*, *coordenação* e *controle*[sinonimos.com.br](https://www.sinonimos.com.br/gerenciamento/#:~:text=Ato%20de%20gerir%3A), enfatizando a administração eficiente dos recursos energéticos
## Estrutura de pastas
```
src/
│
├─ app/
│   ├─ core/                  # Serviços globais, utilitários, singletons
│   │   ├─ api/               # Serviços de comunicação com backend
│   │   ├─ auth/              # Autenticação, guards, interceptors
│   │   ├─ interceptors/      # HTTP interceptors
│   │   ├─ services/          # Serviços utilitários (log, storage, notifications)
│   │   ├─ helpers/           # Funções puras reutilizáveis
│   │   └─ handlers/          # Tratamento de erros ou eventos globais
│   │
│   ├─ shared/                # Componentes e utilitários reutilizáveis
│   │   ├─ components/        # Botões, inputs, modais, etc.
│   │   ├─ directives/        # Diretivas reutilizáveis
│   │   ├─ pipes/             # Pipes personalizados
│   │   ├─ interfaces/        # Tipos e models genéricos
│   │   └─ layout/            # Componentes de layout global
│   │       ├─ header/
│   │       └─ menu/
│   │
│   ├─ features/              # Cada "feature" é um módulo Angular
│   │   ├─ dashboard/
│   │   │   ├─ components/
│   │   │   ├─ pages/
│   │   │   ├─ services/
│   │   │   └─ dashboard.module.ts
│   │   ├─ users/
│   │   └─ settings/
│   │
│   ├─ pages/                 # Páginas de rota (geralmente delegam para features)
│   │   ├─ login/
│   │   ├─ home/
│   │   └─ not-found/
│   │
│   ├─ app-routing.module.ts
│   └─ app.module.ts
```