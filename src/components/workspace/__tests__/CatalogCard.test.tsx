import { render, screen, fireEvent } from '@testing-library/react';
import { CatalogCard } from '../CatalogCard';
import '@testing-library/jest-dom';

describe('CatalogCard', () => {
  const defaultProps = {
    title: 'Test Card',
    blurb: 'Test Blurb',
    pricePerMonth: 10,
    selected: false,
    onSelect: jest.fn(),
    children: <div>Child Content</div>,
  };

  test('renders title, blurb, and formatted price', () => {
    render(<CatalogCard {...defaultProps} />);
    expect(screen.getByText('Test Card')).toBeInTheDocument();
    expect(screen.getByText('Test Blurb')).toBeInTheDocument();
    expect(screen.getByText('$10/mo')).toBeInTheDocument();
  });

  test('renders children content', () => {
    render(<CatalogCard {...defaultProps} />);
    expect(screen.getByText('Child Content')).toBeInTheDocument();
  });

  test('calls onSelect when clicked', () => {
    render(<CatalogCard {...defaultProps} />);
    fireEvent.click(screen.getByRole('button'));
    expect(defaultProps.onSelect).toHaveBeenCalledTimes(1);
  });

  test('applies selected styles when selected is true', () => {
    render(<CatalogCard {...defaultProps} selected={true} />);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('bg-zinc-900');
  });

  test('applies unselected styles when selected is false', () => {
    render(<CatalogCard {...defaultProps} selected={false} />);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('bg-white');
  });
});
