import {
	LADDERS,
	PLATFORMS,
	PORTALS,
	WORLD_HEIGHT,
	WORLD_WIDTH,
	type LadderBox,
	type PlatformBox,
	type PortalBox
} from '#lib/data/startWorldMap.ts';

export type CharacterAnimState = 'idle' | 'walk' | 'climb' | 'jump';
export type CharacterFacing = 'left' | 'right';

export const PLAYER_WIDTH = 48;
export const PLAYER_HEIGHT = 64;
export const PLAYER_HALF_HITBOX_W = 16;

const MOVE_SPEED = 260;
const CLIMB_SPEED = 190;
const GRAVITY = 1350;
const JUMP_VELOCITY = 440;
const SLOPE_SNAP_TOLERANCE = 12;
const LADDER_GRAB_MARGIN = 10;

/** Floors above this Y (Floors 2 & 3 sakura ledges) wrap horizontally 0 <-> WORLD_WIDTH */
const WRAP_FLOOR_MAX_Y = 570;
/** Lower floors (Ground & 1st Floor) stop against the outer cavern walls */
const LOWER_FLOOR_MIN_X = 65;
const LOWER_FLOOR_MAX_X = 1535;

export interface PlayerState {
	x: number;
	y: number;
	vx: number;
	vy: number;
	facing: CharacterFacing;
	animState: CharacterAnimState;
	walkPhase: number;
	grounded: boolean;
	onLadder: boolean;
	activeLadderId: string | null;
}

export interface PhysicsInput {
	left: boolean;
	right: boolean;
	up: boolean;
	down: boolean;
	jumpPressed: boolean;
}

export function createInitialPlayerState(x: number, y: number): PlayerState {
	return {
		x,
		y,
		vx: 0,
		vy: 0,
		facing: 'right',
		animState: 'idle',
		walkPhase: 0,
		grounded: true,
		onLadder: false,
		activeLadderId: null
	};
}

/**
 * Computes the interpolated top surface Y of a platform (flat or sloped) at horizontal coordinate `px`.
 */
export function getPlatformSurfaceY(plat: PlatformBox, px: number): number {
	const t = Math.max(0, Math.min(1, (px - plat.x) / plat.width));
	const yEnd = plat.yEnd ?? plat.y;
	return plat.y + (yEnd - plat.y) * t;
}

function isHorizontallyOnPlatform(plat: PlatformBox, px: number): boolean {
	return px >= plat.x - 2 && px <= plat.x + plat.width + 2;
}

function findSnapSurfaceY(prevY: number, px: number): number | null {
	let bestY: number | null = null;

	for (const plat of PLATFORMS) {
		if (!isHorizontallyOnPlatform(plat, px)) continue;
		const surfaceY = getPlatformSurfaceY(plat, px);
		if (surfaceY >= prevY - 10 && surfaceY <= prevY + SLOPE_SNAP_TOLERANCE) {
			if (bestY === null || surfaceY < bestY) {
				bestY = surfaceY;
			}
		}
	}

	return bestY;
}

function findLandingSurfaceY(prevY: number, nextY: number, px: number): number | null {
	let bestY: number | null = null;

	for (const plat of PLATFORMS) {
		if (!isHorizontallyOnPlatform(plat, px)) continue;
		const surfaceY = getPlatformSurfaceY(plat, px);
		if (prevY <= surfaceY + 4 && nextY >= surfaceY) {
			if (bestY === null || surfaceY < bestY) {
				bestY = surfaceY;
			}
		}
	}

	return bestY;
}

function findSolidCeilingOrFloor(nextY: number, px: number): number | null {
	for (const plat of PLATFORMS) {
		if (plat.type !== 'solid') continue;
		if (!isHorizontallyOnPlatform(plat, px)) continue;
		const surfaceY = getPlatformSurfaceY(plat, px);
		if (nextY >= surfaceY) {
			return surfaceY;
		}
	}
	return null;
}

