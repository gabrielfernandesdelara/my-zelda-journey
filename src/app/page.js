import GameScreen from "@/components/GameScreen";

export default function Home() {
  return (
    <div>
      <GameScreen 
      name="Zelda Ocarina of Time" 
      about="Remake que esse jogo merecia"
      time={20}
      rating={5}
      character="/games/link-oot.png" 
      characterName="Link oot"
      background="/games/fundo-oot.png"
      backgroundAlt="Fundo da capa do oot de switch 2"
      finished={true}
      />
      <GameScreen
      name="Zelda Tears of The Kingdom"
      about="Ainda preciso jogar esse jogo lindo"
      time={0}
      />
    </div>
  );
}
