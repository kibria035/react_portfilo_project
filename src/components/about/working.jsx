import React, { Fragment } from 'react'
import { Container } from 'react-bootstrap'
import './NavbarTop.css'
const navLinks = [
    {
        display: 'Home',
        url: '#home',
    },
    {
        display: 'About',
        url: '#about',
    },
    {
        display: 'Services',
        url: '#service',
    },
    {
        display: 'Portfolio',
        url: '#portfolio',
    },
    {
        display: 'Contact',
        url: '#contact',
    },
    {
        display: 'Home',
        url: '#home',
    },
]


const NavbarTop = () => {
  return (
    
    <Fragment>
        <header className='header'>
         <Container>
            <div className='navigation d-flex align-items-center justify-content-between'>
                <div className='logo'>
                    <h5>Kibria</h5>
                    </div>
            <div className='nav_menu'>
                <ul className='nav_list'>
                  {
                    navLinks.map((item,index) => 
                    (
                    < li className='nav_item' key={index}>
                        <a href={item.url}>{item.display}</a>
                    </li>)
                )}
                </ul>

            </div>
            <div className='nav_right d-flex align-items-center gap-4'>
                <button className='btn'>Let's Talk</button>
                <span className='mobile_menu'>< i class="ri-menu-line"></i></span>
            </div>
            </div>
         </Container>
       </header>
    </Fragment>
  )
}

export default NavbarTop
/*.header{
    width: 100%;
    height: 70px;
    line-height: 70px;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1;
}
.logo h5{
    font-size: 1.3rem;
    color: #7865ff;
}
.nav_list{
    display: flex;
    align-items: center;
    column-gap: 2.7rem;
}
.nav_item a{
    color: #fff;
    transition: 0.3s;
   text-decoration: none;
   font-weight: 400;
   cursor: pointer;
}



.nav_item a:hover{
    color:#7865ff;
}
.btn{
    background: #7865ff;
    color: #fff;
    border: none;
    outline: none;
    border-radius: 5px;
    font-size: .9rem;
    padding: 7px 25px;
}
.btn:hover{
    color: #7865ff;
}
.mobile_menu i{
    color: #fff;
    font-size: 1.3rem;
    cursor: pointer;
}
.mobile_menu {
    display: none;
}

.header_shrink{
    background: #132347;
    box-shadow: 2px 2px 4px -2px #7765ffbd;
}
*/