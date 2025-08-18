import {useEffect, useState } from 'react';

//Define the structure of a repository
type Repo = {
    id: number;
    name: string;
    html_url: string;
    language: string | null;
};

//Props for RepoList component
type RepoListProps = {
    username: string;
};

//RepoList component
export function RepoList({username }: RepoListProps){
    const [repos, setRepos] = useState<Repo[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    //State for filters
    const [nameFilter, setNameFilter] = useState('');
    const [languageFilter, setLanguageFilter] = useState('')

    // Fetch repositories when username changes
    useEffect(() => {
        if (!username) return; // If no username, do not fetch

        // Reset state
    setLoading(true);
    setError('');

    // Fetch repositories
    fetch(`https://api.github.com/users/${username}/repos`)
    .then((res) => {
        if(!res.ok) throw new Error ('User not found');
        return res.json();
    })
    .then((data) => setRepos(data))
    .catch((err) => setError(err.message))
    .finally(() => setLoading(false));
}, [username]);

    // Generate list of languages
    const languages = Array.from(
            new Set(repos.map((repo) => repo.language).filter(Boolean))
    ) as string[];

    //Filter repos by name and language
    const filteredRepos = repos.filter(
        (repo) =>
            repo.name.toLowerCase().includes(nameFilter.toLowerCase()) &&
            (languageFilter === '' || repo.language === languageFilter)
    )

    // Handle loading, error, and empty states
        if (loading) return <div className="status-message loading">Loading...</div>;
        if (error) return <div className="status-message error">Error: {error}</div>;
        if (repos.length === 0) return <div className="status-message empty">No repositories found.</div>;

    // Render the list of repositories
    return (
    <div>
        {/* Input*/}
        <div className="filters">
            <input
                type="text"
                placeholder="Filter by name"
                value={nameFilter}
                onChange={(e) => setNameFilter(e.target.value)}
                className ="filter-input"
            />

            {/* Language Filter */}
            <select
                value={languageFilter}
                onChange={(e) => setLanguageFilter(e.target.value)}
                className ="filter-select"
            >
                <option value="">All Languages</option>
                {languages.map((lang) => (
                    <option key={lang} value={lang}>
                        {lang}
                    </option>
                ))}
            </select>
        </div>

        {/*Filtered Repositories*/}
        <ul className="repo-list">
        {filteredRepos.map((repo) => (
            <li key={repo.id} className="repo-item">
            <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                >
                    {repo.name} {repo.language && `- ${repo.language}`}
            </a>
            </li>
        ))}
        </ul>
    </div>
    );
}