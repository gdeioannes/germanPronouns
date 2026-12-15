import { describe, expect, it } from 'vitest';
import { startupError } from './startup';

const settled = (v: unknown) => Promise.race([Promise.resolve(v).then(() => true), new Promise((r) => setTimeout(() => r(false), 20))]);

describe('an error while the app starts', () => {
	it('leaves a finished page standing', async () => {
		expect(await settled(startupError(false, true, 'x'))).toBe(false);
	});
	it('shows the error page once the app runs, or when there is no page to keep', () => {
		expect(startupError(true, true, 'x')).toEqual({ message: 'x' });
		expect(startupError(false, false, 'x')).toEqual({ message: 'x' });
	});
});
