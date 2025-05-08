import React, { useState, useEffect } from 'react'
import { GoHome } from 'react-icons/go'
import { SiYoutubeshorts } from 'react-icons/si'
import { MdOutlineSubscriptions, MdWatchLater } from 'react-icons/md'
import { BiVideo } from 'react-icons/bi'
import { FaChevronRight } from 'react-icons/fa6'
import { FaYoutube } from 'react-icons/fa'
import { SiYoutubestudio } from 'react-icons/si'
import { SiYoutubekids } from 'react-icons/si'
import { SiYoutubemusic } from 'react-icons/si'
import { SiTrendmicro } from 'react-icons/si'
import { HiOutlineShoppingBag } from 'react-icons/hi2'
import { PiMusicNoteLight } from 'react-icons/pi'
import { PiFilmSlateLight } from 'react-icons/pi'
import { CgMediaLive } from 'react-icons/cg'
import { SiYoutubegaming } from 'react-icons/si'
import { FaRegNewspaper } from 'react-icons/fa'
import { TfiCup } from 'react-icons/tfi'
import { PiLightbulbLight } from 'react-icons/pi'
import { SiStylelint } from 'react-icons/si'
import { MdPodcasts } from 'react-icons/md'
import { GiLinkedRings } from 'react-icons/gi'
import { IoSettingsOutline } from "react-icons/io5";
import { CiFlag1 } from "react-icons/ci";
import { IoIosHelpCircleOutline } from "react-icons/io";
import { MdOutlineFeedback } from "react-icons/md";

