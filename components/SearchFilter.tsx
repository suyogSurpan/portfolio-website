'use client';
import { useState } from "react";

export const SearchFilter = () => {
    const [userInput, setUserInput] = useState('');

    const searchItems = [
        'Modern', 'Projects', 'Performant', 'Smooth', 'Coding',
        'Patterns', 'Open', 'TypeScript', 'Engineer', 'React',
        'Rest', 'Investment', 'Layouts', 'Resolved', 'Stability'
    ]

    const filteredItems = searchItems.filter(item =>
        item.toLowerCase().includes(userInput.toLowerCase())
    );
    
    return (
        <div id='search-filter' className="max-w-md mx-auto mt-10 p-4 bg-white rounded-xl shadow-md">
            <input
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                type="text"
                placeholder="search here..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg
                   focus:outline-none focus:ring-2 focus:ring-blue-500
                   focus:border-blue-500 text-gray-700"
            />

            {userInput.trim() !== "" && (
                <div className="mt-4 flex flex-wrap gap-2">
                    {filteredItems.length > 0 ? (
                        filteredItems.map((item, index) => (
                            <span
                                key={item}
                                className="px-3 py-1 text-sm bg-blue-100 text-blue-700
                                rounded-full cursor-pointer hover:bg-blue-200
                                transition"
                            >
                                {item}
                            </span>
                        ))
                    ) : (
                    <p className="text-sm text-gray-400">No results found</p> 
                    )}
                </div>
            )}
        </div>
    )
}