import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { useRef } from "react"
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const FirstVideo = () => {

    const VideoRef = useRef(null);
    useGSAP(() => {
        gsap.set(".vidhehe", { opacity: 0 })

        gsap.to(".vidhehe", { ease: "power1.inOut", opacity: 1, duration: 1, delay: 0.5 })
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".vidhehe",
                start: "top top",
                end: "+800% top",
                scrub: 2,
                pin: true,
            }
        })
        VideoRef.current.onloadedmetadata = () => {
            tl.to(VideoRef.current, { currentTime: VideoRef.current.duration, ease: "power1.inOut", duration: 3 })
        }


    })

    return (
        <section>
            <div className="h-dvh max-w-full bg-black">
                <video src="/video/rainyday.mp4" className="w-full h-full object-cover vidhehe"
                    playsInline
                    muted
                    ref={VideoRef}></video>
            </div>
        </section>
    )
}

export default FirstVideo