function findGrabbableLadder(px: number, py: number, direction: 'up' | 'down'): LadderBox | null {
	for (const ladder of LADDERS) {
		const withinX =
			px >= ladder.x - LADDER_GRAB_MARGIN && px <= ladder.x + ladder.width + LADDER_GRAB_MARGIN;
		if (!withinX) continue;

		const ladderBottom = ladder.y + ladder.height;

		if (direction === 'up') {
			const upperFloorY = findUpperPlatformOnLadder(ladder);
			const topBoundary = upperFloorY ?? ladder.y;
			// Only grab upward if the player's feet are genuinely below the upper floor exit
			if (py > topBoundary + 6 && py <= ladderBottom + 6) {
				return ladder;
			}
		} else {
			if (py >= ladder.y - 6 && py < ladderBottom - 16) {
				return ladder;
			}
		}
	}

	return null;
}

function findUpperPlatformOnLadder(ladder: LadderBox): number | null {
	const centerX = ladder.x + ladder.width / 2;
	let bestY: number | null = null;

	for (const plat of PLATFORMS) {
		if (plat.type !== 'oneway') continue;
		if (!isHorizontallyOnPlatform(plat, centerX)) continue;
		const surfaceY = getPlatformSurfaceY(plat, centerX);
		if (surfaceY >= ladder.y - 2 && surfaceY <= ladder.y + 28) {
			if (bestY === null || surfaceY < bestY) {
				bestY = surfaceY;
			}
		}
	}

	return bestY;
}

function resolveHorizontalX(nextX: number, py: number): number {
	// Floors 2 & 3 (sakura ledges): wrap smoothly left <-> right across 0 .. WORLD_WIDTH
	if (py <= WRAP_FLOOR_MAX_Y) {
		if (nextX < 0) return nextX + WORLD_WIDTH;
		if (nextX > WORLD_WIDTH) return nextX - WORLD_WIDTH;
		return nextX;
	}

	// Ground & 1st Floor: block at the outer cavern walls
	return Math.max(LOWER_FLOOR_MIN_X, Math.min(LOWER_FLOOR_MAX_X, nextX));
}

/**
 * Advances the player physics state by `dt` seconds against platforms, slopes, and ladders.
 */
