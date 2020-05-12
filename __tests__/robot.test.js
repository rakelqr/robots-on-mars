import Robot from '../src/entities/robot';

describe('Robot testing', () => {
    it('It should returns robot position and direction', () => {
        const robot = new Robot(5, 7, 'N');
        expect(robot.getRobotInfo()).toEqual([5, 7, 'N']);
    });
    it('It should returns robot changed direction', () => {
        const robot = new Robot(5, 7, 'N');
        robot.changeDirection('L');
        expect(robot.getDirection()).toEqual('W');
    });
    it('It should returns new Y position', () => {
        const robot = new Robot(5, 7, 'N');
        robot.moveForward();
        expect(robot.getY()).toEqual(8);
    });
})