function Sidebar() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768); // 768px is a common breakpoint for tablets
    };

    // Check on initial render
    checkIfMobile();

    // Add event listener for window resize
    window.addEventListener('resize', checkIfMobile);

    // Clean up the event listener
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  const SidebarItems = [
    {
      id: 1,
      name: "Home",
      icon: <GoHome />
    },
    {
      id: 2,
      name: "Shorts",
      icon: <SiYoutubeshorts />
    },
    {
      id: 3,
      name: "Subscription",
      icon: <MdOutlineSubscriptions />
    }
  ];

  const SidebarItems2 = [
    {
      id: 1,
      name: "Your Channel",
      icon: <GoHome />
    },
    {
      id: 2,
      name: "History",
      icon: <SiYoutubeshorts />
    },
    {
      id: 3,
      name: "Playlist",
      icon: <MdOutlineSubscriptions />
    },
    {
      id:4,
      name: "Your Videos",
      icon: <BiVideo />
    },
    {
      id:5,
      name: "Watch later",
      icon: <MdWatchLater />
    },
    {
      id:6,
      name: "Liked videos",
      icon: <GiLinkedRings />
    }
  ];

  const SidebarItems3 = [
    {
      id: 1,
      name: "Trending",
      icon: <SiTrendmicro />
    },
    {
      id: 2,
      name: "Shopping",
      icon: <HiOutlineShoppingBag />
    },
    {
      id: 3,
      name: "Music",
      icon: <SiYoutubemusic />
    },
    {
      id:4,
      name: "Films",
      icon: <PiFilmSlateLight />
    },
    {
      id:5,
      name: "Live",
      icon: <CgMediaLive />
    },
    {
      id:6,
      name: "Gaming",
      icon: <SiYoutubegaming />
    },
    {
      id:7,
      name:"News",
      icon: <FaRegNewspaper />
    },
    {
      id:8,
      name: "Sport",
      icon: <TfiCup />
    },
    {
      id:9,
      name: "Courses",
      icon: <SiStylelint />
    },
    {
      id:10,
      name: "Fashion & Beauty",
      icon: <PiLightbulbLight />
    },
    {
      id:11,
      name: "Podcasts",
      icon: <MdPodcasts />
    }
  ];

  const SidebarItems4 = [
    {
      id: 1,
      name: "YouTube Premium",
      icon: <FaYoutube />
    },
    {
      id: 2,
      name: "YouTube Dtudio",
      icon: <SiYoutubestudio />
    },
    {
      id: 3,
      name: "YouTube Music",
      icon: <PiMusicNoteLight />
    },
    {
      id: 4,
      name: "YouTube Kids",
      icon: <SiYoutubekids />
    }
  ];

  const SidebarItems5 = [
    {
      id: 1,
      name: "Settings",
      icon: <IoSettingsOutline />
    },
    {
      id: 2,
      name: "Report History",
      icon: <CiFlag1 />
    },
    {
      id: 3,
      name: "Help",
      icon: <IoIosHelpCircleOutline />
    },
    {
      id: 4,
      name: "Send Feedback",
      icon: <MdOutlineFeedback />
    }
  ];


  return (
    <>
      {!isMobile && (
        <div className='px-6 w-[17%] h-[calc(100vh-6.625rem)] overflow-y-scroll overflow-x-hidden'>
          {/* Home */}
          <div className='space-y-3 items-center'>
            {SidebarItems.map((item) => (
              <div key={item.id} className='flex items-center space-x-6 hover:bg-gray-300 duration-300 rounded-xl p-1'>
                <div className='text-xl cursor-pointer'>{item.icon}</div>
                <span className='cursor-pointer'>{item.name}</span>
              </div>
            ))}
          </div>  
          <br /><hr />

          {/* -----------------You --------------------------*/}
          <div className='mt-5 space-y-3 items-center'>
            <div className='flex items-center space-x-2'>
              <h1 className='font-semibold'>You</h1>
              <FaChevronRight />
            </div>
            {SidebarItems2.map((item) => (
              <div key={item.id} className='flex items-center space-x-6 hover:bg-gray-300 duration-300 rounded-xl p-1'>
                <div className='text-xl cursor-pointer'>{item.icon}</div>
                <span className='cursor-pointer'>{item.name}</span>
              </div>
            ))}
          </div>  
          <br /><hr />    
          
          {/* ------------------------ Explore --------------------------------- */}
          <div className='mt-5 space-y-3 items-center'>
            <div className='flex items-center space-x-2'>
              <h1 className='font-semibold'>Explore</h1>
            </div>
            {SidebarItems3.map((item) => (
              <div key={item.id} className='flex items-center space-x-6 hover:bg-gray-300 duration-300 rounded-xl p-1'>
                <div className='text-xl cursor-pointer'>{item.icon}</div>
                <span className='cursor-pointer'>{item.name}</span>
              </div>
            ))}
          </div>  
          <br /><hr />    

          {/* ---------------- More from YouTube ----------------------------- */}
          <div className='mt-5 space-y-3 items-center'>
            <div className='flex items-center space-x-2'>
              <h1 className='font-semibold'>More from YouTube</h1>
            </div>
            {SidebarItems4.map((item) => (
              <div key={item.id} className='flex items-center space-x-6 hover:bg-gray-300 duration-300 rounded-xl p-1'>
                <div className='text-xl cursor-pointer text-red-500'>{item.icon}</div>
                <span className='cursor-pointer'>{item.name}</span>
              </div>
            ))}
          </div>  
          <br /><hr />    

          {/* ----------------------Settings--------------------------- */}
          <div className='mt-5 space-y-3 items-center'>
            {SidebarItems5.map((item) => (
              <div key={item.id} className='flex items-center space-x-6 hover:bg-gray-300 duration-300 rounded-xl p-1'>
                <div className='text-xl cursor-pointer'>{item.icon}</div>
                <span className='cursor-pointer'>{item.name}</span>
              </div>
            ))}
          </div>  
          <br /><hr /><br />

          <span className='text-xs font-semibold text-gray-600'>
            <pre>
              About Press Copyright<br />
              Contact to :<br />
              Kardam Developers
            </pre>
            <br />
            <p>Terms Privacy Policy &<br /> Safety  How YouTube <br /> works Test new features</p>
          </span>   
          <br />
          <p className='text-xs text-gray-800 mt-1 font-extrabold'>© 2025 Boby Kardam</p>
        </div>
      )}
    </>
  )
}

export default Sidebar