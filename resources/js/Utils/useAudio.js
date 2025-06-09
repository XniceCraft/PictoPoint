import { useRef } from "react";

export default function createAudio(src) {
    const audioRef = useRef(null);

    if (!audioRef.current) {
        audioRef.current = new Audio(src);
    }

    const play = () => {
        if (audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play();
        }
    };

    return { audioRef, play };
}