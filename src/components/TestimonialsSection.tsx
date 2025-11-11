import Slider from 'react-slick';

const testimonials = [
  {
    id: crypto.randomUUID(),
    name: 'Jenny Wilson',
    designation: 'Project Manager at Microsoft',
    image:
      'https://cdn.rareblocks.xyz/collection/celebration/images/testimonials/1/avatar-1.jpg',
    content:
      '“Amet minim mollit non deserunt ullam co est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat”',
  },
  {
    id: crypto.randomUUID(),
    name: 'Robert Fox',
    designation: 'Founder at Brain.co',
    image:
      'https://cdn.rareblocks.xyz/collection/celebration/images/testimonials/1/avatar-2.jpg',
    content:
      '“Amet minim mollit non deserunt ullam co est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat”',
  },
  {
    id: crypto.randomUUID(),
    name: 'Kristin Watson',
    designation: 'UX Designer at Google',
    image:
      'https://cdn.rareblocks.xyz/collection/celebration/images/testimonials/1/avatar-3.jpg',
    content:
      '“Amet minim mollit non deserunt ullam co est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat”',
  },
];

export default function TestimonialsSection() {
  const settings = {
    accessibility: true,
    arrows: false,
    autoplay: true,
    dots: true,
    draggable: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3.1,
    slidesToScroll: 2,
    pauseOnDotsHover: true,
    pauseOnFocus: true,
    pauseOnHover: true,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1192,
        settings: {
          slidesToShow: 2.5,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2.1,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1.8,
          slidesToScroll: 2,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1.5,
          slidesToScroll: 2,
          initialSlide: 2,
          dots: false,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1.3,
          slidesToScroll: 1,
          dots: false,
        },
      },
      {
        breakpoint: 567,
        settings: {
          slidesToShow: 1.2,
          slidesToScroll: 1,
          dots: false,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1.1,
          slidesToScroll: 1,
          dots: false,
        },
      },
      {
        breakpoint: 320,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          dots: false,
        },
      },
    ],
  };

  return (
    <section
      id='testimonials'
      className={
        'max-w-[85em] mx-auto px-4 py-10 md:py-12 lg:py-14 xl:py-16 space-y-4 md:space-y-8 lg:space-y-10 xl:space-y-12'
      }>
      <div className='space-y-8 md:space-y-12 lg:space-y-16 xl:space-y-20'>
        <div className='max-w-2xl mx-auto space-y-4 text-center'>
          <h2 className='text-3xl font-bold leading-tight text-gray-800 sm:text-4xl lg:text-5xl'>
            Trusted by <span className='text-primary-600'>30k+</span> world
            class companies & design teams
          </h2>

          <blockquote
            cite='#'
            className={'text-sm md:text-base lg:text-lg font-medium'}>
            <p>Content that trusted by top brands and creative teams.</p>
          </blockquote>
        </div>
        <div className='slider-container'>
          <Slider {...settings} lazyLoad='progressive'>
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className='w-full h-full px-2 overflow-hidden rounded-lg aspect-auto md:aspect-square sm:px-4 md:px-6'>
                <div className='px-8 py-12 bg-white rounded-lg'>
                  <div className='relative w-24 h-24 mx-auto'>
                    <img
                      className='relative object-cover w-24 h-24 mx-auto rounded-full'
                      src={testimonial.image}
                      alt={testimonial.name}
                    />
                    <div className='absolute top-0 right-0 flex items-center justify-center rounded-full bg-primary-600 w-7 h-7'>
                      <svg
                        className='w-4 h-4 text-white'
                        xmlns='http://www.w3.org/2000/svg'
                        viewBox='0 0 24 24'
                        fill='currentColor'>
                        <path d='M20.309 17.708C22.196 15.66 22.006 13.03 22 13V5a1 1 0 0 0-1-1h-6c-1.103 0-2 .897-2 2v7a1 1 0 0 0 1 1h3.078a2.89 2.89 0 0 1-.429 1.396c-.508.801-1.465 1.348-2.846 1.624l-.803.16V20h1c2.783 0 4.906-.771 6.309-2.292zm-11.007 0C11.19 15.66 10.999 13.03 10.993 13V5a1 1 0 0 0-1-1h-6c-1.103 0-2 .897-2 2v7a1 1 0 0 0 1 1h3.078a2.89 2.89 0 0 1-.429 1.396c-.508.801-1.465 1.348-2.846 1.624l-.803.16V20h1c2.783 0 4.906-.771 6.309-2.292z'></path>
                      </svg>
                    </div>
                  </div>
                  <blockquote className='mt-7'>
                    <p className='text-lg text-black'>{testimonial.content}</p>
                  </blockquote>
                  <p className='text-base font-semibold tex-tblack mt-9'>
                    {testimonial.name}
                  </p>
                  <p className='mt-1 text-base text-gray-600'>
                    {testimonial.designation}
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
