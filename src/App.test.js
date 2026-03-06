import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders Spelling Bee Kids title', () => {
  render(<App />);
  expect(screen.getByText(/spelling bee kids/i)).toBeInTheDocument();
});

test('renders grade list selector', () => {
  render(<App />);
  expect(screen.getByLabelText(/lista/i)).toBeInTheDocument();
});

test('renders spelling input field', () => {
  render(<App />);
  expect(screen.getByPlaceholderText(/escribe la palabra/i)).toBeInTheDocument();
});

test('check button is disabled when input is empty', () => {
  render(<App />);
  expect(screen.getByTitle(/verificar/i)).toBeDisabled();
});

test('check button is enabled when input has text', () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/escribe la palabra/i);
  fireEvent.change(input, { target: { value: 'Cat' } });
  expect(screen.getByTitle(/verificar/i)).not.toBeDisabled();
});
