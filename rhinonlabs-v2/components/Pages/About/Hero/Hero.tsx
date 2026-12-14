'use client'
import { Button } from "@/components/ui/button"
import { TextGenerateEffect } from "@/components/ui/text-generate-effect"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"

const Hero = () => {
    const router = useRouter()
    return (
        <div className="pt-44 max-md:pt-20 px-5 pb-10 flex flex-col gap-20 max-w-[1200px] mx-auto" >

            {/* Header */}
            <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-5 items-center">
                    <motion.p
                        className="text-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", }}
                        viewport={{ once: true }} // 👈 only animate on first view

                    >ABOUT</motion.p>

                    <div className="flex w-fit text-center">
                        <TextGenerateEffect className="lg:text-7xl md:text-5xl text-4xl" words={"A product studio <br /> built for builders."} />
                    </div>
                    <motion.p
                        className="text-center max-w-2xl text-lg text-[#0B0F19]"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", }}
                        viewport={{ once: true }} // 👈 only animate on first view
                    >Rhinon Labs is a focused product studio. We build internal dashboards, workflow automations and AI-powered tools for Indian startups and SMBs — with a small, hands-on team that ships in 2–4 weeks.</motion.p>
                </div>
                <motion.div
                    className="flex items-center max-md:flex-col max-md:gap-5 justify-center gap-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut", }}
                    viewport={{ once: true }} // 👈 only animate on first view
                >
                    <div className="">
                        <Button className="bg-white text-black hover:bg-gray-200 px-6 py-6  text-base font-semibold rounded-none border-3 border-black/30" onClick={() => router.push("/contact-us")}>
                            Book a 20-min Discovery Call
                        </Button>
                    </div>

                    {/* Social Proof */}
                    <div className="flex items-center gap-3 border border-gray-200 rounded-full px-4 py-2">
                        <span className="text-[#4A5670] text-sm">Built in India</span>
                        <span className="w-1 h-1 rounded-full bg-white/30" />
                        <span className="text-[#4A5670] text-sm">Serving Indian startups &amp; SMBs</span>
                    </div>
                </motion.div>
            </div>

            {/* Trusted by */}
            <div className="flex h-24 border-t-1 border-gray-200">
                <div className="flex items-center w-[120px] max-md:w-full max-md:hidden mr-10">
                    <p className="text-sm tracking-widest text-[#4A5670]">
                        TRUSTED BY
                    </p>
                </div>
                <div className="flex items-center justify-center w-full overflow-hidden mask-image-gradient">
                    <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
                        <div className="flex w-fit animate-scroll gap-16 pr-16">
                            {[...Array(2)].map((_, setIndex) => (
                                <div key={setIndex} className="flex gap-16 items-center shrink-0">
                                    {[
                                        {
                                            type: "image",
                                            src: "https://rhinon.tech/_next/image?url=%2Fassets%2Frhinonlogo.png&w=256&q=75",
                                            alt: "Rhinon Tech"
                                        },
                                        {
                                            type: "image",
                                            src: "https://richharbor.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FRH-Logo.c9812010.png&w=3840&q=75",
                                            alt: "Rich Harbor"
                                        },
                                        {
                                            type: "text",
                                            text: "Al Rooha Pvt",
                                            className: "text-xl font-bold tracking-widest uppercase"
                                        },
                                        {
                                            type: "text",
                                            text: "6hz",
                                            className: "text-xl font-bold tracking-widest uppercase"
                                        },
                                        {
                                            type: "image",
                                            src: "https://rhinon.tech/_next/image?url=%2Fassets%2Frhinonlogo.png&w=256&q=75",
                                            alt: "Rhinon Tech"
                                        },
                                        {
                                            type: "image",
                                            src: "https://richharbor.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FRH-Logo.c9812010.png&w=3840&q=75",
                                            alt: "Rich Harbor"
                                        },
                                        {
                                            type: "text",
                                            text: "Al Rooha Pvt",
                                            className: "text-xl font-bold tracking-widest uppercase"
                                        },
                                        {
                                            type: "text",
                                            text: "6hz",
                                            className: "text-xl font-bold tracking-widest uppercase"
                                        },
                                    ].map((company, i) => (
                                        <div key={i} className="flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity cursor-default">
                                            {company.type === "image" ? (
                                                <img
                                                    src={company.src}
                                                    alt={company.alt}
                                                    className="h-8 w-auto object-contain"
                                                />
                                            ) : (
                                                <div className={`whitespace-nowrap text-[#0B0F19] ${company.className}`}>
                                                    {company.text}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <TextGenerateEffect
                className="text-3xl font-medium text-center leading-relaxed text-[#6B7891]"
                words={"We have shipped products people use every day — a pet-parent app on iOS and Android, a construction SaaS managing drawings and snag tracking across sites, a client portal that replaced a folder of WhatsApp threads. That hands-on build experience is what we bring to your project."}
                highlight={["shipped", "products", "people", "use", "every", "day", "iOS", "Android", "construction", "SaaS", "drawings", "snag", "tracking", "client", "portal", "WhatsApp", "hands-on", "build", "experience"]}
                highlightClassName="text-[#0B0F19]"
                textColor=""
            />
        </div>
    )
}

export default Hero;
