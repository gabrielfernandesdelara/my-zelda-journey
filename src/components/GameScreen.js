import Image from "next/image";

export default function GameScreen({ name, about, time, character, characterName, background, backgroundAlt }){
    return (
        <div className="min-h-svh bg-black text-white flex justify-between items-center relative">
            {background && <Image src={ background } alt={ backgroundAlt } fill className="object-cover"/>}
            <div className="absolute inset-0 bg-black/20 bg-radial from-transparent to-black/90">
            </div>
            <div className="w-1/2 relative">
                {character && <Image src={ character } alt={ characterName } width={2054} height={1284} />}
            </div>
            <div className="w-1/2 relative">
                <h1 className="text-3xl">{ name }</h1>
                <p>{ about }</p>
                <p>Horas de jogo: { time } </p>
            </div>
        </div>
    );
}