import React from 'react';
import { Code2, Cpu, Database, GitBranch, Globe, Terminal } from 'lucide-react';

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({ iconKey, className = 'w-5 h-5' }) => {
  switch (iconKey) {
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M11 9.5A3.2 3.2 0 0 0 6.5 12a3.2 3.2 0 0 0 4.5 2.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M13.5 12H16.5M15 10.5V13.5M17.5 12H19.5M18.5 11V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3C8.8 3 8.5 4.4 8.5 5.8V8H13.5V9H6.5C4.5 9 3 10.4 3 13C3 15.6 4.4 17 6.5 17H8V14.5C8 12.6 9.5 11.2 11.4 11.2H15.2C16.8 11.2 18 10 18 8.4V5.8C18 4.1 16.2 3 12 3Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 21C15.2 21 15.5 19.6 15.5 18.2V16H10.5V15H17.5C19.5 15 21 13.6 21 11C21 8.4 19.6 7 17.5 7H16V9.5C16 11.4 14.5 12.8 12.6 12.8H8.8C7.2 12.8 6 14 6 15.6V18.2C6 19.9 7.8 21 12 21Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="10.25" cy="5.75" r="0.75" fill="currentColor" />
          <circle cx="13.75" cy="18.25" r="0.75" fill="currentColor" />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="6" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6.5 14V10H8.3C9 10 9.4 10.4 9.4 11C9.4 11.7 9 12.1 8.3 12.1H6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M11 14V9.5M11 11.7C11.4 11.2 12.8 11 13.2 11.9V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 14V10H16.8C17.5 10 17.9 10.4 17.9 11C17.9 11.7 17.5 12.1 16.8 12.1H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3H20L18.5 18.5L12 21L5.5 18.5L4 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8 8H16L15.6 11.5H8.8L9.2 15L12 16L14.8 15L15 13.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3H20L18.5 18.5L12 21L5.5 18.5L4 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8 7.5H16L12 11H15.5L14.9 15.2L12 16.2L9.1 15.2L8.9 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M11 10.5V15.5C11 16.5 10.3 17 9.4 17C8.8 17 8.4 16.7 8.1 16.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M17.2 11.3C16.8 10.7 16.1 10.5 15.4 10.5C14.3 10.5 13.7 11.1 13.7 11.9C13.7 12.8 14.4 13.1 15.5 13.5C16.6 13.9 17.4 14.3 17.4 15.4C17.4 16.4 16.5 17 15.3 17C14.3 17 13.6 16.6 13.2 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9 15.5V8.5L17 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 8.5V12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6C9.3 6 7.7 7.3 7 10C8 8.7 9.2 8.2 10.5 8.5C11.3 8.7 11.8 9.2 12.4 9.8C13.4 10.8 14.5 12 17 12C19.7 12 21.3 10.7 22 8C21 9.3 19.8 9.8 18.5 9.5C17.7 9.3 17.2 8.8 16.6 8.2C15.6 7.2 14.5 6 12 6ZM7 12C4.3 12 2.7 13.3 2 16C3 14.7 4.2 14.2 5.5 14.5C6.3 14.7 6.8 15.2 7.4 15.8C8.4 16.8 9.5 18 12 18C14.7 18 16.3 16.7 17 14C16 15.3 14.8 15.8 13.5 15.5C12.7 15.3 12.2 14.8 11.6 14.2C10.6 13.2 9.5 12 7 12Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13 3L5 14H12L11 21L19 10H12L13 3Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'postgresql':
      return <Database className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3C12 3 17 7.5 17 13.5C17 17.2 14.5 19.5 12 21C9.5 19.5 7 17.2 7 13.5C7 7.5 12 3 12 3Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12 8V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'mysql':
      return <Globe className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 19C4 20.5 4 16.5 2 16M15 21V17.5C15 16.5 15.1 16.1 14.5 15.5C17.3 15.2 20 14.1 20 9.5C20 8.3 19.6 7.2 18.8 6.4C19.2 5.4 19.2 4.2 18.7 3.2C18.7 3.2 17.7 2.9 15.4 4.5C13.5 4 11.5 4 9.6 4.5C7.3 2.9 6.3 3.2 6.3 3.2C5.8 4.2 5.8 5.4 6.2 6.4C5.4 7.2 5 8.3 5 9.5C5 14.1 7.7 15.2 10.5 15.5C9.9 16.1 9.9 16.7 10 17.5V21"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'vscode':
      return <Terminal className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'ai':
      return <Cpu className={className} strokeWidth={1.6} aria-hidden="true" />;
    default:
      return <Code2 className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
};
