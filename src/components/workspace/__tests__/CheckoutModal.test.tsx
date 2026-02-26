import { render, screen, fireEvent } from '@testing-library/react';
import { CheckoutModal } from '../CheckoutModal';
import { DEFAULT_WORKSPACE_STATE } from '@/lib/workspace-state';
import '@testing-library/jest-dom';

// Mock catalog data to ensure consistent tests
jest.mock('@/lib/workspace-catalog', () => ({
  getDesk: jest.fn((id) => ({
    id,
    name: 'Test Desk',
    pricePerMonth: 50,
    blurb: 'Test Desk Blurb',
  })),
  getChair: jest.fn((id) => ({
    id,
    name: 'Test Chair',
    pricePerMonth: 30,
    blurb: 'Test Chair Blurb',
  })),
  getAccessory: jest.fn((type) => ({
    type,
    name: `Test ${type}`,
    pricePerMonth: 10,
    blurb: 'Accessory Blurb',
  })),
}));

describe('CheckoutModal', () => {
  const defaultProps = {
    open: true,
    state: DEFAULT_WORKSPACE_STATE,
    onClose: jest.fn(),
    onConfirm: jest.fn(),
  };

  test('returns null when open is false', () => {
    const { container } = render(<CheckoutModal {...defaultProps} open={false} />);
    expect(container).toBeEmptyDOMElement();
  });

  test('renders desk and chair details', () => {
    render(<CheckoutModal {...defaultProps} />);
    expect(screen.getByText('Test Desk')).toBeInTheDocument();
    expect(screen.getAllByText('$50/mo').length).toBeGreaterThan(0);
    expect(screen.getByText('Test Chair')).toBeInTheDocument();
    expect(screen.getAllByText('$30/mo').length).toBeGreaterThan(0);
  });

  test('calculates total correctly', () => {
    // DEFAULT_WORKSPACE_STATE has 3 accessories (monitor, lamp, plant)
    // Mock prices: Desk=50, Chair=30, Accessory=10 each -> Total = 50 + 30 + 30 = 110
    render(<CheckoutModal {...defaultProps} />);
    
    // Using getAllByText because price might appear multiple times or in specific context
    // The total is distinct by its formatting in the Total row, but let's just find the text
    const totalElements = screen.getAllByText('$110/mo');
    expect(totalElements.length).toBeGreaterThan(0);
  });

  test('calls onClose when close button is clicked', () => {
    render(<CheckoutModal {...defaultProps} />);
    fireEvent.click(screen.getByText('Close'));
    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  test('calls onConfirm when confirm button is clicked', () => {
    render(<CheckoutModal {...defaultProps} />);
    fireEvent.click(screen.getByText('Confirm rental'));
    expect(defaultProps.onConfirm).toHaveBeenCalled();
  });
});
