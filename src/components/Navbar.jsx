import React from 'react'

const Navbar = ({theme, settheme}) => {
  return (
    <div className='flex justify-between items-center px-4 sm-px lg:px-24 xl:px-40 py-4 sticky top-0 z-20 backdrop-blur-xl font-medium bg-white/50 da70rk:bg-grey-900/70'>
      <img src={theme === 'dark' ? assets.logo_dark : assets.logo} className='w-32 sm:w-40' alt='' />
    </div>
  )
}

export default Navbar
