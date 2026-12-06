import SectionTitle from "./sectionTitle"

export default function AboutMe() {
  return (
    <section className="flex flex-col items-center">
      <div className="">
        <div className="">
          <SectionTitle text="About me"/>
        </div>
        <div className="text-start w-11/12 space-y-5">
          <h2 className="text-2xl md:text-3xl font-semibold">
            A little about{" "}
            <span className="text-green-400">myself.</span>
          </h2>
          <p className="font-thin text-gray-400 leading-relaxed">I&#39;ve 6 months of experience in web design and I started a little while ago so Im a beginner today. </p>
          <p className="font-thin text-gray-400">I enjoy exploring new technologies, building creative
        projects, and turning ideas into functional web
        experiences. </p>
          <p className="font-thin text-gray-400">Feel free to explore some of my projects below!</p>
        </div>
      </div>
    </section>
  )
}
