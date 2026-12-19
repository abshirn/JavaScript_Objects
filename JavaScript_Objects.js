
{
    let student = {
        name: "Ali",
        age: 20,
        major: "Computer Science",
        grade: "A"
    };

    console.log("Question 1:");
    console.log(student);
}

{
    let car = {
        brand: "Toyota",
        model: "Corolla",
        color: "Blue",
        year: 2023
    };

    console.log("\nQuestion 2:");
    console.log(car.brand);
    console.log(car.model);
}

{
    let book = {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        pages: 180,
        genre: "Fiction"
    };

    console.log("\nQuestion 3:");
    console.log(book["title"]);
    console.log(book["author"]);
}

{
    let student = {
        name: "Ali",
        age: 20,
        major: "Computer Science",
        grade: "B"
    };

    student.age = 21;
    student.grade = "A";

    console.log("\nQuestion 4:");
    console.log(student);
}

{
    let customer = {
        name: "Hodan",
        phone: "0612345678",
        city: "Mogadishu"
    };

    customer["city"] = "Hargeisa";

    console.log("\nQuestion 5:");
    console.log(customer);
}

{
    let student = {
        name: "Amina",
        major: "Data Science"
    };

    student.nationality = "Somali";
    student["phoneNumber"] = "0615555555";

    console.log("\nQuestion 6:");
    console.log(student);
}

{
    let student = {
        name: "Ahmed",
        age: 22,
        major: "Information Technology",

        greet: function() {
            console.log("Hello, my name is " + this.name);
        }
    };

    console.log("\nQuestion 7:");
    student.greet();
}

{
    let bankAccount = {
        holderName: "Mohamed",
        balance: 2500,

        showBalance: function() {
            console.log(this.holderName);
            console.log(this.balance);
        }
    };

    console.log("\nQuestion 8:");
    bankAccount.showBalance();
}

{
    let product = {
        name: "Laptop",
        price: 750,
        quantity: 10,

        calculateTotal: function() {
            return this.price * this.quantity;
        }
    };

    console.log("\nQuestion 9:");
    console.log(product.calculateTotal());
}

{
    let employee = {
        name: "Fatima",
        position: "Developer",
        department: "IT",
        salary: 900
    };

    console.log("\nQuestion 10:");

    for (let key in employee) {
        console.log(key + ": " + employee[key]);
    }
}

{
    let student = {
        name: "Hassan",
        age: 21,
        major: "Computer Science",
        grade: "A"
    };

    console.log("\nQuestion 11:");
    console.log(Object.keys(student));
}

{
    let student = {
        name: "Maryan",
        age: 20,
        major: "Data Science",
        grade: "B"
    };

    console.log("\nQuestion 12:");
    console.log(Object.values(student));
}

{
    let product = {
        name: "Phone",
        price: 350,
        category: "Electronics",
        stock: 20
    };

    console.log("\nQuestion 13:");
    console.log(Object.entries(product));
}

{
    let student = {
        name: "Ahmed",
        age: 21,
        major: "Computer Science",
        courses: ["JavaScript", "Python", "SQL"]
    };

    console.log("\nQuestion 14:");
    console.log(student.name);
    console.log(student.courses);
}

{
    let employee = {
        name: "Hodan",
        position: "Data Analyst",
        skills: ["Python", "SQL", "Excel", "Power BI"]
    };

    console.log("\nQuestion 15:");
    console.log(employee.name);
    console.log(employee.skills);
}

{
    let restaurant = {
        name: "Hodan Restaurant",
        location: "Mogadishu",
        menu: ["Rice", "Pasta", "Chicken", "Fish"]
    };

    console.log("\nQuestion 16:");
    console.log(restaurant.name);
    console.log(restaurant.menu[0]);
    console.log(restaurant.menu[restaurant.menu.length - 1]);
}

{
    let student = {
        name: "Amina",
        courses: ["Statistics", "Python", "Machine Learning", "Database"]
    };

    student.courses.push("NLP");

    student.courses[3] = "SQL";

    console.log("\nQuestion 17:");
    console.log(student);
}

{
    let student = {
        name: "Abdullahi",

        address: {
            city: "Mogadishu",
            district: "Hodan",
            street: "Makaar"
        }
    };

    console.log("\nQuestion 18:");
    console.log(student.name);
    console.log(student.address.city);
}

{
    let customer = {
        name: "Khadra",

        account: {
            accountNumber: "ACC5001",
            accountType: "Savings",
            balance: 3200
        }
    };

    console.log("\nQuestion 19:");
    console.log(customer.name);
    console.log(customer.account.balance);
}

{
    let employee = {
        name: "Hassan",
        position: "IT Manager",

        contact: {
            phone: "0611122334",
            email: "hassan@company.com"
        }
    };

    employee.contact.phone = "0615555555";

    console.log("\nQuestion 20:");
    console.log(employee.contact);
}

{
    let student = {
        name: "Mohamed",
        studentId: "S001",

        courses: ["JavaScript", "Database", "Networking"],

        address: {
            city: "Mogadishu",
            district: "Wadajir"
        }
    };

    console.log("\nQuestion 21:");
    console.log(student.name);
    console.log(student.courses[1]);
    console.log(student.address.city);
}

{
    let product = {
        name: "Laptop",
        price: 900,

        features: ["8GB RAM", "256GB SSD", "Core i5"],

        supplier: {
            name: "SomTech",
            country: "Somalia"
        }
    };

    console.log("\nQuestion 22:");
    console.log(product.name);
    console.log(product.features);
    console.log(product.supplier.name);
}

{
    function Student(name, age, major) {
        this.name = name;
        this.age = age;
        this.major = major;
    }

    let student1 = new Student("Ali", 20, "Computer Science");

    let student2 = new Student("Amina", 22, "Data Science");

    console.log("\nQuestion 23:");
    console.log(student1);
    console.log(student2);
}

{
    class Car {
        constructor(brand, year) {
            this.brand = brand;
            this.year = year;
        }

        showInfo() {
            console.log("Brand: " + this.brand);
            console.log("Year: " + this.year);
        }
    }

    let car1 = new Car("Toyota", 2022);

    let car2 = new Car("BMW", 2024);

    console.log("\nQuestion 24:");

    car1.showInfo();
    car2.showInfo();
}

{
    let jsonString = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';

    let student = JSON.parse(jsonString);

    console.log("\nQuestion 25:");
    console.log(student.name);
    console.log(student.courses);

    student.university = "Jamhuriya University";

    let updatedJSON = JSON.stringify(student);

    console.log(updatedJSON);
}

console.log("\nAll 25 Questions Completed Successfully!");