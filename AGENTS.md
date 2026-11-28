# Entrelinhas

Leia `docs/PROGRESSO.md`, `docs/REQUISITOS.md` e as regras de `/home/rp/servidor/README.md` antes de trabalhar. Responda em português.

- Projeto autorizado: implementar e publicar o jogo completo no GitHub Pages, repositório **privado** `viniciusrp64/entrelinhas`. Branch + PR, CI verde e merge; não dar push direto à main.
- Não alterar Pedravale, outros projetos ou produção do servidor. Preview apenas em loopback e portas registradas; testes usam porta 0.
- Imagens das 120 cartas serão entregues pelo dono. Use baralho provisório honesto até a importação. Tabuleiro e peões podem ser gerados nesta sessão.
- Motor puro separado de rede e interface. Estado completo apenas no organizador; projeções individuais nunca incluem mãos alheias, votos antes da revelação ou a identidade das cartas jogadas.
- Não usar WebRTC como único caminho: o problema registrado do Pedravale envolve ICE/relay e renegociações curtas. Transporte por WebSocket TLS com reconexão e mensagens privadas criptografadas.
- Atualize PROGRESSO a cada marco, incluindo testes reais, próximos passos e limitações. Não afirmar testes físicos de Wi-Fi/4G que não foram feitos.
- A retomada automática só pode continuar este pedido. Ao concluir, criar `.automation/DONE` e desabilitar apenas `entrelinhas-dev-retomada.timer`.
