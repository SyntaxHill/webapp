import { useState } from 'react';
import './App.css';
import Arch from './Components/Navbar';
import Sidebar from './Components/Sidebar';
import Main from './Components/Main';

function App() {
	const [count, setCount] = useState(0);

	return (
		<div className='mainContainer'>
			<Sidebar title="NoteBook" usrName="Arijit Das"/>
		<div className="Content">
			<Arch searchSuggestion="Hello There!"/>
		</div>
		</div>
	);
}

export default App;
