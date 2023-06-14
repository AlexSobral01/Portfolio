import Image from "next/image";
import { Button } from "./button";

export default function Header(){
    return(
        <header className="md:w-4/12 md:m-3 md:px-10 md:py-12 md:border md:rounded-xl md:fixed">
          <div>
            <div className="flex flex-col-reverse md:flex-col"> 
              <div className="flex gap-2 justify-center items-center md:justify-between">
                <div>
                  <h1 className="text-xl font-bold">Alex Sobral</h1>
                </div>
                <div>
                  <p className="text-xl font-bold text-green-400 md:font-thin md:text-white md:text-xs">web developer</p>
                </div>
              </div>
              <div className="foto">
                <Image
                src="/profile_photo.jpg"
                alt=""
                width={200}
                height={200} 
                className="rounded-full border m-auto my-10 md:rounded-xl md:my-7 md:border-none md:my-5"/>
              </div>
            </div>
            <div className="text-center my-5">
              <div>
                <p>alex.dacostaSobral@gmail.com</p>
                <p>Living in Jacarací-BA</p>
              </div>
              <div>
                <p className="text-xs my-2 text-gray-400">&copy;copyright 2023 Alex Sobral</p>
              </div>
            </div>
            <div className="text-center md:my-8">
              <Button />
            </div>
          </div> 
        </header>
    )
}