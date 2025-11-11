import Slider from 'react-slick';
import BrandLogo1 from '/company-logos/brand1.svg';
import BrandLogo2 from '/company-logos/brand2.svg';
import BrandLogo3 from '/company-logos/brand3.svg';
import BrandLogo4 from '/company-logos/brand4.svg';
import BrandLogo5 from '/company-logos/brand5.svg';
import BrandLogo6 from '/company-logos/brand6.svg';
import BrandLogo7 from '/company-logos/brand7.svg';
import BrandLogo8 from '/company-logos/brand8.svg';

const logos = [
  BrandLogo1,
  BrandLogo2,
  BrandLogo3,
  BrandLogo4,
  BrandLogo5,
  BrandLogo6,
  BrandLogo7,
  BrandLogo8,
];

export default function LogoSection() {
  const settings = {
    accessibility: true,
    arrows: false,
    autoplay: true,
    dots: false,
    draggable: true,
    infinite: true,
    speed: 500,
    slidesToShow: 6.1,
    slidesToScroll: 2,
    pauseOnDotsHover: true,
    pauseOnFocus: true,
    pauseOnHover: true,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1192,
        settings: {
          slidesToShow: 5.5,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 4.5,
          slidesToScroll: 2,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 3.5,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 2.3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 567,
        settings: {
          slidesToShow: 2.1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1.8,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 320,
        settings: {
          slidesToShow: 1.5,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section
      className={
        'max-w-[85em] mx-auto px-4 py-10 md:py-12 lg:py-14 xl:py-16 space-y-4 md:space-y-8 lg:space-y-10 xl:space-y-12'
      }>
      <h2
        className={
          'text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center'
        }>
        Trusted by over 500<sup>+</sup> companies
      </h2>

      <div className='slider-container'>
        <Slider {...settings}>
          {logos.map((logo, index) => (
            <figure key={index} className={'aspect-video h-8 w-full mr-8'}>
              <img
                src={logo}
                alt={`Brand Logo ${index + 1}`}
                className={'w-full h-full object-contain block mr-8'}
              />
            </figure>
          ))}
        </Slider>
      </div>
    </section>
  );
}
