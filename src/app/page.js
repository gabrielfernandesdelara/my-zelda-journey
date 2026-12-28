import GameScreen from "@/components/GameScreen";

export default function Home() {
  return (
    <div>
      <GameScreen 
      name="Zelda Ocarina of Time" 
      about="Remake que esse jogo merecia" 
      />
      <GameScreen
      name="Zelda Tears of The Kingdom"
      about="Ainda preciso jogar esse jogo lindo"
      />
    </div>
  );
}
