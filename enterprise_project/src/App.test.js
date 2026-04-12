import { render, screen } from '@testing-library/react';
import App from './App';

test('renders project title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Enterprise Computing Project/i);
  expect(titleElement).toBeInTheDocument();
});

test('renders group number', () => {
  render(<App />);
  const groupElement = screen.getByText(/Group 2/i);
  expect(groupElement).toBeInTheDocument();
});

test('renders Ogbuakanne, Nonyelum', () => {
  render(<App />);
  const memberElement = screen.getByText(/Ogbuakanne, Nonyelum/i);
  expect(memberElement).toBeInTheDocument();
});