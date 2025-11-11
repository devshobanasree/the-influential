import { HiOutlineArrowSmallUp } from 'react-icons/hi2';

export default function ScrollToTop() {
  function handleGoTop() {
    window.scrollTo({
      top: 0,
    });
  }

  return (
    <div className='fixed bottom-4 right-4'>
      <button
        className='p-2 text-sm font-bold rounded-full cursor-pointer text-primary-50 bg-primary-500'
        onClick={handleGoTop}>
        <span className='sr-only'> Back to top</span>
        <span>
          <HiOutlineArrowSmallUp className='size-6' />
        </span>
      </button>
    </div>
  );
}
