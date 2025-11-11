// import { LuNotebookPen } from 'react-icons/lu';
// import { MdGTranslate } from 'react-icons/md';
// import { SlMagnifier } from 'react-icons/sl';
// import About1 from '/need1.png';
// import About2 from '/need2.png';
// import About3 from '/need3.png';

import Timeline from './Timeline';

// const aboutData = [
//   {
//     id: crypto.randomUUID(),
//     title: 'Content Writing',
//     image: About1,
//     logo: LuNotebookPen,
//   },
//   {
//     id: crypto.randomUUID(),
//     title: 'SEO Services',
//     image: About2,
//     logo: SlMagnifier,
//   },
//   {
//     id: crypto.randomUUID(),
//     title: 'Translation',
//     image: About3,
//     logo: MdGTranslate,
//   },
// ];

export default function AboutSection() {
  return (
    <section
      id='about'
      className={
        'max-w-[85em] mx-auto px-4 py-10 md:py-12 lg:py-14 xl:py-16 space-y-4 md:space-y-8 lg:space-y-10 xl:space-y-12'
      }>
      <div className={'space-y-2 md:space-y-4 lg:space-y-6 text-center'}>
        <div className={'size-12 md:size-20 lg:size-24 mx-auto'}>
          <img
            src='/logo.jpeg'
            alt='about-logo'
            width={560}
            height={560}
            className={'w-full h-full object-contain rounded-full'}
          />
        </div>
        <h2
          className={
            'text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center'
          }>
          Who We Are
        </h2>
        <p className={'font-semibold text-base lg:text-lg'}>
          In the business of providing quality content Writing Services
        </p>

        {/* <div
          className={'max-w-5xl mx-auto space-y-4 md:space-y-6 lg:space-y-8'}>
          <p>
            We are a customer-focused, fast, and efficient content writing
            service provider in India with a team that has a combined experience
            of ‘5+’ years in the writing and publishing industry. So whatever
            industry you may be in, our team of professional content writers
            knows all the nitty-gritty areas of creating and delivering content
            exactly according to your requirements.
          </p>

          <p>
            Right from crafting a content marketing strategy to writing
            well-researched, unique, and engaging content, we have covered it
            all for you. Our expert writers craft content keeping your business
            goals and target audience in mind.
          </p>
        </div> */}
      </div>

      {/* <div>
        <div className='p-4'>
          <div className='flex flex-col grid-cols-9 p-2 mx-auto md:grid'>
            <div className='flex flex-row-reverse md:contents'>
              <div className='relative col-start-1 col-end-5 p-4 my-6 mr-auto text-gray-800 bg-white rounded-xl md:mr-0 md:ml-auto'>
                <h3 className='text-lg font-semibold lg:text-xl'>
                  New Event 1
                </h3>
                <p className='mt-2 leading-6'>
                  Description of the first event.
                </p>
                <span className='absolute text-sm font-semibold -top-5 left-2 whitespace-nowrap'>
                  2021-22
                </span>
              </div>
              <div className='relative col-start-5 col-end-6 mr-7 md:mx-auto'>
                <div className='flex items-center justify-center w-6 h-full'>
                  <div className='w-1 h-full bg-indigo-300 rounded-t-full bg-gradient-to-b from-indigo-400 to-indigo-300'></div>
                </div>
                <div className='absolute w-6 h-6 -mt-3 bg-white border-4 border-indigo-400 rounded-full top-1/2'></div>
              </div>
            </div>

            <div className='flex md:contents'>
              <div className='relative col-start-5 col-end-6 mr-7 md:mx-auto'>
                <div className='flex items-center justify-center w-6 h-full'>
                  <div className='w-1 h-full bg-indigo-300'></div>
                </div>
                <div className='absolute w-6 h-6 -mt-3 bg-white border-4 border-indigo-400 rounded-full top-1/2'></div>
              </div>
              <div className='relative col-start-6 col-end-10 p-4 my-6 mr-auto text-gray-800 bg-white rounded-xl'>
                <h3 className='text-lg font-semibold lg:text-xl'>
                  New Event 2
                </h3>
                <p className='mt-2 leading-6'>
                  Description of the second event.
                </p>
                <span className='absolute text-sm font-semibold -top-5 left-2 whitespace-nowrap'>
                  2022-23
                </span>
              </div>
            </div>

            <div className='flex flex-row-reverse md:contents'>
              <div className='relative col-start-1 col-end-5 p-4 my-6 mr-auto text-gray-800 bg-white rounded-xl md:mr-0 md:ml-auto'>
                <h3 className='text-lg font-semibold lg:text-xl'>
                  New Event 3
                </h3>
                <p className='mt-2 leading-6'>
                  Description of the first event.
                </p>
                <span className='absolute text-sm font-semibold -top-5 left-2 whitespace-nowrap'>
                  2023-24
                </span>
              </div>
              <div className='relative col-start-5 col-end-6 mr-7 md:mx-auto'>
                <div className='flex items-center justify-center w-6 h-full'>
                  <div className='w-1 h-full bg-indigo-300 rounded-t-full bg-gradient-to-b from-indigo-400 to-indigo-300'></div>
                </div>
                <div className='absolute w-6 h-6 -mt-3 bg-white border-4 border-indigo-400 rounded-full top-1/2'></div>
              </div>
            </div>

            <div className='flex md:contents'>
              <div className='relative col-start-5 col-end-6 mr-7 md:mx-auto'>
                <div className='flex items-center justify-center w-6 h-full'>
                  <div className='w-1 h-full bg-indigo-300'></div>
                </div>
                <div className='absolute w-6 h-6 -mt-3 bg-white border-4 border-indigo-400 rounded-full top-1/2'></div>
              </div>
              <div className='relative col-start-6 col-end-10 p-4 my-6 mr-auto text-gray-800 bg-white rounded-xl'>
                <h3 className='text-lg font-semibold lg:text-xl'>
                  New Event 4
                </h3>
                <p className='mt-2 leading-6'>
                  Description of the second event.
                </p>
                <span className='absolute text-sm font-semibold -top-5 left-2 whitespace-nowrap'>
                  2024-25
                </span>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      <Timeline />
    </section>
  );
}
