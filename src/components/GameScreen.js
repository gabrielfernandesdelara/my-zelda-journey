export default function GameScreen({ name, about, time }){
    return (
        <div className="min-h-svh bg-black text-white flex justify-between items-center">
            <div className="w-1/2">Imagem</div>
            <div className="w-1/2">
                <h1 className="text-3xl">{ name }</h1>
                <p>{ about }</p>
                <p>Horas de jogo: { time } </p>
            </div>
        </div>
    );
}