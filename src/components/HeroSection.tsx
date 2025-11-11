export default function HeroSection() {
  return (
    <section
      id='home'
      className={
        'max-w-[85em] mx-auto px-4 py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28'
      }>
      <div className={'space-y-6 md:space-y-8'}>
        <div
          className={
            'space-y-4 md:space-y-6 lg:space-y-8 text-center max-w-7xl mx-auto'
          }>
          <p
            className={
              'font-semibold text-lg sm:text-xl md:text-2xl lg:text-3xl'
            }>
            We bring you,
          </p>
          <h1
            data-aos-delay='500'
            className={
              'font-extrabold text-4xl md:text-5xl lg:text-6xl space-y-2'
            }>
            <span className={'block'} data-aos='fade-right'>
              We turn words into results with our expert
            </span>
            <span
              className={
                'block leading-tight bg-linear-left text-transparent bg-clip-text from-[#3A015C] via-[#B13F19] to-[#FFD700]'
              }
              data-aos='fade-left'>
              writing and translation services.
            </span>
            {/* <span className={'block'}>All Business Communications!</span> */}
          </h1>
          <p
            className={
              'text-sm sm:text-base md:text-lg lg:text-xl xl:text-3xl font-medium'
            }>
            While others struggle to be heard, your content could be winning
            hearts (and Google rankings) order now and Get your content in just
            24 hours
          </p>
          {/* <p
          className={
            'text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-medium'
          }>
          We provide professional content writing, SEO content, and translation
          services for effective communication, maximum reach, and global
          impact.
        </p> */}
        </div>

        <div className='px-4 mx-auto'>
          <div className='flex flex-col max-w-2xl mx-auto mt-8 border-primary-600 sm:flex-row sm:rounded-full sm:border'>
            <input
              className='h-12 px-4 m-2 text-gray-500 rounded-full ring ring-primary-400 sm:w-full sm:ring-0 focus:outline-none focus:ring'
              placeholder='Enter your email'
              type='email'
              name='email'
            />
            <a
              href='#contactus'
              className='px-8 py-3 m-2 font-medium text-white rounded-full bg-primary-600 shrink-0 focus:bg-primary-700 focus:outline-none hover:bg-primary-700'>
              Get Started
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
