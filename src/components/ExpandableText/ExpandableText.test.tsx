import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import { renderWithTheme } from '../../test/render.js';
import { ExpandableText } from './ExpandableText.js';

/** jsdom doesn't lay out text, so the heights are set by hand. */
function setHeights(scrollHeight: number, clientHeight: number) {
  vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockReturnValue(scrollHeight);
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(clientHeight);
}

beforeEach(() => vi.restoreAllMocks());
afterEach(() => vi.restoreAllMocks());

it('offers to show all of a long text, and to show less again', () => {
  setHeights(120, 40);
  renderWithTheme(<ExpandableText>A long reason the push failed</ExpandableText>);
  const more = screen.getByRole('button', { name: 'Show more' });
  expect(more).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(more);
  const less = screen.getByRole('button', { name: 'Show less' });
  expect(less).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(less);
  expect(screen.getByRole('button', { name: 'Show more' })).toBeInTheDocument();
});

it('shows no toggle when the text fits', () => {
  setHeights(40, 40);
  renderWithTheme(<ExpandableText>Short</ExpandableText>);
  expect(screen.getByText('Short')).toBeInTheDocument();
  expect(screen.queryByRole('button')).toBeNull();
});
