import SectionTitle from "./sectionTitle"

export default function AboutMe() {
  return (
    <section className="flex flex-col items-center">
      <div className="">
        <div className="">
          <SectionTitle text="About me"/>
        </div>
        <div className="text-start w-11/12">
          <p className="font-thin text-sm tracking-widest">Hi, I&#39;m a front-end developer</p>
          <p className="font-thin text-sm">I&#39;ve 6 months of experience in web design and I started a little while ago so Im a beginner today </p>
          <p className="font-thin text-sm">I have some projects so if you wanna take a peek I&#39;ll leave some demos below </p>
        </div>
      </div>
    </section>
  )
}
