import Image from "next/image";

export default function GameScreen({ name, about, time, character, characterName, background, backgroundAlt, rating, finished }){
    return (
        <div className="min-h-svh bg-black text-white flex items-center relative">
            {background && <Image src={ background } alt={ backgroundAlt } fill className="object-cover"/>}
            <div className="absolute inset-0 bg-black/20 bg-radial from-transparent to-black/90">
            </div>
            <div className="w-full max-w-7xl mx-auto flex items-center">
                <div className="w-1/2 relative">
                    {character && <Image src={ character } alt={ characterName } width= {400} height={600} className="h-[46svh] w-full object-contain"/>}
                </div>
                <div className="w-1/2 relative px-16">
                    <div className="mx-auto max-w-md flex flex-col gap-4">
                        <h1 className="text-3xl">{ name }</h1>
                        <p>{ about }</p>
                        <p>Horas de jogo: { time } </p>
                        {rating && <p>Nota: { rating }</p>}
                        {finished && <p>Completado</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}