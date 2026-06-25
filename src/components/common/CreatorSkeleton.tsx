import { cn } from '@/lib/utils';
import { CREATOR_CARD_MEDIA_RADIUS_CLASS } from '@/utils/creatorCardTokens';

interface CreatorSkeletonProps {
	className?: string;
	disableShimmer?: boolean;
}

/**
 * Number of placeholder shimmer blocks rendered inside `CreatorCardSkeleton`.
 * Exported so the test suite can assert the count without hard-coding the
 * magic number across multiple cases. Bump this and update the live skeleton
 * in lockstep when adding/removing a placeholder block.
 */
export const CREATOR_CARD_SKELETON_BLOCK_COUNT = 16;

const skeletonBlockClass =
	'rounded-md bg-white/12 skeleton-shimmer motion-reduce:bg-white/18 motion-reduce:ring-1 motion-reduce:ring-white/15';
const skeletonStaticBlockClass =
	'rounded-md bg-white/16 ring-1 ring-white/15';

/**
 * Custom placeholder divider used inside skeletons — visually identical to
 * `CreatorListRowDivider` (`h-px w-full bg-gradient-to-r from-transparent
 * via-white/\[0.08\] to-transparent`) but kept local so the skeleton never
 * has to import a live UI component to render. Marked `aria-hidden` because
 * screen readers should treat it as decoration rather than loadable
 * content.
 */
const skeletonDividerClass =
	'h-px w-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent';

const CreatorSkeleton: React.FC<CreatorSkeletonProps> = ({
	className,
	disableShimmer = false,
}) => {
	const blockClass = disableShimmer ? skeletonStaticBlockClass : skeletonBlockClass;

	return (
		<div
			className={cn(
				'rounded-2xl border border-white/10 bg-white/5 p-4',
				className
			)}
		>
			<div
				className={cn(
					'mb-4 aspect-square w-full',
					CREATOR_CARD_MEDIA_RADIUS_CLASS,
					blockClass
				)}
			/>

			<div className="mb-4 space-y-2">
				<div className={cn('h-6 w-3/4', blockClass)} />
				<div className={cn('h-4 w-1/2', blockClass)} />
			</div>

			<div className="flex items-center justify-between">
				<div className="space-y-1">
					<div className={cn('h-3 w-12', blockClass)} />
					<div className={cn('h-6 w-16', blockClass)} />
				</div>
				<div className={cn('h-9 w-24 rounded-xl', blockClass)} />
			</div>
		</div>
	);
};

/**
 * Loading skeleton for a single creator list card (#421). The block
 * dimensions mirror `CreatorCard`'s structure so swapping in real
 * data does not cause layout shift:
 *
 * - Avatar area: `aspect-square overflow-hidden rounded-2xl`
 * - Title row reserves space for the optional badges that follow it
 *   on the live card (`VerifiedBadge`, `Change24hBadge`).
 * - Handle and a 2-line bio placeholder match `CreatorBio`'s clamp.
 * - Sparkline block matches the `h-10 w-full rounded-lg` chart.
 * - Three stat-chip placeholders match the `Price` / `Category` /
 *   `Level` `MiniStatChip` row.
 * - Three meta-row placeholders match the `Join Date` / `Handle` /
 *   `Key Price` rows.
 * - Action row reserves space for the network fee hint and the
 *   `Buy Key` button.
 *
 * Animation uses the existing dark-theme `skeleton-shimmer` token,
 * with a static ring fallback under `prefers-reduced-motion`. The
 * `disableShimmer` prop opts out of the animation for callers that
 * already disable shimmer at a higher level.
 *
 * `role="status"` + an `aria-label` + an `sr-only` "Loading…" hint
 * announce the loading state to screen-reader users so the grid is
 * not mistaken for an empty card.
 */
