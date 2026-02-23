import React, { createContext } from 'react'
import AuraHeadphones from '../assets/Images/Headset.png'
import OrbitSpeaker from '../assets/Images/Speaker.png'
import MagCharge from '../assets/Images/Camera.png'
import KeyBoard1 from '../assets/Images/Keyboard1.png'
import KeyBoard2 from '../assets/Images/Keyboard2.png'
import KeyBoard3 from '../assets/Images/Keyboard3.png'
import KeyBoard4 from '../assets/Images/Keyboard4.png'
import KeyBoard5 from '../assets/Images/Keyboard5.png'
import KeyBoard6 from '../assets/Images/Keyboard6.png'
import Mouse1 from '../assets/Images/Mouse1.png'
import Mouse2 from '../assets/Images/Mouse2.png'
import Mouse3 from '../assets/Images/Mouse3.png'
import Mouse4 from '../assets/Images/Mouse4.png'
import Mouse5 from '../assets/Images/Mouse5.png'

export const ProductsContext = createContext();

const ProductsProvider = ({ children }) => {

    const products = [
        {
            id: 1,
            name: "Orbit Speaker",
            price: 49,
            rating: 4.5,
            category: "other",
            img: OrbitSpeaker,
            desc: "Immersive stereo sound with deep bass, ambient RGB lighting, and a compact futuristic design built for modern desk setups."
        },
        {
            id: 2,
            name: "Nova Capture Camera",
            price: 129,
            rating: 4.6,
            category: "other",
            img: MagCharge,
            desc: "Ultra-clear 4K recording camera featuring fast autofocus, low-light optimization, and a premium metal body for creators."
        },
        {
            id: 3,
            name: "Aura Wireless Headset",
            price: 89,
            rating: 4.4,
            category: "other",
            img: AuraHeadphones,
            desc: "Noise-isolating wireless headset with spatial audio, memory-foam cushions, and long battery life for gaming sessions."
        },
        {
            id: 4,
            name: "Phantom RGB Keyboard",
            price: 109,
            rating: 4.7,
            category: "Keyboard",
            img: KeyBoard1,
            desc: "Mechanical gaming keyboard with dynamic RGB effects, hot-swappable switches, and an aluminum frame for durability."
        },
        {
            id: 5,
            name: "Stealth White Keyboard",
            price: 99,
            rating: 4.5,
            category: "Keyboard",
            img: KeyBoard2,
            desc: "Minimal white mechanical keyboard featuring tactile switches, detachable cable, and clean aesthetics for productivity."
        },
        {
            id: 6,
            name: "Glacier Pro Keyboard",
            price: 119,
            rating: 4.6,
            category: "Keyboard",
            img: KeyBoard3,
            desc: "Premium dual-tone keyboard with silent keystrokes, per-key lighting, and ergonomic layout for pro gamers."
        },
        {
            id: 7,
            name: "Volt Edge Keyboard",
            price: 129,
            rating: 4.8,
            category: "Keyboard",
            img: KeyBoard4,
            desc: "Futuristic mechanical keyboard with edge lighting, macro support, and reinforced chassis for competitive gameplay."
        },
        {
            id: 8,
            name: "LeafLine Compact Keyboard",
            price: 94,
            rating: 4.3,
            category: "Keyboard",
            img: KeyBoard5,
            desc: "Compact wireless keyboard with soft tactile feedback, energy-efficient connectivity, and stylish color accents."
        },
        {
            id: 9,
            name: "BlushType Designer Keyboard",
            price: 104,
            rating: 4.4,
            category: "Keyboard",
            img: KeyBoard6,
            desc: "Designer mechanical keyboard with pastel accents, smooth keystrokes, and durable keycaps for everyday use."
        },
        {
            id: 10,
            name: "IN-10 Supernova Mouse",
            price: 59,
            rating: 4.6,
            category: "Mouse",
            img: Mouse1,
            desc: "High-precision gaming mouse with adjustable DPI, programmable buttons, and responsive optical tracking system."
        },
        {
            id: 11,
            name: "AeroShell Transparent Mouse",
            price: 69,
            rating: 4.5,
            category: "Mouse",
            img: Mouse2,
            desc: "Transparent shell gaming mouse featuring RGB internals, lightweight body, and ultra-smooth glide feet."
        },
        {
            id: 12,
            name: "Vortex Cyber Mouse",
            price: 79,
            rating: 4.7,
            category: "Mouse",
            img: Mouse3,
            desc: "Cyber-styled gaming mouse with reactive lighting, precision sensor, and ergonomic grip for long sessions."
        },
        {
            id: 13,
            name: "Titan Grip Mouse",
            price: 54,
            rating: 4.3,
            category: "Mouse",
            img: Mouse4,
            desc: "Ergonomic performance mouse with textured sides, fast response clicks, and stable wired connectivity."
        },
        {
            id: 14,
            name: "Pulse Core Mouse",
            price: 64,
            rating: 4.4,
            category: "Mouse",
            img: Mouse5,
            desc: "Balanced gaming mouse with customizable lighting zones, precision control, and durable switch lifespan."
        }
    ];

    return (
        <ProductsContext.Provider value={{ products }}>{children}</ProductsContext.Provider>
    )
}

export default ProductsProvider