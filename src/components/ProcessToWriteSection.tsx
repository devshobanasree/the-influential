import CountUp from 'react-countup';
import { useObserver } from '../contexts/ObserverContextProvider';

const processData = [
  {
    id: crypto.randomUUID(),
    title: 'Share Your Vision',
    description:
      'Tell us your vision and your industry focus and writing style, and when it’s needed. And we want to know exactly what you care about.',
    image: '/process/img-1.jpg',
  },
  {
    id: crypto.randomUUID(),
    title: 'Meet Your Writing Partner',
    description:
      'We always provide the best writer for your project. Every writer on our team has true industry experience and writing skill. We select an expert who knows your field.',
    image: '/process/img-2.png',
  },
  {
    id: crypto.randomUUID(),
    title: 'Construct Your Message',
    description:
      'Your designated writer starts writing for your audience. Although, their emphasis on clear and engaging writing that you can ensure is adding value to your readers.',
    image: '/process/img-3.avif',
  },
  {
    id: crypto.randomUUID(),
    title: 'Expert Review Phase',
    description:
      'Not to worry, we have an editorial team standing by.They consider everything from how technically accurate how well the message flows.This added step ensures your content is polished and professional.',
    image: '/process/img-4.webp',
  },
  {
    id: crypto.randomUUID(),
    title: 'Your Content Preview',
    description:
      'For review, we fit your content. Take the time read through it and consider how closely it aligns with you vision. We want you to be happy every step of the way.',
    image: '/process/img-5.svg',
  },
];

export default function ProcessToWriteSection() {
  const { inView } = useObserver();

  return (
    <section
      id='process'
      className={
        'max-w-[85em] mx-auto px-4 py-10 md:py-12 lg:py-14 xl:py-16 space-y-4 md:space-y-8 lg:space-y-10 xl:space-y-12'
      }>
      <div
        className={
          'space-y-2 sm:space-y-4 md:space-y-6 lg:space-y-8 text-center'
        }>
        <h2 className={'text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold'}>
          Working Process
        </h2>
        <div className={'max-w-5xl mx-auto'}>
          <p
            className={
              'text-base md:text-lg lg:text-xl xl:text-2xl font-medium'
            }>
            Now Here Is How We Generate Your Content that help you take your
            business to the next level
          </p>
        </div>
      </div>

      <div className={'max-w-5xl mx-auto space-y-2 md:space-y-4 lg:space-y-6'}>
        {processData.map((data, idx) => (
          <div key={data.id} className={'space-y-2'}>
            <div>
              {idx % 2 === 0 ? (
                <figure
                  data-aos='fade-left'
                  className={'inline-grid grid-cols-3 gap-4 p-4'}>
                  <div
                    className={
                      'col-span-1 self-center justify-self-center bg-primary-400 rounded-full p-2'
                    }>
                    {/* <span
                      className={
                        'text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold block text-primary-800'
                      }>
                      {idx + 1}
                    </span> */}
                    <div
                      className={
                        'overflow-hidden aspect-square sm:size-24 md:text-36 lg:size-48 mx-auto'
                      }>
                      <img
                        src={data.image}
                        alt={data.title}
                        width={500}
                        height={500}
                        className={'w-full h-full object-cover rounded-full'}
                      />
                    </div>
                  </div>
                  <div
                    className={'col-span-2 space-y-2 md:space-y-4 self-center'}>
                    <h3
                      className={
                        'text-lg md:text-xl lg:text-2xl font-semibold lg:font-bold'
                      }>
                      {`${idx + 1}. ${data.title}`}
                    </h3>
                    <p className={'text-sm md:text-base'}>{data.description}</p>
                  </div>
                </figure>
              ) : (
                <figure
                  data-aos='fade-right'
                  className={'inline-grid grid-cols-3 gap-4 p-4'}>
                  <div
                    className={'col-span-2 space-y-2 md:space-y-4 self-center'}>
                    <h3
                      className={
                        'text-lg md:text-xl lg:text-2xl font-semibold lg:font-bold'
                      }>
                      {`${idx + 1}. ${data.title}`}
                    </h3>
                    <p className={'text-sm md:text-base'}>{data.description}</p>
                  </div>
                  <div
                    className={
                      'col-span-1 self-center justify-self-center bg-primary-400 rounded-full p-2'
                    }>
                    {/* <span
                      className={
                        'text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold block text-primary-800'
                      }>
                      {idx + 1}
                    </span> */}
                    <div
                      className={
                        'overflow-hidden aspect-square sm:size-24 md:text-36 lg:size-48 mx-auto'
                      }>
                      <img
                        src={data.image}
                        alt={data.title}
                        width={500}
                        height={500}
                        className={'w-full h-full object-cover rounded-full'}
                      />
                    </div>
                  </div>
                </figure>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className={'max-w-5xl mx-auto space-y-2 md:space-y-4 lg:space-y-6'}>
        <h3 className={'text-center text-lg md:text-xl lg:text-2xl font-bold'}>
          A content writing company you can count on
        </h3>

        <div
          className={
            'grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 text-center'
          }>
          <div data-aos='flip-down' className={'bg-white'}>
            <CountUp
              start={0}
              end={300}
              delay={0}
              suffix='+'
              duration={5}
              enableScrollSpy={true}
              scrollSpyDelay={50}
              redraw={inView}>
              {({ countUpRef }) => (
                <div
                  className={
                    'px-4 py-6 lg:py-8 rounded-lg inline-grid gap-2 md:gap-4'
                  }>
                  <h4
                    className={
                      'text-3xl md:text-4xl lg:text-5xl font-bold text-primary-500'
                    }>
                    <span ref={countUpRef}>300</span>
                  </h4>
                  <p
                    className={'font-semibold text-base md:text-lg lg:text-xl'}>
                    Agencies served
                  </p>
                </div>
              )}
            </CountUp>
          </div>
          <div data-aos='flip-down' className={'bg-white'}>
            <CountUp
              start={0}
              end={8000}
              delay={0}
              suffix='+'
              duration={5}
              enableScrollSpy={true}
              scrollSpyDelay={50}
              redraw={inView}>
              {({ countUpRef }) => (
                <div
                  className={
                    'px-4 py-6 lg:py-8 rounded-lg inline-grid gap-2 md:gap-4'
                  }>
                  <h4
                    className={
                      'text-3xl md:text-4xl lg:text-5xl font-bold text-primary-500'
                    }>
                    <span ref={countUpRef}>300</span>
                  </h4>
                  <p
                    className={'font-semibold text-base md:text-lg lg:text-xl'}>
                    Businesses served
                  </p>
                </div>
              )}
            </CountUp>
          </div>
          <div data-aos='flip-down' className={'bg-white'}>
            <CountUp
              start={0}
              end={300}
              delay={0}
              suffix='m+'
              duration={5}
              enableScrollSpy={true}
              scrollSpyDelay={50}
              redraw={inView}>
              {({ countUpRef }) => (
                <div
                  className={
                    'px-4 py-6 lg:py-8 rounded-lg inline-grid gap-2 md:gap-4'
                  }>
                  <h4
                    className={
                      'text-3xl md:text-4xl lg:text-5xl font-bold text-primary-500'
                    }>
                    <span ref={countUpRef}>300</span>
                  </h4>
                  <p
                    className={'font-semibold text-base md:text-lg lg:text-xl'}>
                    Words written
                  </p>
                </div>
              )}
            </CountUp>
          </div>
        </div>
      </div>
    </section>
  );
}
