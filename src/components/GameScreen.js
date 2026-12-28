export default function GameScreen({ name, about, time }){
    return (
        <div>
            <h1>{ name }</h1>
            <p>{ about }</p>
            <p>Horas de jogo: { time } </p>
        </div>
    );
}