import Grid from './entities/grid';
import Robot from './entities/robot';
import { takeInstructionsByRobot, checkBeforeGoForward, checkX, checkY } from './utils/utils';

let processInTerminal = process.stdin;
processInTerminal.setEncoding('utf8');

console.log('Hello! Here you can write your instructions for our robots in Mars. Please, type with no spaces at the end of the line. When you finish the instructions, type "process information" ant push enter. If you want to turn off the program, type "exit". Thank you so much.');

let userInput = '';

/**
 * 
 */
processInTerminal.on('data', data => {

    const exit = 'exit\n' || 'EXIT\n';
    const processInfo = 'process information\n' || 'PROCESS INFORMATION\n'

    if (data == exit) {
        console.log('Thank you for using this little program. We will end the program');
        process.exit();

    }

    if (data !== processInfo) {
        data.length > 100 ? console.log('Sorry it is not possible write more than 100 instructions') : userInput += data;

    } else {
        console.log('\n\n\nThanks for instructions, we will deliver you our robots data position from Mars.');

        const arrayOfInstructions = userInput.toUpperCase().split('\n');
        arrayOfInstructions.pop();
        const gridBoundaries = arrayOfInstructions.shift();

        let grid = new Grid(Number(gridBoundaries[0]), Number(gridBoundaries[2]));

        const finalInstructions = takeInstructionsByRobot(arrayOfInstructions);

        finalInstructions.forEach(each => {
            let answerBack;
            const [gridX, gridY, lostScents] = grid.getGridInfo();
            const [x, y, direction] = each[0].split(' ');
            let robot = new Robot(Number(x), Number(y), direction);
            const instructions = each[1].split('');

            instructions.forEach(letter => {
                if (!answerBack) {
                    if (letter === 'R' || letter === 'L') {
                        robot.changeDirection(letter);
                    } else {
                        const [currentX, currentY, currentDirection] = robot.getRobotInfo();
                        const { outOfX, outOfY, isScent } = checkBeforeGoForward(currentX, currentY, gridX, gridY, currentDirection, lostScents);
                 
                        if (!isScent) {
                            if (!outOfX && !outOfY) {
                                robot.moveForward(letter);
                            } else if (outOfX) {
                                grid.addScent(currentX, currentY);
                                robot.setLost();
                                answerBack = outOfX;
                            } else {
                                grid.addScent(currentX, currentY);
                                robot.setLost();
                                answerBack = outOfY;
                            }
                        } else {
                            const futureX = checkX(currentX + 1, gridX, currentDirection, currentY);
                            const futureY = checkY(currentY + 1, gridY, currentDirection, currentX);
                            if (!futureX && !futureY) {
                                robot.moveForward(letter);
                            }
                        }
                    }
                }
            });

            if (!answerBack) {
                console.log(`${robot.getX()} ${robot.getY()} ${robot.getDirection()}`);
            } else {
                console.log(answerBack);
            }
        });
        
    }
});


