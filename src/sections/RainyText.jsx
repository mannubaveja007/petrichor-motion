import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/all";


gsap.registerPlugin(ScrollTrigger);

const RainyText = () => {

    useGSAP(() => {

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.main-class',
                start: 'center center',
                end: '+=350%', // Increased scroll distance to fit exit animations
                scrub: 1,
                pin: true,
            }
        });
        // 1. Text 1 Appears

        tl.fromTo('.text1',
            { opacity: 0, y: -100 },

            { opacity: 1, y: 0, ease: 'power1.inOut', duration: 4 }
        )
        // 1. Text 1 Leaves individually
        tl.to('.text1', {
            opacity: 0,
            y: -100,
            duration: 1,
            ease: 'power1.inOut'
        })

        // 2. Text 2 Appears

        tl.fromTo('.text2',

            { opacity: 0, y: -50 },

            { opacity: 1, y: 0, ease: 'power1.inOut', duration: 1 }

        )



        // 3. Text 1 Leaves individually




        // 4. Text 2 Leaves individually

        tl.to('.text2', {

            opacity: 0,

            y: -50,

            duration: 1,

            ease: 'power1.inOut'

        })

        tl.fromTo('.text3', {
            opacity: 0,
            y: -100,
        },{
            opacity : 1,
            y : 0,
            ease: 'power1.inOut',
            // duration: 0.9
        })
        // 5. Text 3 Appears

        tl.to('.text3', {
                opacity: 0,
                y  : -100,
        })

        tl.fromTo('.text4', {
            opacity: 0,
            y: -100,
            duration : 1.3
        },{
            opacity : 1,
            y : 0,
            ease: 'power1.inOut',
            duration: 0.9
        })
        tl.to('.text4', {
            opacity : 0,
            duration: 1 
        }, "+=1")

        tl.fromTo('.text5' , {
            delay : 1,
            opacity: 0,
            y: -120,
        },{
            opacity : 1,
            y : 0,
            ease: 'power1.inOut',
            duration: 1.3
        })



    }, [])

    return (
        <section className="min-h-screen flex items-center justify-start pl-20 main-class">
            <h2 className="font-round text-7xl font-bold bg-regal-blue text1">Rainy days are boring...</h2>
            <h2 className="font-round text-7xl font-bold text2 fixed right-8 top-1/2 -translate-y-1/2">...until you look closer.</h2>
            <h2 className="font-round text-7xl font-bold text3">Time to dress the part.</h2>
            <h2 className="font-round text-7xl font-bold text4">Stepping out.</h2>
            <h2 className="font-round text-7xl font-bold text5">Finding magic in the storm.</h2>


        </section>
    )
}


export default RainyText