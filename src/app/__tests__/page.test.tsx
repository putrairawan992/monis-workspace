import { render, screen, fireEvent } from '@testing-library/react';
import Home from '../page';
import '@testing-library/jest-dom';

// Mock complex components
jest.mock('@/components/workspace/WorkspaceStage', () => ({
  WorkspaceStage: () => <div data-testid="workspace-stage">Workspace Stage</div>,
}));

// Mock scrollIntoView since it's not available in jsdom
window.HTMLElement.prototype.scrollIntoView = jest.fn();

describe('Home Page', () => {
  test('renders workspace builder with initial content', () => {
    render(<Home />);
    
    // Check header
    expect(screen.getByText('Design your dream setup in Bali')).toBeInTheDocument();
    
    // Check tabs
    expect(screen.getByText('Desks')).toBeInTheDocument();
    expect(screen.getByText('Chairs')).toBeInTheDocument();
    expect(screen.getByText('Accessories')).toBeInTheDocument();
    
    // Check initial desk list (Desks tab is default)
    expect(screen.getByText('Oak Desk')).toBeInTheDocument();
    expect(screen.getByText('White Standing Desk')).toBeInTheDocument();
  });

  test('can switch between tabs', () => {
    render(<Home />);
    
    // Switch to Chairs tab
    const chairTab = screen.getByText('Chairs');
    fireEvent.click(chairTab);
    
    expect(screen.getByText('Ergo Chair')).toBeInTheDocument();
    expect(screen.getByText('Minimal Chair')).toBeInTheDocument();
    
    // Switch to Accessories tab
    const accessoriesTab = screen.getByText('Accessories');
    fireEvent.click(accessoriesTab);
    
    expect(screen.getByText('Monitor')).toBeInTheDocument();
    expect(screen.getByText('Desk Lamp')).toBeInTheDocument();
  });

  test('opens checkout modal when Rent button is clicked', () => {
    render(<Home />);
    
    // Find Rent button (there might be multiple, take the first one)
    const rentButton = screen.getByText('Rent this setup');
    fireEvent.click(rentButton);
    
    // Check modal appears
    expect(screen.getByText('Ready to rent?')).toBeInTheDocument();
  });

  test('displays monthly total', () => {
    render(<Home />);
    // Check if total price is displayed (regex to match $XX/mo)
    const totalElements = screen.getAllByText(/\$\d+\/mo/);
    expect(totalElements.length).toBeGreaterThan(0);
  });
});
