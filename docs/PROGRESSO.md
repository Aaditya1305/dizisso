# Continuidade — Entrelinhas

## Estado

28/11/2026: pedido integral em `REQUISITOS.md`. Repositório privado criado em https://github.com/viniciusrp64/entrelinhas, branch `feat/jogo-completo`. Main inicial criada pelo GitHub. Autorizados implementar, testar, PR, merge com CI verde e publicar Pages.

## Decisões

- React + TypeScript + Vite; motor puro, projeções privadas e UI desacoplada.
- Pareamento por WebSocket TLS com dois relays independentes e criptografia no aplicativo; remove dependência de ICE/WebRTC/NAT do Pedravale. Serviços públicos são dependência externa, sem garantia contratual; conexão precisa ser exercitada no navegador.
- Cada cliente recebe somente sua mão/voto e a mesa pública. Organizador é autoridade e mantém snapshot local.
- Arte das cartas virá do dono; integrar importador e baralho provisório visual utilizável. Nunca alegar que as 120 artes finais já existem.

## Implementado e conferido

- Retomada habilitada em timer de usuário próprio, sem nova porta. Checagem em sessão ativa não disparou outro Codex.
- Motor puro: 3–10 pessoas (3 usa 7 cartas e 2 envios), pontuação oficial, grupos de animação com tempos absolutos, reposição/reciclagem e rematch.
- Rede MQTT por WebSocket TLS, canal AES-GCM/ECDH individual e projeções privadas, replay/idempotência e snapshot do organizador. Dois relays públicos de saída, EMQX e Mosquitto, conexão Node real confirmada nos dois. Eclipse testado e removido porque não respondeu.
- UI React modular com gesto lateral/para cima, QR/código, modo central sem vaga, tabuleiro/peões por coordenadas, revelação sincronizada, zoom, placar, som opcional e reconexão.
- Arte gerada original integrada: tabuleiro WebP 1024px e peão PNG 384px com alpha real. Cartas: 120 cenas simbólicas vetoriais de ensaio; importador para as artes finais do dono.
- `npm run check`: 30 testes verdes. Conservação das 120 cartas em 80 rodadas com 3 e com 10 participantes; privacidade/criptografia, pontuação e importação (lote parcial, formato inválido, duplicata sem escrita parcial) conferidas. Build/typecheck/assets e auditoria completa sem vulnerabilidades conhecidas.
- Chromium: 3 pessoas/2 rodadas sem central e 10 pessoas/14 rodadas com central até vitória e revanche. Recarga do celular e do organizador preservou lugares/mãos; um dos dois relays locais foi completamente desligado e as rodadas seguintes passaram pelo secundário. Zero erros JS, sem transbordamento horizontal, nenhum nome/mão/voto em texto aberto nos payloads observados. WebRTC explicitamente desativado em todos os contextos.
- Rede externa: 4 jogadores + central, 2 rodadas e restauração de ambos os lados, usando EMQX e Mosquitto reais via WSS; passou. Isso não é teste físico de Wi-Fi/4G nem comprova disponibilidade futura dos provedores.
- Revisão visual: layout da central passou a usar placar lateral para caber na TV; conferência adicional de 720p/1080p em andamento antes do PR. Baralho de ensaio permanece identificado.

## Próximo passo

Fechar a conferência TV 720p/1080p e rodar CI da PR com o fonte final. Publicar via PR + CI verde + merge; conferir jogo no endereço publicado e repositório privado. Atualizar progresso e desativar somente a automação deste projeto quando tudo estiver pronto.

## Automação

Thread original: `01a221ce-b5d9-7ca2-ac7f-0a1dcc034ff3`. Script dedicado em `/home/rp/servidor/bin/entrelinhas-retomar.py`. Só pode disparar quando há evidência de quota esgotada e sessão inativa, depois da hora de reset. Não é um agente paralelo durante o trabalho normal.
