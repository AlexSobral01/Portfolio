import Image from 'next/image'
import { projectData } from '../api/data'
import SectionTitle from './sectionTitle'

export default function Projects(){
    return(

      <>
        <SectionTitle text="Projects" />
        <div className='w-96 shadow-white'>
          {projectData.map((data:any) => (
          <div key={data.id} className='my-10 p-2 rounded-lg bg-green-600'>
            <img 
            src={`/projects/${data.picture}`}
            width={400}
            height={200}
            alt='picture'
            className='rounded-t-lg'
            />
            <div className='p-1'>
              <h4 className='py-2'>{data.title}</h4>
              <p className='text-sm text-gray-300 py-1'>{data.description}</p>

            </div>
            <div className='flex gap-5 text-white'>
              <a href={`${data.gitHubLink}`}
              className='md:hover:text-gray-400 md:transition md:duration-500'>
              📁REPOSITORIO</a>
              <a href={`${data.site}`}
              className='md:hover:text-gray-400 md:transition md:duration-700'>🔗SITE</a>
            </div>
          </div>
          ))}
        </div>
      </>
    )
}