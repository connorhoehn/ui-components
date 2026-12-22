import { frameAt, freePlace, takenPlaces } from '../place';
import type { PlacedElement } from '../place';
import { partNameAt } from '../partName';
import type { NamedElement } from '../partName';

// Where a part a host puts on the board goes (place.ts), and which text a
// double click on a part writes (partName.ts).

const view = { x: 0, y: 0, width: 1000, height: 600 };
const size = { width: 100, height: 80 };

describe('freePlace', () => {
    it('takes the middle of an empty view', () => {
        expect(freePlace(size, view, [], 24)).toEqual({ x: 450, y: 260, ...size });
    });

    it('takes the free place nearest the middle, clear of what is there', () => {
        const card = { x: 440, y: 250, width: 120, height: 100 };
        const spot = freePlace(size, view, [card], 24);
        expect(spot.x + size.width <= card.x - 24 || spot.x >= card.x + 144 || spot.y + size.height <= card.y - 24 || spot.y >= card.y + 124).toBe(true);
        expect(Math.hypot(spot.x - 450, spot.y - 260)).toBeLessThan(200);
    });

    it('goes just outside a full view', () => {
        const spot = freePlace(size, view, [view], 24);
        expect(spot.x >= 1024 || spot.x <= -124 || spot.y >= 624 || spot.y <= -104).toBe(true);
    });
});

describe('takenPlaces', () => {
    it('leaves out frames and deleted shapes, and takes a line along its length, not by its box', () => {
        const at = { x: 0, y: 0, width: 400, height: 400 };
        expect(takenPlaces([{ type: 'frame', ...at }, { type: 'rectangle', ...at, isDeleted: true }])).toEqual([]);
        const line = takenPlaces([{ type: 'arrow', ...at, points: [[0, 0], [400, 400]] }]);
        // Beside the diagonal, inside its box, is free.
        expect(freePlace(size, { x: 250, y: 0, width: 200, height: 160 }, line, 10)).toEqual({ x: 300, y: 40, ...size });
    });
});

it('puts it in the topmost frame that holds all of it', () => {
    const frame = (id: string, x: number): PlacedElement => ({ id, type: 'frame', x, y: 0, width: 500, height: 500 });
    expect(frameAt([frame('a', 0), frame('b', 100)], { x: 200, y: 100, ...size })).toBe('b');
    expect(frameAt([frame('a', 0)], { x: 450, y: 100, ...size })).toBeNull();
});

describe('partNameAt', () => {
    const el = (id: string, type: string, x: number, y: number, width: number, height: number, more: Partial<NamedElement> = {}): NamedElement => ({
        id, type, x, y, width, height, groupIds: ['g'], ...more,
    });
    const part = [el('card', 'rectangle', 40, 0, 64, 84), el('icon', 'line', 42, 0, 60, 60), el('name', 'text', 0, 62, 144, 18)];

    it('is the part’s one name, wherever on the part the click is', () => {
        expect(partNameAt(part, 72, 30)).toEqual({ editId: 'name', groupId: 'g' });
        expect(partNameAt(part, 10, 70)).toEqual({ editId: 'name', groupId: 'g' });
    });

    it('is the shape a name is bound to, and the outermost group', () => {
        const bound = [el('card', 'rectangle', 0, 0, 100, 80, { groupIds: ['g', 'all'] }), el('name', 'text', 10, 30, 80, 20, { groupIds: ['g', 'all'], containerId: 'card' })];
        expect(partNameAt(bound, 5, 5)).toEqual({ editId: 'card', groupId: 'all' });
    });

    it('leaves everything else to Excalidraw', () => {
        expect(partNameAt(part, 300, 300)).toBeNull();
        expect(partNameAt([el('box', 'rectangle', 0, 0, 90, 90, { groupIds: [] })], 5, 5)).toBeNull();
        // A note lying over the part, a part with two texts, a group with no shape.
        expect(partNameAt([...part, el('note', 'text', 40, 0, 60, 60, { groupIds: [] })], 72, 30)).toBeNull();
        expect(partNameAt([...part, el('second', 'text', 0, 90, 60, 20)], 72, 30)).toBeNull();
        expect(partNameAt([el('a', 'text', 0, 0, 60, 20), el('b', 'line', 0, 0, 60, 20)], 5, 5)).toBeNull();
    });
});
