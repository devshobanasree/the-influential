import {
  HiOutlineAcademicCap,
  HiOutlineCheck,
  HiOutlineXMark,
  HiUser,
} from 'react-icons/hi2';
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from 'react-vertical-timeline-component';
import { useObserver } from '../contexts/ObserverContextProvider';

export default function Timeline() {
  const { ref, inView } = useObserver();
  const NODE_ENV = import.meta.env;

  function toggleInView() {
    alert(ref);
  }

  return (
    <>
      {NODE_ENV.DEV ? (
        <div className={'fixed top-12 left-12 z-[500] bg-red-500 p-4'}>
          {inView ? <HiOutlineCheck /> : <HiOutlineXMark />}
        </div>
      ) : null}

      <div ref={ref}>
        <VerticalTimeline animate={inView} lineColor='#C27BF4'>
          <VerticalTimelineElement
            visible={inView}
            className='vertical-timeline-element--work text-slate-800'
            contentStyle={{ background: '#5A0C92', color: '#fff' }}
            contentArrowStyle={{
              borderRight: '7px solid  rgba(90, 12, 146, 1)',
            }}
            date='2021-22'
            dateClassName={'text-slate-800'}
            iconStyle={{
              background: 'rgba(90, 12, 146, 1)',
              color: '#fff',
            }}
            icon={<HiOutlineAcademicCap />}
            iconClassName='cursor-pointer'
            iconOnClick={toggleInView}>
            <h3 className='text-base font-semibold xs:text-lg md:text-xl lg:text-2xl'>
              From Humble Beginnings to Content Powerhouse: The Influential
              Content Story
            </h3>
            <p className={'text-xs xs:text-sm md:text-base'}>
              It all began in 2022, with a flicker of curiosity in a small room.
              Two BTech graduates, Akshita Jain and Chirag Jain, balanced
              freelance gigs with their day jobs. They weren't aiming to build a
              content empire – they just craved to understand the magic formula:
              how businesses blossom, stories shape brands, and simple ideas
              ignite powerful marketing strategies.
            </p>
            <p className={'text-xs xs:text-sm md:text-base'}>
              This curiosity was the spark that ignited The Influential Content.
              What started with freelance projects for local businesses soon
              transformed into something far greater – a full-fledged agency
              dedicated to fueling brand growth with the power of words.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            visible={!inView}
            className='vertical-timeline-element--work'
            contentStyle={{ background: '#5A0C92', color: '#fff' }}
            contentArrowStyle={{
              borderRight: '7px solid  rgba(90, 12, 146, 1)',
            }}
            date='2022-23'
            dateClassName={'text-slate-800'}
            iconStyle={{
              background: 'rgba(90, 12, 146, 1)',
              color: '#fff',
            }}
            icon={<HiUser />}
            iconClassName='cursor-pointer'
            iconOnClick={toggleInView}>
            <h3 className='text-base font-semibold xs:text-lg md:text-xl lg:text-2xl'>
              From Spark to Sprout
            </h3>

            <p className={'text-xs xs:text-sm md:text-base'}>
              The Influential Content sprouted from a seed of curiosity,
              nurtured by Akshita and Chirag's dedication. Those initial
              freelance projects were the agency's first steps, each one a
              valuable lesson in the art of crafting content that resonates. By
              the end of 2023, their passion had attracted a team of five, and
              The Influential Content was already working with over 50 clients
              across various industries.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            visible={!inView}
            className='vertical-timeline-element--work'
            contentStyle={{ background: '#5A0C92', color: '#fff' }}
            contentArrowStyle={{
              borderRight: '7px solid  rgba(90, 12, 146, 1)',
            }}
            date='2023-24'
            dateClassName={'text-slate-800'}
            iconStyle={{
              background: 'rgba(90, 12, 146, 1)',
              color: '#fff',
            }}
            icon={<HiUser />}
            iconClassName='cursor-pointer'
            iconOnClick={toggleInView}>
            <h3 className='text-base font-semibold xs:text-lg md:text-xl lg:text-2xl'>
              Branching Out and Taking Root
            </h3>

            <p className={'text-xs xs:text-sm md:text-base'}>
              The year 2023-24 witnessed The Influential Content blossoming. The
              team grew to a vibrant force of 15, their expertise sought after
              by over 150 clients. They honed their skills in crafting content
              that not only resonates but also converts. From website copy to
              social media posts, The Influential Content became a trusted
              partner for businesses seeking to establish their voice in the
              digital landscape.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            visible={!inView}
            className='vertical-timeline-element--work'
            contentStyle={{ background: '#5A0C92', color: '#fff' }}
            contentArrowStyle={{
              borderRight: '7px solid  rgba(90, 12, 146, 1)',
            }}
            date='2024-25'
            dateClassName={'text-slate-800'}
            iconStyle={{
              background: 'rgba(90, 12, 146, 1)',
              color: '#fff',
            }}
            icon={<HiUser />}
            iconClassName='cursor-pointer'
            iconOnClick={toggleInView}>
            <h3 className='text-base font-semibold xs:text-lg md:text-xl lg:text-2xl'>
              Reaching New Heights
            </h3>
            <p className={'text-xs xs:text-sm md:text-base'}>
              Today, The Influential Content stands tall as a team of 20, a
              testament to their unwavering commitment to client growth. They
              now collaborate with over 300 clients, from budding startups to
              established names. Their mission remains the same: to create
              content that works, resonates, and sells.
            </p>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            visible={!inView}
            iconStyle={{
              background: 'rgba(90, 12, 146, 1)',
              color: '#fff',
            }}
            contentStyle={{ background: '#5A0C92', color: '#fff' }}
            contentArrowStyle={{
              borderRight: '7px solid  rgba(90, 12, 146, 1)',
            }}
            icon={<HiUser />}
            iconClassName='cursor-pointer'
            iconOnClick={toggleInView}>
            <h3 className='text-base font-semibold xs:text-lg md:text-xl lg:text-2xl'>
              More Than Just Words: We're Your Growth Partner
            </h3>
            <p className={'text-xs xs:text-sm md:text-base'}>
              We understand the uphill battle of building something from the
              ground up. That's why we're more than just a content agency –
              we're your partner in growth. We've been there, and we know what
              it takes to thrive in the digital jungle.
            </p>
          </VerticalTimelineElement>

          {/* <VerticalTimelineElement
          iconStyle={{ background: 'rgb(16, 204, 82)', color: '#fff' }}
          icon={<HiUser />}
        /> */}
        </VerticalTimeline>
      </div>
    </>
  );
}
