import React from 'react';
import {NavLink} from 'react-router-dom';

import './NavLinks.css';

const NavLinks = () => {
    return (
        <ul className='nav-links'>
            <li>
                <NavLink to='/' exact> Cerca </NavLink>
            </li>
            <li>
                <NavLink className='tasto_dona' to='/donate'> Offrimi un caffè!</NavLink>
            </li>
        </ul>
    );
};

export default NavLinks;