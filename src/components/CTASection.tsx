// import { HiArrowLongRight } from 'react-icons/hi2';
// import { IoIosTrendingUp } from 'react-icons/io';

export default function CTASection() {
  return (
    <section
      className={'bg-primary-100 bg-[url(/cta-bg.jpg)] bg-cover bg-no-repeat'}>
      <div
        className={
          'max-w-[85em] mx-auto px-4 py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28'
        }>
        <div
          className={
            'py-8 xs:py-12 md:py-16 lg:py-20 rounded-xl backdrop-blur-md bg-primary-500/60'
          }>
          <div
            className={
              'max-w-5xl mx-auto flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8'
            }>
            <h2
              data-aos-delay='500'
              className={
                'text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-center text-white'
              }>
              <span data-aos='fade-left' className={'block'}>
                Join hundreds of businesses
              </span>
              <span
                data-aos='fade-right'
                className={
                  'block leading-tight bg-linear-left text-transparent bg-clip-text from-[#3A015C] via-[#B13F19] to-[#FFD700]'
                }>
                elevating their content game
              </span>
            </h2>
            <p
              data-aos-delay='300'
              data-aos='fade-up'
              className={
                'text-sm xs:text-base md:text-lg lg:text-xl text-center text-primary-50'
              }>
              "Influential Content is a very reliable partner for anyone looking
              to elevate their content marketing game. The articles they have
              written for us fetch 20K+ organic traffic every month. The team is
              super talented and great to work with."
            </p>
            <div data-aos='flip-down'>
              <button
                className={
                  'px-6 py-2 rounded-lg text-primary-50 bg-primary-400'
                }>
                Book now
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* <div
        className={
          'max-w-[85em] mx-auto px-4 py-10 md:py-12 lg:py-14 xl:py-16 space-y-4 md:space-y-8 lg:space-y-10 xl:space-y-12'
        }>
        <div
          className={
            'space-y-2 sm:space-y-4 md:space-y-6 lg:space-y-8 text-center'
          }>
          <h2
            className={'text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold'}>
            <span className={'block'}>Join hundreds of businesses</span>
            <span
              className={'inline-flex items-center gap-2  text-primary-500'}>
              elevating their content game
              <span>
                <IoIosTrendingUp className={'size-4 md:size-6 lg:size-8'} />
              </span>
            </span>
          </h2>
          <div className={'max-w-5xl mx-auto'}>
            <p className={'text-sm sm:text-base md:text-lg font-medium italic'}>
              "The influential contents is a very reliable partner for anyone
              looking to elevate their content marketing game.{' '}
              <span className={'bg-amber-400 text-white'}>
                {' '}
                The articles they have written for us fetch 20K+ organic traffic
                every month.
              </span>{' '}
              The team is super talented and great to work with. "
            </p>
          </div>

          <div>
            <button
              className={
                'bg-primary-500 text-white px-6 py-2 rounded-md inline-flex items-center space-x-2 hover:bg-primary-600'
              }>
              <span>Order your first content in 2 minutes</span>
              <span>
                <HiArrowLongRight className={'size-4 md:size-6 lg:size-8'} />
              </span>
            </button>
          </div>
        </div>
      </div> */}
    </section>
  );
}
