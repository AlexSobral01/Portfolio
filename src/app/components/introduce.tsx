"use client"

import { TypeAnimation } from "react-type-animation"
import SectionTitle from "./sectionTitle"

export default function Introduce() {
  return (
    <section>
      <SectionTitle text="introduce" />
      <div className="text-3xl md:text-4xl">
        <h1>Hi there! I'm <span className="text-green-400">Alex Sobral</span> </h1>
        <p className="text-2xl">
          <TypeAnimation
            sequence={['Front-end Developer', 4000, 'Software Developer', 4000]}
            repeat={Infinity}
          />
        </p>
        <p className="text-lg text-gray-500 mt-2">Passionate about building modern web applications and
          exploring new technologies. Feel free to check out my
          projects and explore the code behind them!</p>
      </div>
    </section>
  )
}
