"use client"

import dynamic from "next/dynamic"

// Everything here is kept in the browser and drawn from it, so there is
// nothing to draw before the browser has it.
const Loader = dynamic(() => import("./tinker").then((module) => module.Tinker), { ssr: false, loading: () => <div className="h-[calc(100dvh-(--spacing(15)))]" /> })

export { Loader }
