import { HiChevronRight } from 'react-icons/hi';
import ServiceImage6 from '/services/barcode.svg';
import ServiceImage1 from '/services/blog.svg';
import ServiceImage9 from '/services/ebook.svg';
import ServiceImage7 from '/services/envelope.svg';
import ServiceImage5 from '/services/image.svg';
import ServiceImage4 from '/services/mike.svg';
import ServiceImage3 from '/services/notepad.svg';
import ServiceImage2 from '/services/website.svg';
import ServiceImage8 from '/services/white-paper.svg';

const services = [
  {
    id: crypto.randomUUID(),
    title: 'Website Content',
    description:
      'So never skip the opportunity of capturing your targeted visitors with your attention grabbing website content.',
    href: '#',
    image: ServiceImage2,
  },
  {
    id: crypto.randomUUID(),
    title: 'Technical Writing',
    description:
      'Our writers know what is required for technical writing services.',
    href: '#',
    image: ServiceImage3,
  },
  {
    id: crypto.randomUUID(),
    title: 'Press Releases',
    description:
      'With our press release writing services, never miss an opportunity to promote your business.',
    href: '#',
    image: ServiceImage4,
  },
  {
    id: crypto.randomUUID(),
    title: 'Copywriting',
    description:
      'Use our copywriting services and get more from your paid ads campaigns!',
    href: '#',
    image: ServiceImage5,
  },
  {
    id: crypto.randomUUID(),
    title: 'Product Descriptions',
    description:
      'We have the answer to your question: generate more revenue from your online store by having engaging and informative product descriptions.',
    href: '#',
    image: ServiceImage6,
  },
  {
    id: crypto.randomUUID(),
    title: 'Email Newsletters',
    description:
      'Professional writer; Drafted Customized email copies as per clients business scenarios',
    href: '#',
    image: ServiceImage7,
  },
  {
    id: crypto.randomUUID(),
    title: 'White Papers',
    description:
      'Publish good-quality white papers that put you on the map as an expert in your particular niche',
    href: '#',
    image: ServiceImage8,
  },
  {
    id: crypto.randomUUID(),
    title: 'Ebook Writing',
    description:
      'Well your eBook writers are here to create an informative lead magnet for your business.',
    href: '#',
    image: ServiceImage9,
  },
  {
    id: crypto.randomUUID(),
    title: 'Blog Posts',
    description:
      'Take your website to the next level by communicating your brand goals and ideas through a blog.',
    href: '#',
    image: ServiceImage1,
  },
];

export default function ServiceSection() {
  return (
    <section
      id='services'
      className={
        'max-w-[85em] mx-auto px-4 py-10 md:py-12 lg:py-14 xl:py-16 space-y-4 md:space-y-8 lg:space-y-10 xl:space-y-12'
      }>
      <div
        className={
          'space-y-2 sm:space-y-4 md:space-y-6 lg:space-y-8 text-center max-w-4xl mx-auto'
        }>
        <h2 className={'text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold'}>
          Content Writing Services In India
        </h2>
        <p
          className={'text-base md:text-lg lg:text-xl xl:text-2xl font-medium'}>
          So if you want to take your website to the next level you should post
          a blog sharing your brand goals and ideas with the audience.
        </p>
      </div>

      <div
        className={
          'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8'
        }>
        {services.map((service) => (
          <figure
            key={service.id}
            data-aos='flip-down'
            data-aos-delay='500'
            data-aos-duration='1500'
            data-aos-easing='linear'
            className={
              'bg-white shadow-md rounded-lg p-4 md:p-6 lg:p-8 flex flex-col items-center space-y-4 justify-between text-center'
            }>
            <figcaption
              className={
                'text-lg md:text-xl lg:text-2xl font-semibold lg:font-bold'
              }>
              {service.title}
            </figcaption>
            <div
              className={
                'size-20 lg:size-24 xl:size-28 p-4 rounded-full hover:shadow-lg transition-all ease-in-out duration-300 overflow-hidden'
              }>
              <img
                src={service.image}
                alt={service.title}
                className={'w-full h-full object-cover'}
              />
            </div>
            <p className={'text-sm md:text-base lg:text-lg'}>
              {service.description}
            </p>
            <a
              href={service.href}
              className={
                'text-primary-50 inline-flex items-center gap-4 transition-colors duration-300 bg-primary-700 hover:bg-primary-500 px-4 py-2 rounded-lg'
              }>
              <span>Know More</span>
              <span>
                <HiChevronRight className={'size-4 md:size-6 lg:size-8'} />
              </span>
            </a>
          </figure>
        ))}
      </div>

      {/* <div className={'rounded-3xl lg:rounded-full py-8 px-8 bg-white'}>
        <div
          className={'grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6 lg:gap-8'}>
          <div
            className={
              'col-span-full lg:col-span-1 size-8 sm:size-10 md:size-12 lg:size-16 mx-auto self-center'
            }>
            <img
              src={'/telephone.svg'}
              alt={'Phone Icon'}
              className={'w-full h-full object-cover'}
            />
          </div>
          <div
            className={
              'col-span-full lg:col-span-3 text-center space-y-2 md:space-y-4'
            }>
            <p
              className={
                'text-base md:text-lg lg:text-xl font-medium lg:font-semibold'
              }>
              Want to Order Content in Bulk?
            </p>
            <h4
              className={
                'text-lg md:text-xl lg:text-2xl xl:text-3xl font-semibold md:font-bold'
              }>
              Let's Get Connected For a Free Custom Quote
            </h4>
          </div>
          <div
            className={
              'col-span-full lg:col-span-1 inline-grid gap-2 justify-items-center content-center'
            }>
            <span className={'font-semibold'}>Call Us At: +91 8921427573</span>
            <button
              className={
                'bg-blue-500 px-6 py-2 rounded-lg text-white inline-flex items-center gap-2'
              }>
              <span>SEND MESSAGE</span>
              <span>
                <HiChevronRight className={'size-4 md:size-6 lg:size-8'} />
              </span>
            </button>
          </div>
        </div>
      </div> */}

      <div
        data-aos='fade-down'
        data-aos-easing='ease-in-out'
        data-aos-delay='300'
        data-aos-offset='500'
        className='bg-gradient-to-r from-primary-700 to-primary-500 min-h-[475px] rounded-2xl p-6 flex flex-col justify-center font-[sans-serif] overflow-hidden'>
        <div className='grid items-center justify-center h-full gap-16 md:grid-cols-2 max-md:text-center md:gap-8'>
          <div className='mx-auto space-y-4 md:max-w-md'>
            <h2 className='text-white text-4xl md:text-5xl font-extrabold mb-6 md:!leading-[55px]'>
              Want to Order Content in Bulk?
            </h2>
            <p className='text-base text-white'>
              Let's Get Connected For a Free Custom Quote
            </p>
            <p className={'font-semibold text-primary-50'}>
              Call Us At: +91 8921427573
            </p>
            <div className='mt-12'>
              <button
                type='button'
                className='px-8 py-2 text-base font-semibold tracking-wider transition-all duration-300 border border-white outline-none text-primary-500 bg-primary-50 hover:bg-transparent hover:text-primary-100'>
                Send Message
              </button>
            </div>
          </div>
          <div className='md:text-right'>
            <img
              src='https://readymadeui.com/bg-image.webp'
              alt='Premium Benefits'
              className='object-cover'
            />
          </div>
        </div>
      </div>
    </section>
  );
}
