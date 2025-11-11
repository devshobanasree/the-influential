const dummyData = [
  {
    id: crypto.randomUUID(),
    frontTitle: 'Front Side',
    frontDescription: 'Hover on this card and see the backside',
    backTitle: 'Back Side',
    backDescription: 'How are you? Go ahead and implement a card.',
    frontImage:
      'https://images.unsplash.com/photo-1501786223405-6d024d7c3b8d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    backImage:
      'https://images.unsplash.com/photo-1735447286068-9eb314f5f4b4?q=80&w=2127&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: crypto.randomUUID(),
    frontTitle: 'Front Side',
    frontDescription: 'Hover on this card and see the backside',
    backTitle: 'Back Side',
    backDescription: 'How are you? Go ahead and implement a card.',
    frontImage:
      'https://images.unsplash.com/photo-1736192326255-89d26db112c3?q=80&w=1936&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    backImage:
      'https://images.unsplash.com/photo-1736185597807-371cae1c7e4e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: crypto.randomUUID(),
    frontTitle: 'Front Side',
    frontDescription: 'Hover on this card and see the backside',
    backTitle: 'Back Side',
    backDescription: 'How are you? Go ahead and implement a card.',
    frontImage:
      'https://images.unsplash.com/photo-1685707912391-1c95a6ea539b?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    backImage:
      'https://images.unsplash.com/photo-1736018546394-8787cf3ffd28?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: crypto.randomUUID(),
    frontTitle: 'Front Side',
    frontDescription: 'Hover on this card and see the backside',
    backTitle: 'Back Side',
    backDescription: 'How are you? Go ahead and implement a card.',
    frontImage:
      'https://images.unsplash.com/photo-1735657090785-6dedbad1f19b?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    backImage:
      'https://images.unsplash.com/photo-1735501804395-b6d4801c0d9d?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
];

export default function ExtraSection() {
  return (
    <section
      className={
        'max-w-[85em] mx-auto px-4 py-10 md:py-12 lg:py-14 xl:py-16 space-y-4 md:space-y-8 lg:space-y-10 xl:space-y-12 aspect-auto'
      }>
      <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4'>
        <div className='relative w-full h-full group perspective-1200 aspect-square'>
          <div className='t-0 absolute transform rounded-lg shadow-lg transition duration-[1.5s] backface-hidden group-hover:rotate-y-180 overflow-hidden'>
            <div className={'p-4 bg-white aspect-square'}>
              <div className={'aspect-square'}>
                <img
                  src={dummyData[0].frontImage}
                  alt={dummyData[0].frontTitle}
                  width={500}
                  height={500}
                  className={'w-full h-full object-cover'}
                  loading='lazy'
                  fetchPriority='high'
                />
              </div>
            </div>
          </div>
          <div className='t-0 absolute transform rounded-lg shadow-lg transition duration-[1.5s] -rotate-y-180 backface-hidden group-hover:rotate-y-0 overflow-hidden'>
            <div className={'p-4 bg-white aspect-square'}>
              <div className={'aspect-square'}>
                <img
                  src={dummyData[0].backImage}
                  alt={dummyData[0].frontTitle}
                  width={500}
                  height={500}
                  className={'w-full h-full object-cover'}
                  loading='lazy'
                  fetchPriority='high'
                />
              </div>
            </div>
          </div>
        </div>
        <div className='relative w-full h-full group perspective-1200 aspect-square'>
          <div className='t-0 absolute transform rounded-lg shadow-lg transition duration-[1.5s] backface-hidden group-hover:rotate-y-180 overflow-hidden'>
            <div className={'p-4 bg-white aspect-square'}>
              <div className={'aspect-square'}>
                <img
                  src={dummyData[1].frontImage}
                  alt={dummyData[1].frontTitle}
                  width={500}
                  height={500}
                  className={'w-full h-full object-cover'}
                  loading='lazy'
                  fetchPriority='high'
                />
              </div>
            </div>
          </div>
          <div className='t-0 absolute transform rounded-lg shadow-lg transition duration-[1.5s] -rotate-y-180 backface-hidden group-hover:rotate-y-0 overflow-hidden'>
            <div className={'p-4 bg-white aspect-square'}>
              <div className={'aspect-square'}>
                <img
                  src={dummyData[1].backImage}
                  alt={dummyData[1].frontTitle}
                  width={500}
                  height={500}
                  className={'w-full h-full object-cover'}
                  loading='lazy'
                  fetchPriority='high'
                />
              </div>
            </div>
          </div>
        </div>
        <div className='relative w-full h-full group perspective-1200 aspect-square'>
          <div className='t-0 absolute transform rounded-lg shadow-lg transition duration-[1.5s] backface-hidden group-hover:rotate-y-180 overflow-hidden'>
            <div className={'p-4 bg-white aspect-square'}>
              <div className={'aspect-square'}>
                <img
                  src={dummyData[2].frontImage}
                  alt={dummyData[2].frontTitle}
                  width={500}
                  height={500}
                  className={'w-full h-full object-cover'}
                  loading='lazy'
                  fetchPriority='high'
                />
              </div>
            </div>
          </div>
          <div className='t-0 absolute transform rounded-lg shadow-lg transition duration-[1.5s] -rotate-y-180 backface-hidden group-hover:rotate-y-0 overflow-hidden'>
            <div className={'p-4 bg-white aspect-square'}>
              <div className={'aspect-square'}>
                <img
                  src={dummyData[2].backImage}
                  alt={dummyData[2].frontTitle}
                  width={500}
                  height={500}
                  className={'w-full h-full object-cover'}
                  loading='lazy'
                  fetchPriority='high'
                />
              </div>
            </div>
          </div>
        </div>
        <div className='relative w-full h-full group perspective-1200 aspect-square'>
          <div className='t-0 absolute transform rounded-lg shadow-lg transition duration-[1.5s] backface-hidden group-hover:rotate-y-180 overflow-hidden'>
            <div className={'p-4 bg-white aspect-square'}>
              <div className={'aspect-square'}>
                <img
                  src={dummyData[3].frontImage}
                  alt={dummyData[3].frontTitle}
                  width={500}
                  height={500}
                  className={'w-full h-full object-cover'}
                  loading='lazy'
                  fetchPriority='high'
                />
              </div>
            </div>
          </div>
          <div className='t-0 absolute transform rounded-lg shadow-lg transition duration-[1.5s] -rotate-y-180 backface-hidden group-hover:rotate-y-0 overflow-hidden'>
            <div className={'p-4 bg-white aspect-square'}>
              <div className={'aspect-square'}>
                <img
                  src={dummyData[3].backImage}
                  alt={dummyData[3].frontTitle}
                  width={500}
                  height={500}
                  className={'w-full h-full object-cover'}
                  loading='lazy'
                  fetchPriority='high'
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='relative grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4'>
        {dummyData.map((data) => (
          <div className='relative w-full h-full group perspective-1200 aspect-square'>
            <div className='t-0 absolute transform rounded-lg shadow-lg transition duration-[1.5s] backface-hidden group-hover:rotate-y-180 overflow-hidden'>
              <div className={'aspect-square'}>
                <img
                  src={data.frontImage}
                  alt={data.frontTitle}
                  className={'w-full h-full object-cover'}
                  width={500}
                  height={500}
                />
              </div>
              <div className='p-6'>
                <h5 className='mb-2 text-2xl font-semibold text-gray-900'>
                  {data.frontTitle}
                </h5>
                <p>{data.frontDescription}</p>
              </div>
            </div>
            <div className='t-0 absolute transform rounded-lg shadow-lg transition duration-[1.5s] -rotate-y-180 backface-hidden group-hover:rotate-y-0 overflow-hidden'>
              <div className={'aspect-square'}>
                <img
                  src={data.backImage}
                  alt={data.backTitle}
                  className={'w-full h-full object-cover'}
                  width={500}
                  height={500}
                />
              </div>
              <div className='p-6'>
                <h5 className='mb-2 text-2xl font-semibold text-gray-900'>
                  {data.backTitle}
                </h5>
                <p>{data.backDescription}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
