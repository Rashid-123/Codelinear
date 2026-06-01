
import { useEffect, useRef } from "react"
import heroImage from "../../assets/hero.svg"
import some from "../../assets/some.svg"
import some2 from "../../assets/some2.svg"

export default function Frame114() {
    const frameRef = useRef(null)

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY

            if (frameRef.current) {
                const rotateX = scrollY * 0.04   
                const rotateY = scrollY * -0.03  

                frameRef.current.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
            }
        }

        window.addEventListener("scroll", handleScroll, { passive: true })
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <div className="mr-[100px]" style={{ perspective: "800px" }}>
            <div
                ref={frameRef}
                className="relative z-10"
                style={{ transformOrigin: "center center", transition: "transform 0.15s ease-out" }}
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-[radial-gradient(circle,#00B4FD,#003ACE)] opacity-50 blur-[100px] z-[-20]"></div>
                <img src={heroImage} alt="Hero Logo" width="350" height="260" />

                <img src={some2} width="250" height="170" className="absolute bottom-1/8 -translate-x-1/2 z-100" />
                <img src={some} width="280" height="200" className="absolute top-1/50 translate-x-3/4 z-100" />
            </div>
        </div>
    )
}