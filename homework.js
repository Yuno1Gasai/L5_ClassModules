export class Homework {
    #subject;
    #taskDescription;
    #dueDate;
    #isCompleted;

    constructor(subject = '', taskDescription = '', dueDate = new Date(), isCompleted = false) {
        this.#subject = subject;
        this.#taskDescription = taskDescription;
        this.#dueDate = dueDate;
        this.#isCompleted = isCompleted;
    }

    // Геттеры
    get subject() {
        return this.#subject;
    }

    get taskDescription() {
        return this.#taskDescription;
    }

    get dueDate() {
        return this.#dueDate;
    }

    get isCompleted() {
        return this.#isCompleted;
    }

    // Сеттеры
    set subject(value) {
        if (typeof value === 'string' && value.length > 0) {
            this.#subject = value;
        } else {
            console.error('Предмет должен быть непустой строкой');
        }
    }

    set taskDescription(value) {
        if (typeof value === 'string') {
            this.#taskDescription = value;
        } else {
            console.error('Описание задания должно быть строкой');
        }
    }

    set dueDate(value) {
        if (value instanceof Date) {
            this.#dueDate = value;
        } else {
            console.error('Дата должна быть объектом Date');
        }
    }

    set isCompleted(value) {
        if (typeof value === 'boolean') {
            this.#isCompleted = value;
        } else {
            console.error('Статус выполнения должен быть boolean');
        }
    }

    show() {
        console.log('=== Информация о домашнем задании ===');
        console.log(`Предмет: ${this.#subject}`);
        console.log(`Задание: ${this.#taskDescription}`);
        console.log(`Срок сдачи: ${this.#dueDate.toLocaleDateString()}`);
        console.log(`Выполнено: ${this.#isCompleted}`);
        console.log(`Осталось дней: ${this.#getDaysRemaining()}`);
    }

    delete() {
        this.#subject = null;
        this.#taskDescription = null;
        this.#dueDate = null;
        this.#isCompleted = null;
        console.log('Домашнее задание удалено');
    }

    copy() {
        return this;
    }

    // условно-приватный метод
    #getDaysRemaining() {
        const today = new Date();
        const timeDiff = this.#dueDate.getTime() - today.getTime();
        return Math.ceil(timeDiff / (1000 * 3600 * 24));
    }

    // Публичный метод для
    // доступа к приватному
    checkDeadline() {
        const daysRemaining = this.#getDaysRemaining();
        if (daysRemaining < 0) {
            return `Просрочено на ${Math.abs(daysRemaining)} дней`;
        } else if (daysRemaining === 0) {
            return 'Сдать сегодня!';
        } else {
            return `Осталось ${daysRemaining} дней`;
        }
    }

    static clone(homework) {
        return new Homework(
            homework.subject,
            homework.taskDescription,
            new Date(homework.dueDate),
            homework.isCompleted
        );
    }
}