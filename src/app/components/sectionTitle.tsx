interface title {
  text: string;
}
export default function SectionTitle({ text }: title){
    return(
        <h3 className=" text-xl font-bold mt-28 mb-7 md:mt-10">
          {text}
        </h3>
    )
}