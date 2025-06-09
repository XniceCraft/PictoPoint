import { useEffect } from "react";
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";

dayjs.extend(duration);

export default function useTimer(
    expiredTime: string,
    setRemainTime: React.Dispatch<React.SetStateAction<string>>,
    onExpiredCallback: (() => void) | null = null) {
    useEffect(() => {
        if (!expiredTime) {
            setRemainTime('-');
            return;
        }

        const interval = setInterval(() => {
            const now = dayjs();
            const expiration = dayjs(expiredTime);
            const diff = expiration.diff(now);

            if (diff <= 0) {
                setRemainTime("Waktu habis");
                clearInterval(interval);
                onExpiredCallback();
                return;
            }
            const dur = dayjs.duration(diff);
            const formatted = `${dur.minutes().toString().padStart(2, "0")}:${dur.seconds().toString().padStart(2, "0")}`;
            setRemainTime(formatted);
        }, 1000);

        return () => clearInterval(interval);
    }, [expiredTime]);
};