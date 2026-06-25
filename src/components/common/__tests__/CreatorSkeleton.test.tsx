import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CreatorSkeleton, {
	CREATOR_CARD_SKELETON_BLOCK_COUNT,
	CreatorCardGridSkeleton,
	CreatorCardSkeleton,
	CreatorGridSkeleton,
} from '../CreatorSkeleton';

describe('CreatorSkeleton', () => {
	it('renders shimmer blocks for loading affordance', () => {
		const { container } = render(<CreatorSkeleton />);
		const shimmerBlocks = container.querySelectorAll('.skeleton-shimmer');

		expect(shimmerBlocks).toHaveLength(6);
	});

	it('supports a static non-animated fallback when shimmer is disabled', () => {
		const { container } = render(<CreatorSkeleton disableShimmer />);
		const shimmerBlocks = container.querySelectorAll('.skeleton-shimmer');

		expect(shimmerBlocks).toHaveLength(0);
		expect(container.querySelectorAll('.ring-white\\/15')).toHaveLength(6);
	});

	it('renders the requested number of cards in grid skeleton', () => {
		const { container } = render(<CreatorGridSkeleton count={3} />);
		const shimmerBlocks = container.querySelectorAll('.skeleton-shimmer');

		expect(shimmerBlocks).toHaveLength(18);
	});

	it('propagates disableShimmer to all cards in the grid skeleton', () => {
		const { container } = render(
			<CreatorGridSkeleton count={2} disableShimmer />
		);
		const shimmerBlocks = container.querySelectorAll('.skeleton-shimmer');

		expect(shimmerBlocks).toHaveLength(0);
		expect(container.querySelectorAll('.ring-white\\/15')).toHaveLength(12);
	});
});

describe('CreatorCardSkeleton (#421)', () => {
	it('renders the comprehensive placeholder blocks that mirror CreatorCard', () => {
		const { container } = render(<CreatorCardSkeleton />);
		// 16 shimmer blocks per card: avatar, title + 2 badges,
		// handle, 2 bio lines, sparkline, 3 chips, 3 meta rows,
		// fee hint, buy button.
		const shimmerBlocks = container.querySelectorAll('.skeleton-shimmer');

		expect(shimmerBlocks).toHaveLength(CREATOR_CARD_SKELETON_BLOCK_COUNT);
	});

	it('reuses the marketplace-card-surface token for the outer shell', () => {
		const { container } = render(<CreatorCardSkeleton />);
		const surface = container.querySelector('.marketplace-card-surface');

		expect(surface).not.toBeNull();
		expect(surface?.className).toContain('rounded-2xl');
		expect(surface?.className).toContain('border');
	});

	it('exposes role=status and an sr-only loading label for screen-readers', () => {
		const { container } = render(<CreatorCardSkeleton />);
		const status = container.querySelector('[role="status"]');
		const srOnly = container.querySelector('.sr-only');

		expect(status).not.toBeNull();
		expect(status?.getAttribute('aria-label')).toBe('Loading creator card');
		expect(srOnly?.textContent).toBe('Loading creator card');
	});

	it('supports a static non-animated fallback when shimmer is disabled', () => {
		const { container } = render(<CreatorCardSkeleton disableShimmer />);
		const shimmerBlocks = container.querySelectorAll('.skeleton-shimmer');
		const staticBlocks = container.querySelectorAll('.ring-white\\/15');

		expect(shimmerBlocks).toHaveLength(0);
		expect(staticBlocks).toHaveLength(CREATOR_CARD_SKELETON_BLOCK_COUNT);
	});

	it('renders distinct placeholder sections for the avatar, sparkline and action button', () => {
		const { container } = render(<CreatorCardSkeleton />);
		const shimmerBlocks = container.querySelectorAll('.skeleton-shimmer');

		// First shimmer block represents the avatar area (aspect-square).
		expect(shimmerBlocks[0]?.className).toContain('aspect-square');
		expect(shimmerBlocks[0]?.className).toContain('overflow-hidden');
		expect(shimmerBlocks[0]?.className).toContain('rounded-2xl');

		// One block reserves space for the sparkline — the only `h-10`
		// placeholder under the bio. The exact radius class can shift
		// between rounded-md / rounded-lg because `tailwind-merge` resolves
		// the conflict against the shared skeleton block class, but the
		// `h-10` height token is unique to this row.
		const sparkline = Array.from(shimmerBlocks).find(el =>
			el.className.includes('h-10')
		);
		expect(sparkline).toBeDefined();

		// Action button placeholder uses a `h-9 rounded-xl` shape so the
		// live `Buy Key` button slot in without reflow.
		const buyButton = Array.from(shimmerBlocks).find(
			el =>
				el.className.includes('h-9') && el.className.includes('rounded-xl')
		);
		expect(buyButton).toBeDefined();
	});
});

describe('CreatorCardGridSkeleton (#421)', () => {
	it('renders 6 cards by default to match the LandingPage page size', () => {
		const { container } = render(<CreatorCardGridSkeleton />);
		const cards = container.querySelectorAll('[role="status"]');

		expect(cards).toHaveLength(6);
	});

	it('renders the requested count of cards', () => {
		const { container } = render(<CreatorCardGridSkeleton count={3} />);
		const cards = container.querySelectorAll('[role="status"]');

		expect(cards).toHaveLength(3);
	});

	it('exposes aria-busy=true and aria-live=polite on the grid container', () => {
		const { container } = render(<CreatorCardGridSkeleton />);
		const grid = container.querySelector('[aria-busy="true"]');

		expect(grid).not.toBeNull();
		expect(grid?.getAttribute('aria-live')).toBe('polite');
		// 3-column responsive grid should be present at the lg breakpoint to
		// match the live marketplace grid in `LandingPage`.
		expect(grid?.className).toContain('lg:grid-cols-3');
	});

	it('propagates disableShimmer to every card', () => {
		const { container } = render(
			<CreatorCardGridSkeleton count={2} disableShimmer />
		);

		expect(container.querySelectorAll('.skeleton-shimmer')).toHaveLength(0);
		expect(container.querySelectorAll('.ring-white\\/15')).toHaveLength(
			CREATOR_CARD_SKELETON_BLOCK_COUNT * 2
		);
	});

	it('applies an external className to the grid wrapper', () => {
		const { container } = render(
			<CreatorCardGridSkeleton className="extra-grid" />
		);

		expect(container.querySelector('.extra-grid')).not.toBeNull();
	});
});
