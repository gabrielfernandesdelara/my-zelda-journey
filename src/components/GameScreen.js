export default function GameScreen({ name, about, time }){
    return (
        <div className="min-h-svh bg-black text-white ">
            <h1 className="text-3xl">{ name }</h1>
            <p>{ about }</p>
            <p>Horas de jogo: { time } </p>
        </div>
    );
}