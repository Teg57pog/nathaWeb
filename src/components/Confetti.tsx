import React, { useEffect, useState } from "react"
import Confetti from "react-confetti"

export default function FullPageConfetti() {
    const [dimensions, setDimensions] = useState({
        width: window.innerWidth,
        height: document.body.scrollHeight,
    })

    useEffect(() => {
        const handleResize = () => {
            setDimensions({
                width: window.innerWidth,
                height: document.body.scrollHeight,
            })
        }

        handleResize() // initialize on mount
        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    return <Confetti
        width={dimensions.width}
        height={dimensions.height}
        recycle={false}
    />
}
