import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import type { Commit } from '../types';

const GitHubCommits: React.FC = () => {
  const [commits, setCommits] = useState<Commit[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCommits = async () => {
      try {
        setLoading(true);

        // Tokenul din .env — crește limita de la 60/oră la 5000/oră
        const token = import.meta.env.VITE_GITHUB_TOKEN;
        const headers: HeadersInit = token
          ? { Authorization: `Bearer ${token}` }
          : {};

        const response = await fetch(
          `https://api.github.com/repos/${personalInfo.githubUsername}/${personalInfo.githubRepo}/commits?per_page=10`,
          { headers }
        );

        if (!response.ok) {
          throw new Error('Nu s-au putut încărca commit-urile. Verifică username-ul și repo-ul.');
        }

        const data: Commit[] = await response.json();
        setCommits(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchCommits();
  }, []);

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('ro-RO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <section className="github-section">
      <h2>Activitate GitHub</h2>
      <p className="github-subtitle">
        Repo:{' '}
        <a
          href={`https://github.com/${personalInfo.githubUsername}/${personalInfo.githubRepo}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {personalInfo.githubUsername}/{personalInfo.githubRepo}
        </a>
      </p>

      <div className="commits-container">
        {loading && <p className="loading-text">⏳ Se încarcă commit-urile...</p>}
        {error && <p className="error-text">❌ {error}</p>}

        {!loading && !error && commits.length === 0 && (
          <p className="loading-text">Nu există commit-uri în acest repo.</p>
        )}

        {!loading &&
          !error &&
          commits.map(commit => (
            <a
              key={commit.sha}
              href={commit.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="commit-item"
            >
              <span className="commit-sha">{commit.sha.substring(0, 7)}</span>
              <span className="commit-message">{commit.commit.message}</span>
              <span className="commit-date">
                {formatDate(commit.commit.author.date)}
              </span>
            </a>
          ))}
      </div>
    </section>
  );
};

export default GitHubCommits;