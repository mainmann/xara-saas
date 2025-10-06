import {Link as LinkScroll} from "react-scroll"
import {useEffect, useState} from "react";
import clsx from 'clsx'



const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [hasScrolled, setHasScrolled] = useState(false);

    useEffect(()=> {
        const handleScroll = () => {
            setHasScrolled(window.scrollY > 32);
        }

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        }
    }, [])

    const [activeLink, setActiveLink] = useState(null);

    const handleSetActive = (to) => {
        setActiveLink(to);
    };

    const NavLink = ({ title }) => {
        return (
            <LinkScroll
                onClick={()=> setIsOpen(false)}
                to={title}
                offset={-100}
                hashSpy
                smooth="easeInOutQuart"
                duration={500}
                onSetActive={handleSetActive}
                className={clsx("uppercase transition-colors duration-500 cursor-pointer hover:text-p1 max-lg:my-4 text-lg-nav base-bold", {
                    "nav-active": activeLink === title
                })}
            >
                {title}
            </LinkScroll>
        );
    }


  return(

      <header className={clsx('fixed top-0 left-0 z-50 w-full transition-all duration-500',
          hasScrolled ? 'py-2 bg-black-100/40 backdrop-blur-2xl' : 'py-5 max-lg:py-4')}>

      <div className={`container flex h-14 items-center max-lg:px-5`}>
          <a className={`lg:hidden flex-1 cursor-pointer z-2`} href="/">
              <img src="/images/XARA.svg" width={115} height={55} alt="logo.svg"/>
          </a>

              {/* Spacing and mobile div */}
          <div
              className={clsx("w-full max-lg:fixed max-lg:top-0 max-lg:left-0 max-lg:w-full max-lg:bg-s2 max-lg:opacity-0",
                  isOpen ? "max-lg:opacity-100" : "max-lg:pointer-events-none")}>

              <div className={` max-lg:relative max-lg:flex max-lg:flex-col
                    max-lg:min-h-screen max-lg:p-6 max-lg:overflow-hidden sidebar-before max-md:px-4`}>
              {/*  Navbar  */}
              <nav className={`max-lg:relative max-lg:z-2 max-lg:my-auto`}>
                  <ul className={`flex max-lg:block max-lg:px-12`}>
                      <li className={`nav-li`}>
                          <NavLink title= "features" />
                          <div className= "dot" />
                          <NavLink title= "pricing" />
                      </li>

                          <li className="nav-logo">
                              <LinkScroll
                              to="Hero"
                              offset={-250}
                              spy
                              smooth
                              className={clsx("max-lg:hidden transition-transform duration-500 cursor-pointer")}>
                                  <img src="/images/XARA.svg" width={160} height={55} alt="logo.svg"/>
                              </LinkScroll>
                          </li>
                      <li className={`nav-li`}>
                       <NavLink title="faq" />
                          <div className={`dot`}/>
                          <NavLink title="download" />
                      </li>
                  </ul>
              </nav>

                  <div className="lg:hidden block absolute top-1/2 left-0 w-[960px] h-[380px] translate-x-[-290px] -translate-y-1/2 rotate-90">
                  <img src="/images/bg-outlines.svg" width={960} height={380} alt="outline.svg"
                       className="relative z-2" />
                  <img src="/images/bg-outlines-fill.png" width={960} height={380} alt="outline.png"
                       className="absolute inset-0 mix-blend-soft opacity-5" />
                  </div>
          </div>
        </div>
          {/* Mobile Nav Btn */}
          <button
              className="lg:hidden z-2 size-10 border-2 border-s4/25 rounded-full flex justify-center items-center"
              onClick={() => setIsOpen((prevState) => !prevState)}>
              <img src={`/images/${isOpen ? "close" : "magic" }.svg`}
                   alt="nav-btn"
                   className="size-1/2 object-contain"
              />
          </button>
      </div>
  </header>
)
};

export default Header;
