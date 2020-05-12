import Grid from '../src/entities/grid';

describe('Testing Grid', function () {
    it('It should returns 50 as x and y', () => {
        const grid = new Grid(80, 55);
        const expected = [50, 50, []];
        expect(grid.getGridInfo()).toEqual(expected);
    });

    // it('Should check Grid cannot be wider than 50', () => {
    //     const grid = new Grid(10, 80);
    //     assert.equal(grid.columns, 50);
    // });
});
