import { Bell, BellCheckIcon, BookAIcon, Heart, PersonStandingIcon, Settings2Icon, User2, User2Icon } from 'lucide-react';
import '../css/Sidebar.css'

const Sidebar = (props) => {
	return (
		<>
			<aside className="sideBar">
				<div className="title"><BookAIcon size={36}/>{props.title}</div>
				<div className="Profile">
					<div className="picture" ></div>
					<div className="profileName">{props.usrName}</div>
				</div>
				<div className="Options">
					<li><a href="/Account"><User2/> Account</a></li>
					<li><a href="/notification"><Bell/>Notifications</a></li>
					<li><a href="/favourites"><Heart/>Favourites</a></li>
					<li><a href="/Settings"><Settings2Icon/>Settings</a></li>
				</div>
				<div className="links">
					<a href="#">YT</a>
					<a href="#">FB</a>
					<a href="#">TW</a>
				</div>
				</aside>
		</>
	);
};


export default Sidebar;
