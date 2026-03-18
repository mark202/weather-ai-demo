import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('renders search input, search button and locate button', () => {
    render(<SearchBar onSearch={vi.fn()} onLocate={vi.fn()} isLoading={false} />);
    expect(screen.getByTestId('search-input')).toBeInTheDocument();
    expect(screen.getByTestId('search-button')).toBeInTheDocument();
    expect(screen.getByTestId('locate-button')).toBeInTheDocument();
  });

  it('calls onSearch with trimmed input on form submit', () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} onLocate={vi.fn()} isLoading={false} />);

    const input = screen.getByTestId('search-input');
    fireEvent.change(input, { target: { value: '  London  ' } });
    fireEvent.submit(screen.getByTestId('search-form'));

    expect(onSearch).toHaveBeenCalledWith('London');
  });

  it('does not call onSearch when input is empty', () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} onLocate={vi.fn()} isLoading={false} />);

    fireEvent.submit(screen.getByTestId('search-form'));

    expect(onSearch).not.toHaveBeenCalled();
  });

  it('calls onLocate when locate button is clicked', () => {
    const onLocate = vi.fn();
    render(<SearchBar onSearch={vi.fn()} onLocate={onLocate} isLoading={false} />);

    fireEvent.click(screen.getByTestId('locate-button'));

    expect(onLocate).toHaveBeenCalled();
  });

  it('disables all buttons and input when isLoading is true', () => {
    render(<SearchBar onSearch={vi.fn()} onLocate={vi.fn()} isLoading={true} />);

    expect(screen.getByTestId('search-input')).toBeDisabled();
    expect(screen.getByTestId('search-button')).toBeDisabled();
    expect(screen.getByTestId('locate-button')).toBeDisabled();
  });

  it('disables submit button when input is empty', () => {
    render(<SearchBar onSearch={vi.fn()} onLocate={vi.fn()} isLoading={false} />);
    expect(screen.getByTestId('search-button')).toBeDisabled();
  });
});
