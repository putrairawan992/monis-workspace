import { render } from '@testing-library/react';
import { DeskThumb, ChairThumb, AccessoryThumb } from '../Thumbs';
import '@testing-library/jest-dom';

describe('Thumbnails', () => {
  test('DeskThumb renders correctly for desk-oak', () => {
    const { container } = render(<DeskThumb deskId="desk-oak" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  test('DeskThumb renders correctly for desk-white', () => {
    const { container } = render(<DeskThumb deskId="desk-white" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  test('ChairThumb renders correctly for chair-ergonomic', () => {
    const { container } = render(<ChairThumb chairId="chair-ergonomic" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  test('ChairThumb renders correctly for chair-minimal', () => {
    const { container } = render(<ChairThumb chairId="chair-minimal" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  test('AccessoryThumb renders correctly for monitor', () => {
    const { container } = render(<AccessoryThumb type="monitor" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  test('AccessoryThumb renders correctly for lamp', () => {
    const { container } = render(<AccessoryThumb type="lamp" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  test('AccessoryThumb renders correctly for plant', () => {
    const { container } = render(<AccessoryThumb type="plant" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  test('AccessoryThumb renders correctly for laptop', () => {
    const { container } = render(<AccessoryThumb type="laptop" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  test('AccessoryThumb renders correctly for coffee', () => {
    const { container } = render(<AccessoryThumb type="coffee" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });
});
