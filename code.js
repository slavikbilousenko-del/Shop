

let money = 150;
let level = 4;

let knife = 100;
let sword = 200;

if (money >= knife) {
    if (level >= 2) {
        money = money - knife;
        console.log("Ты купил нож");
    }
    else {
        console.log("Недостаточный уровень");
    }
}
else {
    console.log("Недостаточно денег");
}

if (money >= sword) {
    if (level >= 5) {
        money = money - sword;
        console.log("Ты купил меч");
    }
    else {
        console.log("Недостаточный уровень");
    }
}
else {
    console.log("Недостаточно денег");
}