export const CreatorCardSkeleton: React.FC<CreatorSkeletonProps> = ({
	className,
	disableShimmer = false,
}) => {
	const blockClass = disableShimmer ? skeletonStaticBlockClass : skeletonBlockClass;

	return (
		<div
			role="status"
			aria-label="Loading creator card"
			className={cn(
				'marketplace-card-surface relative overflow-hidden rounded-2xl border p-4',
				className
			)}
		>
			<span className="sr-only">Loading creator card</span>

			{/* Avatar — mirrors the live card's aspect-square media area.
			 * The explicit radius token comes AFTER `blockClass` so
			 * `tailwind-merge` keeps `rounded-2xl` instead of being
			 * overwritten by the shared skeleton's `rounded-md`. */}
			<div
				className={cn(
					blockClass,
					'relative mb-4 aspect-square overflow-hidden',
					CREATOR_CARD_MEDIA_RADIUS_CLASS
				)}
			/>

			<div className="mb-4 space-y-2">
				{/*
				 * Title row: name + two badge placeholders so the live
				 * badge pills slot in without shifting the layout.
				 */}
				<div className="flex flex-wrap items-center gap-2">
					<div className={cn('h-6 w-2/3', blockClass)} />
					<div className={cn('h-5 w-5 rounded-full', blockClass)} />
					<div className={cn('h-5 w-12 rounded-full', blockClass)} />
				</div>
				{/* Handle line — matches the font-jakarta text-sm. */}
				<div className={cn('h-4 w-1/3', blockClass)} />
				{/*
				 * Bio — two lines that mirror the `CreatorBio` 2-line
				 * clamp so the height matches once data lands.
				 */}
				<div className="space-y-1.5 pt-1">
					<div className={cn('h-3 w-full', blockClass)} />
					<div className={cn('h-3 w-4/5', blockClass)} />
				</div>
			</div>

			{/* Sparkline placeholder — matches the live h-10 rounded-lg chart.
			 * `rounded-lg` goes AFTER `blockClass` so tailwind-merge resolves
			 * the radius conflict correctly. */}
			<div className={cn(blockClass, 'mt-3 h-10 w-full rounded-lg')} />

			{/* Stat chips row — Price / Category / Level. */}
			<div className="mt-3 flex flex-wrap gap-2">
				<div className={cn('h-7 w-20 rounded-full', blockClass)} />
				<div className={cn('h-7 w-24 rounded-full', blockClass)} />
				<div className={cn('h-7 w-16 rounded-full', blockClass)} />
			</div>

			<div
				className={cn(skeletonDividerClass, 'my-4')}
				aria-hidden="true"
			/>

			{/* Meta rows — Join Date / Handle / Key Price. */}
			<div className="mt-3 space-y-2">
				<div className={cn('h-4 w-3/4', blockClass)} />
				<div className={cn('h-4 w-2/3', blockClass)} />
				<div className={cn('h-5 w-1/2', blockClass)} />
			</div>

			<div
				className={cn(skeletonDividerClass, 'my-4')}
				aria-hidden="true"
			/>

			{/* Action row — NetworkFeeHint + Buy Key button.
			 * The button radius goes AFTER `blockClass` so tailwind-merge
			 * resolves to `rounded-xl` matching the live AsyncButton. */}
			<div className="mt-2 flex items-center justify-between gap-3">
				<div className={cn(blockClass, 'h-4 w-24')} />
				<div className={cn(blockClass, 'h-9 w-28 rounded-xl')} />
			</div>
		</div>
	);
};

export const CreatorGridSkeleton: React.FC<{
	count?: number;
	disableShimmer?: boolean;
}> = ({
	count = 6,
	disableShimmer = false,
}) => {
	return (
		<div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{Array.from({ length: count }).map((_, i) => (
				<CreatorSkeleton key={i} disableShimmer={disableShimmer} />
			))}
		</div>
	);
};

/**
 * Grid of creator card skeletons (#421). Renders `count` `CreatorCardSkeleton`
 * cards in the same 3-column responsive grid as the live creator list so
 * swapping real data in does not introduce layout shift. Defaults to 6 to
 * match the page size (PAGE_SIZE = 6) used by `LandingPage`.
 *
 * `aria-busy` + `aria-live="polite"` announce the loading state to assistive
 * tech so the placeholder grid is not confused for an empty results state.
 */
