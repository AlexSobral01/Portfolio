import Image from 'next/image'
import { projectData } from '../api/data'
import SectionTitle from './sectionTitle'

export default function Projects(){
    return(

      <>
        <SectionTitle text="Projects" />
        <div>{projectData.map((data:any) => (
          <div key={data.id} className='m-10'>
            <img 
            src={`/projects/${data.picture}`}
            width={400}
            height={200}
            alt='picture'
            />
            <h4>{data.title}</h4>
            <p>{data.description}</p>
            <a href={data.githubLink}>REPOSITORIO</a>
          </div>
        ))}</div>
      </>
    )
}