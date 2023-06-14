import SectionTitle from "./sectionTitle"

export default function Introduce() {
  return (
    <section>
      <SectionTitle text="introduce" />
      <div className="text-3xl md:text-4xl">
        <h1>Hi there! I&#39;m <span className="text-green-400">Alex Sobral</span> </h1>
        <p>front-end developer</p>
        <p className="text-xs text-gray-500 mt-2">take a look at my projects below I will put the repositories and links</p>
      </div>
    </section>
  )
}
