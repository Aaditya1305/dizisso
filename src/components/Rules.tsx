import { Icon } from "./Icon";
export function Rules() {
  return (
    <div className="rules-content">
      <p className="lead">
        Dê uma pista que alguém entenda. Só não pode ser todo mundo.
      </p>
      <ol className="rule-steps">
        <li>
          <span>
            <Icon name="moon" />
          </span>
          <div>
            <b>Uma imagem, uma pista</b>
            <p>
              Na sua vez de narrar, escolha uma carta e escreva uma palavra,
              frase ou referência que ela inspire. A carta continua secreta.
            </p>
          </div>
        </li>
        <li>
          <span>
            <Icon name="cards" />
          </span>
          <div>
            <b>Todo mundo entra na história</b>
            <p>
              Os outros enviam uma carta da própria mão que também combine com a
              pista. Com 3 jogadores, cada um envia duas.
            </p>
          </div>
        </li>
        <li>
          <span>
            <Icon name="eye" />
          </span>
          <div>
            <b>Qual era a carta do narrador?</b>
            <p>
              As imagens se misturam e recebem números. Vote em uma delas. Você
              não pode votar na própria carta; o narrador não vota. Os votos
              ficam escondidos até todos confirmarem.
            </p>
          </div>
        </li>
        <li>
          <span>
            <Icon name="board" />
          </span>
          <div>
            <b>Veja sua história avançar</b>
            <p>
              A carta é revelada e os peões caminham pelo tabuleiro, com os
              motivos dos pontos.
            </p>
          </div>
        </li>
      </ol>
      <div className="scoring-rules">
        <h3>Como ganhar casas</h3>
        <p>
          <b>+3</b> Narrador e quem acertou, se alguns acertarem, mas não todos.
        </p>
        <p>
          <b>+2</b> Cada pessoa, exceto o narrador, se todos acertarem ou
          ninguém acertar.
        </p>
        <p>
          <b>+1</b> Por voto recebido na sua carta, além dos pontos acima. O
          narrador não recebe esse bônus.
        </p>
      </div>
      <p>
        A rodada termina antes de conferir a vitória. Quando alguém chega a 30
        casas, vence quem estiver mais à frente. Empatou? A vitória é
        compartilhada.
      </p>
      <p className="muted">
        De 3 a 10 pessoas. As cartas usadas voltam depois que o baralho termina.
        O aparelho que criou a sala mantém a partida: deixe o jogo aberto e a
        tela acordada. Se ele recarregar, pode retomar; os outros se reconectam.
      </p>
    </div>
  );
}
