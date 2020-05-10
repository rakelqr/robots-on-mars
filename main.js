// const myInstructions = process.argv.slice(2);
// const readline = require('readline');
// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// });
// rl.question('Ok, lets check if this works for our game ', (answer) => {
//     // TODO: Log the answer in a database
//     console.log(`Thank you for your valuable feedback: ${answer}`);

//     rl.close();
// });
import Grid from './entities/grid';
import Robot from './entities/robot';
import { takeRobotsInstructions, checkX, checkY } from './utils';

const input = '5 3\n1 1 E\nRFRFRFRF\n3 2 N\nFRRFLLFFRRFLL\n0 3 W\nLLFFFLFLFL';
const arrayOfInstruct = input.split('\n');
const gridBoundaries = arrayOfInstruct.shift();


let grid = new Grid(Number(gridBoundaries[0]), Number(gridBoundaries[2]));
console.log('my boundaries', grid.limitX, grid.limitY);

const finalInstructions = takeRobotsInstructions(arrayOfInstruct);

const testArray = [
    ['1 1 E', 'RFRFRFRF'],
    ['3 2 N', 'FRRFLLFFRRFLL'],
    ['0 3 W', 'LLFFFLFLFL']
];

testArray.forEach(test => {
    let answerBack;
    const [gridX, gridY, lostScents] = [grid.limitX, grid.limitY, grid.scentsPoints];
    const [x, y, direction] = test[0].split(' ');
    let robot = new Robot(Number(x), Number(y), direction);
    console.log('here my Robot => ', robot.x, robot.y, robot.direction);
    const instructions = test[1].split('');
    instructions.forEach(letter => {
        if (letter === 'R' || letter === 'L') {
            robot.changeDirection(letter);
        } else {
            const currentX = robot.getX();
            if (!checkX(currentX, gridX, lostScents)) {
                robot.moveForward(letter);
            } else {
                answerBack = checkX(currentX, gridX, lostScents);
            }
            
        }
    })

})

