class Job {
    #name;
    #salary;
    constructor(name) {
        this.#name = name;
        this.#salary = 0;
    }
    getName() {
        return this.#name;
    }
    getSalary() {
        return this.#salary;
    }
    setSalary(value) {
        this.#salary = value;
    }

    calculateSalary() {
        this.#salary = 0;
    }

    addBonus(amount) {
        this.#salary += amount;
    }
}
class OfficeJob extends Job {
    constructor(baseSalary) {
        super("Офис");
        this.baseSalary = baseSalary;
    }
    calculateSalary() {
        this.setSalary(this.baseSalary);
    }
}

class SalesJob extends Job {
    constructor(totalSales, percent) {
        super("Продажи");
        this.totalSales = totalSales;
        this.percent = percent;
    }

    calculateSalary() {
        const salary = this.totalSales * this.percent;
        this.setSalary(salary);
    }
}

const officeWorker = new OfficeJob(50000);
const salesWorker1 = new SalesJob(300000, 0.075);
const salesWorker2 = new SalesJob(400000, 0.15);

const jobs = [officeWorker, salesWorker1, salesWorker2];

jobs.forEach(job => {
    job.calculateSalary();  
    job.addBonus(100);      
    console.log(job.getName(), job.getSalary());
});



