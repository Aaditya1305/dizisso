# Dizisso

Leia README.md, docs/PROGRESSO.md, docs/ARQUITETURA.md, PRIVACY.md e SECURITY.md antes de trabalhar. Responda em português.

- Repositório `viniciusrp64/dizisso`; alterações de visibilidade são decisões exclusivas do mantenedor. Branch + PR, CI verde e merge. Nunca force-push ou reescreva o histórico da main.
- Respeite as regras do ambiente de desenvolvimento e mantenha serviços de teste isolados. Preview local em loopback; testes usam portas efêmeras. Não altere infraestrutura fora do escopo do projeto.
- Motor separado de rede/interface. Estado completo apenas no organizador; projeções individuais nunca incluem mãos alheias ou votos/autoria antes da revelação.
- Marca visível: Dizisso. O namespace antigo em network/compat.ts é um identificador de protocolo deliberadamente estável; não o substituir sem migração e testes. Preservar retomadas e códigos de sala; links da URL antiga precisam usar o endereço novo.
- Baralho com 120 imagens finais estáticas. Nunca gerar imagens durante partidas nem substituir uma arte com erro por outra cena. Respeitar MIT e licenças de terceiros.
- Não prometer ausência de armazenamento: localStorage guarda sessões, estado/chaves do host e preferências; relays/hospedagem recebem metadados. Documentar limites honestamente.
- Atualize progresso em cada marco. Testes automatizados não provam funcionamento físico em todas as redes/aparelhos. Não versionar tokens, snapshots locais ou dados reais de jogadores.
