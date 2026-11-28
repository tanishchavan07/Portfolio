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
