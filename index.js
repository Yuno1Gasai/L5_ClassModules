import { MathHomework } from './mathHomework.js';

const homeworks = [
    new MathHomework(
        'Алгебара',
        'Решить квадратные уравнения',
        new Date('2025-10-20'),
        false,
        'medium',
        true
    ),
    new MathHomework(
        'Геометрия',
        'Доказать теорему Пифагора',
        new Date('2025-10-17'),
        true,
        'hard',
        true
    )
];

console.log('=== Демонстрация работы классов ===');
homeworks.forEach((homework, index) => {
    console.log(`\nДомашнее задание ${index + 1}:`);
    homework.show();
    
    console.log(`Статус дедлайна: ${homework.checkDeadline()}`);
    homework.solveProblem();
});

console.log('\n=== Демонстрация работы clone ===');
const originalHomework = homeworks[0];
const clonedHomework = MathHomework.clone(originalHomework);

console.log('Оригинал и клон одинаковы?', originalHomework.subject === clonedHomework.subject);
console.log('Оригинал и клон один объект?', originalHomework === clonedHomework);

console.log('\n=== Демонстрация работы copy ===');
const copiedHomework = originalHomework.copy();
console.log('Оригинал и копия один объект?', originalHomework === copiedHomework);

console.log('\n=== Демонстрация сеттеров ===');
homeworks[0].subject = 'Алгебра';
homeworks[0].difficultyLevel = 'hard';
homeworks[0].show();