import { render, screen } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  window.matchMedia = window.matchMedia || (() => ({ matches: true, addListener: () => {}, removeListener: () => {} }));
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  HTMLCanvasElement.prototype.getContext = () => null;
});

test('renders the portfolio identity and primary navigation', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /tanish chavan/i })).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: /primary navigation/i })).toBeInTheDocument();
});

test('embeds available live projects and links to the blocked project', () => {
  render(<App />);

  expect(screen.getByTitle('Git Score live website preview')).toHaveAttribute('src', 'https://git-score-sandy.vercel.app');
  expect(screen.getByTitle('Clinic Management live website preview')).toHaveAttribute('src', 'https://clinic-one-rosy.vercel.app');
  expect(screen.queryByTitle('EasyTrack live website preview')).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'View EasyTrack live project in a new tab' })).toHaveAttribute(
    'href',
    'https://project-manager-3dwdbbo26-tanishchavan06-3441s-projects.vercel.app/'
  );
});

test('keeps project and GitHub links separate and pointed at their live URLs', () => {
  render(<App />);

  expect(screen.getByRole('link', { name: 'Open Git Score live website in a new tab' })).toHaveAttribute(
    'href',
    'https://git-score-sandy.vercel.app'
  );
  expect(screen.getByRole('link', { name: 'View Git Score source code on GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/tanishchavan07/Git-Score'
  );
  expect(screen.getByRole('link', { name: 'View EasyTrack source code on GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/tanishchavan07/project_manager'
  );
});
