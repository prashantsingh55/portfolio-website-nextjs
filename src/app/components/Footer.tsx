import Link from 'next/link'
import React from 'react'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

const footer = () => {
  return (
    <footer className='bg-white dark:bg-dark border-t border-gray-200 dark:border-gray-800'>
        <div className='container max-w-7xl mx-auto px-4 py-8'>
            <div className='flex flex-col md:flex-row justify-between items-center'>
                <div className='mb-4 md:mb-0 md:justify-center'>
                    <Link href= "/" className='text-xl fond-bold text-primary '>Devfolio&trade;</Link>
                    <p className='text-sm text-secondary mt-2'>{new Date().getFullYear()} Devfolio, All rights reserved.</p>
                </div>
 <div className='flex space-x-6'>
            <Link
             href ="https://github.com/prashantsingh55"
             target="_blank"
             className='text-2xl text-gray-600 hover:text-primary
            dark:text-gray-300 transition duration-300'>
              <FaGithub/>
            </Link>

             <Link 
             href ="https://www.linkedin.com/in/prashant-bikram-singh-900b74156/" 
             target="_blank"
             className='text-2xl text-gray-600 hover:text-primary
            dark:text-gray-300 transition duration-300'>
              <FaLinkedin/>
            </Link>

             <Link 
             href ="https://x.com/singhprashant57" 
             target="_blank"
             className='text-2xl text-gray-600 hover:text-primary
            dark:text-gray-300 transition duration-300'>
              <FaTwitter/>
            </Link>  
          </div>
            </div>
        </div>
        </footer>
  )
}

export default footer