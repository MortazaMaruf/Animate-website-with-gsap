import React, { createContext, useState } from 'react'

export const  NavContex = createContext();
const NavContext = ({children}) => {
    const [navOpen, setNavOpen] = useState(false)
  return (
    <div>
        <NavContex.Provider value={[navOpen,setNavOpen]} >
      {children}
        </NavContex.Provider>

    </div>
  )
}

export default NavContext
