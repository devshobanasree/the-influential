import { useState } from 'react';
import { HiOutlineBars3, HiOutlineXMark } from 'react-icons/hi2';

export default function Header() {
  const [open, setOpen] = useState(false);

  function tooggleMenu() {
    setOpen((prev) => !prev);
  }

  return (
    <header className={'px-4 py-2 sticky top-0 z-50 bg-primary-50 shadow-lg'}>
      <nav className={`flex w-full items-center`}>
        {/* <div className='container'> */}
        <div className='relative flex items-center justify-between w-full'>
          <div className='max-w-full px-4 w-60'>
            <a
              href='/'
              className='inline-flex justify-start w-full xl:justify-center'>
              <img
                src='/logo.jpeg'
                alt='the-influential-content'
                width={150}
                height={150}
                className={'size-16 md:size-18 lg:size-20 rounded-full'}
              />
            </a>
          </div>
          <div className='flex items-center w-full px-4 justify-evenly'>
            <div>
              <button
                onClick={tooggleMenu}
                id='navbarToggler'
                className={` ${
                  open && 'navbarTogglerActive'
                } absolute right-4 top-1/2 block -translate-y-1/2 rounded-lg px-3 py-[6px] ring-primary-500 focus:ring-2 xl:hidden`}>
                {!open ? (
                  <HiOutlineBars3 className={'text-2xl text-primary-500'} />
                ) : null}
                {open ? (
                  <HiOutlineXMark className={'text-2xl text-primary-500'} />
                ) : null}
                <span className={'sr-only'}>hamburger menu</span>
              </button>
              <div
                id='navbarCollapse'
                className={`absolute right-4 top-full w-full max-w-[250px] rounded-lg px-6 py-5 bg-white xl:bg-transparent shadow-md xl:static xl:block xl:w-full xl:max-w-full xl:shadow-none ${
                  !open && 'hidden'
                } `}>
                <ul className='block gap-4 xl:flex'>
                  <ListItem NavLink='#home' onToggle={tooggleMenu}>
                    Home
                  </ListItem>
                  <ListItem NavLink='#about' onToggle={tooggleMenu}>
                    About
                  </ListItem>
                  <ListItem NavLink='#services' onToggle={tooggleMenu}>
                    Services
                  </ListItem>
                  <ListItem NavLink='#process' onToggle={tooggleMenu}>
                    Process to write
                  </ListItem>
                  <ListItem NavLink='#testimonials' onToggle={tooggleMenu}>
                    Testimonials
                  </ListItem>
                  <ListItem NavLink='#faqs' onToggle={tooggleMenu}>
                    FAQs
                  </ListItem>
                  <div className={'block xl:hidden'}>
                    <a
                      href='#contactus'
                      onClick={tooggleMenu}
                      className='block px-4 py-2 text-base font-medium text-center rounded-md text-primary-50 bg-primary-600 hover:bg-primary-500/90'>
                      Contact us
                    </a>
                  </div>
                </ul>
              </div>
            </div>
            <div className='justify-end hidden pr-16 xl:flex xl:pr-0'>
              <a
                href='#contactus'
                className='py-3 text-base font-medium rounded-md text-primary-50 bg-primary-600 px-7 hover:bg-primary-500/90'>
                Contact us
              </a>
            </div>
          </div>
        </div>
        {/* </div> */}
      </nav>
    </header>
  );
}

const ListItem = ({
  children,
  NavLink,
  onToggle,
}: {
  children: React.ReactNode;
  NavLink: string;
  onToggle?: () => void;
}) => {
  return (
    <>
      <li>
        <a
          href={NavLink}
          onClick={onToggle}
          className='flex py-2 text-base font-medium text-primary-500 hover:text-primary-700 xl:ml-12 xl:inline-flex'>
          {children}
        </a>
      </li>
    </>
  );
};
