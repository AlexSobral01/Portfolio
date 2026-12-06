"use client"
import { projectData } from '../api/data'
import SectionTitle from './sectionTitle'

import { motion } from 'framer-motion'

export default function Projects() {
  return (
    <>
      <SectionTitle text="Projects" />

      <div className='flex flex-wrap gap-4 shadow-white'>
        {projectData.map((data: any, index: number) => (
          <motion.article
            key={data.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{
              duration: 0.4,
              delay: index * 0.15
            }}
            className='w-64 md:w-96 p-2 rounded-lg bg-green-700'
          >
            <div className='overflow-hidden rounded-t-lg'>
              <img
                src={`/projects/${data.picture}`}
                width={400}
                height={200}
                alt={data.title}
                className='w-full transition-transform duration-500 hover:scale-105'
              />
            </div>

            <div className='p-1'>
              <h4 className='py-2'>{data.title}</h4>
              <p className='text-sm text-gray-300 py-1'>
                {data.description}
              </p>
            </div>

            <div className='flex gap-5 text-white'>
              <a
                href={data.gitHubLink}
                className='md:hover:text-gray-400 md:transition md:duration-500'
              >
                📁 REPOSITORIO
              </a>

              <a
                href={data.site}
                className='md:hover:text-gray-400 md:transition md:duration-700'
              >
                🔗 SITE
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </>
  )
}
