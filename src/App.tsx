import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { RepoList } from './components/RepoList';
import './index.css'

function App() {
  // State to hold the GitHub username
  const [username, setUsername] = useState('');

  //function to handle search
  const handleSearch = (user: string) => {
    setUsername(user);
    console.log(`Searching for GitHub user: ${user}`);
  };

  return (
    <div className="outer-container">
      <div className="container">
      <h1>Repo Finder</h1>

      {/* Search bar */}
      <SearchBar onSearch={handleSearch} />

      {/* User profile if exists */}
      {username && <RepoList username={username} />}
      </div>
    </div>
  );
}

export default App;
