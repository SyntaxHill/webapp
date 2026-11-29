import React from 'react';
import '../css/Navbar.css';
import { CupSoda, Search } from 'lucide-react';

const Arch = (props) => {
    return (
        <nav>
            <div className="searchBar">
                <Search/>
                <input
                    type="text"
                    name="search-input"
                    id="searchInput"
                    placeholder={props.searchSuggestion}
                />
            </div>
            <div className="extras">
                <li>
                    <a href="#">About</a>
                </li>
                <li>
                    <a href="#">
                        <CupSoda/>
                        Buy Me a Coffe!
                    </a>
                </li>
            </div>
        </nav>
    );
};

export default Arch;
