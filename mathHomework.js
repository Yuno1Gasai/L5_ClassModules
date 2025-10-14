import { Homework } from './homework.js';

export class MathHomework extends Homework {
    #difficultyLevel;
    #hasFormulas;

    constructor(subject = '', taskDescription = '', dueDate = new Date(), isCompleted = false, difficultyLevel = 'medium', hasFormulas = false) {
        super(subject, taskDescription, dueDate, isCompleted);
        this.#difficultyLevel = difficultyLevel;
        this.#hasFormulas = hasFormulas;
    }

    get difficultyLevel() {
        return this.#difficultyLevel;
    }

    get hasFormulas() {
        return this.#hasFormulas;
    }

    set difficultyLevel(value) {
        const validLevels = ['easy', 'medium', 'hard', 'expert'];
        if (validLevels.includes(value)) {
            this.#difficultyLevel = value;
        } else {
            console.error('Уровень сложности должен быть: easy, medium, hard или expert');
        }
    }

    set hasFormulas(value) {
        if (typeof value === 'boolean') {
            this.#hasFormulas = value;
        } else {
            console.error('Наличие формул должно быть boolean');
        }
    }

    show() {
        console.log('=== Информация о математическом задании ===');
        console.log(`Предмет: ${this.subject}`);
        console.log(`Задание: ${this.taskDescription}`);
        console.log(`Срок сдачи: ${this.dueDate.toLocaleDateString()}`);
        console.log(`Выполнено: ${this.isCompleted}`);
        console.log(`Уровень сложности: ${this.#difficultyLevel}`);
        console.log(`Содержит формулы: ${this.#hasFormulas}`);
        console.log(`Статус: ${this.checkDeadline()}`);
    }

    delete() {
        this.#difficultyLevel = null;
        this.#hasFormulas = null;
        super.delete();
    }

    copy() {
        return this;
    }

    static clone(homework) {
        return new MathHomework(
            homework.subject,
            homework.taskDescription,
            new Date(homework.dueDate),
            homework.isCompleted,
            homework.difficultyLevel,
            homework.hasFormulas
        );
    }

    solveProblem() {
        if (this.isCompleted) {
            console.log('Задание уже выполнено!');
        } else {
            console.log(`Решаю математическую задачу: ${this.taskDescription}`);
            if (this.#hasFormulas) {
                console.log('Использую математические формулы...');
            }
        }
    }
}