export function stepPlayerPhysics(
	state: PlayerState,
	input: PhysicsInput,
	dt: number
): PlayerState {
	const safeDt = Math.min(Math.max(dt, 0), 0.05);
	const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);

	let x = state.x;
	let y = state.y;
	let vx = moveDir * MOVE_SPEED;
	let vy = state.vy;
	const facing: CharacterFacing = moveDir < 0 ? 'left' : moveDir > 0 ? 'right' : state.facing;
	let grounded = state.grounded;
	let onLadder = state.onLadder;
	let activeLadderId = state.activeLadderId;
	let walkPhase = state.walkPhase;
	let animState: CharacterAnimState;

	// 1. Check ladder grab when pressing Up or Down
	if (!onLadder) {
		if (input.up) {
			const ladder = findGrabbableLadder(x, y, 'up');
			if (ladder) {
				onLadder = true;
				activeLadderId = ladder.id;
				grounded = false;
				vy = 0;
				vx = 0;
				x = ladder.x + ladder.width / 2;
			}
		} else if (input.down) {
			const ladder = findGrabbableLadder(x, y, 'down');
			if (ladder) {
				onLadder = true;
				activeLadderId = ladder.id;
				grounded = false;
				vy = 0;
				vx = 0;
				x = ladder.x + ladder.width / 2;
			}
		}
	}

	// 2. Ladder climbing state
	if (onLadder) {
		const ladder = LADDERS.find((l) => l.id === activeLadderId) ?? null;

		if (!ladder) {
			onLadder = false;
			activeLadderId = null;
		} else if (input.jumpPressed) {
			onLadder = false;
			activeLadderId = null;
			grounded = false;
			vy = -JUMP_VELOCITY;
		} else if (moveDir !== 0 && !input.up && !input.down) {
			// Step off ladder horizontally onto nearby ground or into air
			onLadder = false;
			activeLadderId = null;
			x = resolveHorizontalX(x + vx * safeDt, y);
			const snapY = findSnapSurfaceY(y, x);
			if (snapY !== null) {
				y = snapY;
				grounded = true;
				vy = 0;
			} else {
				grounded = false;
			}
		} else {
			x = ladder.x + ladder.width / 2;
			const climbDir = (input.down ? 1 : 0) - (input.up ? 1 : 0);
			const prevY = y;
			const nextY = prevY + climbDir * CLIMB_SPEED * safeDt;
			const ladderBottom = ladder.y + ladder.height;

			if (climbDir !== 0) {
				walkPhase += safeDt * 11;
			}

			if (climbDir < 0) {
				const upperFloorY = findUpperPlatformOnLadder(ladder);
				if (upperFloorY !== null && prevY > upperFloorY && nextY <= upperFloorY) {
					y = upperFloorY;
					onLadder = false;
					activeLadderId = null;
					grounded = true;
					vy = 0;
				} else if (nextY <= ladder.y) {
					y = upperFloorY ?? ladder.y;
					onLadder = false;
					activeLadderId = null;
					grounded = upperFloorY !== null;
					vy = 0;
				} else {
					y = nextY;
				}
			} else if (climbDir > 0 && nextY >= ladderBottom) {
				y = ladderBottom;
				onLadder = false;
				activeLadderId = null;
				const bottomSnap = findSnapSurfaceY(ladderBottom, x);
				if (bottomSnap !== null) {
					y = bottomSnap;
					grounded = true;
				} else {
					grounded = false;
				}
				vy = 0;
			} else {
				y = nextY;
			}

			animState = onLadder ? 'climb' : grounded ? (moveDir !== 0 ? 'walk' : 'idle') : 'jump';

			return {
				x,
				y,
				vx,
				vy,
				facing,
				animState,
				walkPhase,
				grounded,
				onLadder,
				activeLadderId
			};
		}
	}

	// 3. Normal walking, jumping, gravity, and slope snapping
	const prevX = x;
	const prevY = y;
	x = resolveHorizontalX(prevX + vx * safeDt, prevY);

	if (grounded && input.jumpPressed) {
		vy = -JUMP_VELOCITY;
		grounded = false;
	}

	if (grounded) {
		const snapY = findSnapSurfaceY(prevY, x);
		if (snapY !== null) {
			y = snapY;
			vy = 0;
			grounded = true;
		} else {
			grounded = false;
		}
	}

	if (!grounded) {
		vy += GRAVITY * safeDt;
		const nextY = prevY + vy * safeDt;

		if (vy >= 0) {
			const landingY = findLandingSurfaceY(prevY, nextY, x);
			if (landingY !== null) {
				y = landingY;
				vy = 0;
				grounded = true;
			} else {
				const solidY = findSolidCeilingOrFloor(nextY, x);
				if (solidY !== null) {
					y = solidY;
					vy = 0;
					grounded = true;
				} else {
					y = Math.min(WORLD_HEIGHT, nextY);
					if (y >= WORLD_HEIGHT) {
						vy = 0;
						grounded = true;
					}
				}
			}
		} else {
			y = Math.max(PLAYER_HEIGHT, nextY);
		}
	}

	if (!grounded) {
		animState = 'jump';
	} else if (moveDir !== 0) {
		animState = 'walk';
		walkPhase += safeDt * 13;
	} else {
		animState = 'idle';
		walkPhase = 0;
	}

	return {
		x,
		y,
		vx,
		vy,
		facing,
		animState,
		walkPhase,
		grounded,
		onLadder,
		activeLadderId
	};
}

/**
 * Returns the first PortalBox whose bounds overlap the player's hitbox, or null.
 */
export function detectActivePortal(px: number, py: number): PortalBox | null {
	const playerLeft = px - PLAYER_HALF_HITBOX_W;
	const playerRight = px + PLAYER_HALF_HITBOX_W;
	const playerTop = py - PLAYER_HEIGHT;
	const playerBottom = py;

	for (const portal of PORTALS) {
		const overlapsX = playerRight > portal.x && playerLeft < portal.x + portal.width;
		const overlapsY = playerBottom > portal.y && playerTop < portal.y + portal.height;
		if (overlapsX && overlapsY) {
			return portal;
		}
	}

	return null;
}