export const CreatorCardGridSkeleton: React.FC<{
	count?: number;
	disableShimmer?: boolean;
	className?: string;
}> = ({ count = 6, disableShimmer = false, className }) => {
	return (
		<div
			aria-busy="true"
			aria-live="polite"
			className={cn(
				'grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3',
				className
			)}
		>
			{Array.from({ length: count }).map((_, i) => (
				<CreatorCardSkeleton key={i} disableShimmer={disableShimmer} />
			))}
		</div>
	);
};

/**
 * Loading skeleton for the creator profile header (#273) — avatar, name, and
 * handle. Block dimensions match `CreatorProfileHeader`'s populated layout
 * (size-24 / md:size-32 rounded-2xl avatar, h-9 md:h-12 name, h-6 handle) so
 * there is no visible layout shift when real data lands.
 *
 * Respects `prefers-reduced-motion`: the shared `skeletonBlockClass` falls
 * back to a static ring + a slightly brighter fill (`motion-reduce:`) so the
 * shimmer animation is suppressed for users who opt out. `disableShimmer` is
 * available for callers that already disable shimmer at a higher level.
 *
 * Includes `role="status"` and an `sr-only` label so screen-reader users
 * know the header is loading rather than missing.
 */
export const CreatorProfileHeaderSkeleton: React.FC<{
	className?: string;
	disableShimmer?: boolean;
}> = ({
	className,
	disableShimmer = false,
}) => {
	const blockClass = disableShimmer ? skeletonStaticBlockClass : skeletonBlockClass;
	return (
		<div
			role="status"
			aria-label="Loading creator profile"
			className={cn(
				'flex flex-col gap-6 md:flex-row md:items-end md:justify-between',
				className
			)}
		>
			<span className="sr-only">Loading creator profile</span>
			<div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
				{/*
					Match the live header's avatar: size-24 on mobile,
					size-32 on md and up, with 4px border + rounded-2xl.
				*/}
				<div
					className={cn(
						'size-24 shrink-0 rounded-2xl border-4 border-white/10 md:size-32',
						blockClass
					)}
				/>
				<div className="min-w-0 flex-1 space-y-2">
					{/* Name placeholder — 3xl on mobile, 4xl on md+ */}
					<div className={cn('h-9 w-3/4 max-w-md md:h-12', blockClass)} />
					{/* Handle placeholder — lg text */}
					<div className={cn('h-6 w-1/2 max-w-xs', blockClass)} />
				</div>
			</div>

			{/* Share button placeholder at the right end on md+ */}
			<div className={cn('hidden h-11 w-44 rounded-xl md:block', blockClass)} />
		</div>
	);
};

/**
 * Loading skeleton for a single creator holding card (#304). Matches the
 * structure in `LandingPage` (rounded-2xl, border, p-4) with placeholders for
 * the creator title and holdings/price metadata.
 */
export const CreatorHoldingsSkeleton: React.FC<{
	className?: string;
	disableShimmer?: boolean;
}> = ({ className, disableShimmer = false }) => {
	const blockClass = disableShimmer
		? skeletonStaticBlockClass
		: skeletonBlockClass;

	return (
		<div
			className={cn(
				'rounded-2xl border border-white/10 bg-white/[0.03] p-4',
				className
			)}
		>
			<div className={cn('h-5 w-2/3', blockClass)} />
			<div className={cn('mt-1 h-4 w-1/2', blockClass)} />
		</div>
	);
};

/**
 * A grid of creator holdings skeletons to be shown while the portfolio is
 * loading. Matches the 3-column responsive grid used for the live list.
 */
export const CreatorHoldingsListSkeleton: React.FC<{
	count?: number;
	disableShimmer?: boolean;
	className?: string;
}> = ({ count = 3, disableShimmer = false, className }) => {
	return (
		<div className={cn('grid gap-3 sm:grid-cols-2 lg:grid-cols-3', className)}>
			{Array.from({ length: count }).map((_, i) => (
				<CreatorHoldingsSkeleton key={i} disableShimmer={disableShimmer} />
			))}
		</div>
	);
};

export default CreatorSkeleton;
