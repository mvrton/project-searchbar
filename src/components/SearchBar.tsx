import { useState } from 'react';

//Define the "props" needed on this comp
//The comp cannot search by itself
//Only send the advice to another component
type SearchBarProps = {
  onSearch: (username: string) => void; //Function that recibes the username to search
};

//Component SearchBar
export function SearchBar({ onSearch }: SearchBarProps) {
  //State: Value that user types in the input
    const [inputValue, setInputValue] = useState('');

  //Function to handle the input change
    const handleSearch = () => {
    if (inputValue.trim() !== '') {
      onSearch(inputValue.trim()); // Notify parent (App) about the search
    }
    };

    //Function to handle key press events
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    return (
    <div className="search-container">
        {/* Input by React*/}
        <input
        type="text"
        placeholder="Find a user"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyPress} //We detect the Enter key
        className="search-input"
    />

      {/* SearchButton */}
        <button onClick={handleSearch} className="search-button">
        Search
        </button>
    </div>
    );
}
