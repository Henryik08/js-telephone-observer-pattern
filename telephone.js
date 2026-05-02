class Telephone {
  constructor() {
    this.phoneNumbers = new Set();
    this.observers = [];
  }

  addPhoneNumber(number) {
    this.phoneNumbers.add(number);
    console.log(`Added: ${number}`);
  }

  removePhoneNumber(number) {
    if (this.phoneNumbers.has(number)) {
      this.phoneNumbers.delete(number);
      console.log(`Removed: ${number}`);
    } else {
      console.log(`Not found: ${number}`);
    }
  }

  dialPhoneNumber(number) {
    if (!this.phoneNumbers.has(number)) {
      console.log(`Cannot dial ${number}, is not registered.`);
      return;
    }
    this.notifyObservsers(number);
  }

  addObserver(observer) {
    this.observers.push(observer);
    console.log(`Observer added: ${observer.name}`);
  }

  removeObserver(observer) {
    this.observers = this.observers.filter((item) => item != observser);
    console.log(`Observer removed: ${observer.name}`);
  }

  notifyObservsers(number) {
    this.observers.forEach((item) => item.update(number));
  }
}

class Observer {
  constructor(name, callback) {
    this.name = name;
    this.callback = callback;
  }

  update(phoneNumber) {
    this.callback(phoneNumber);
  }
}

const observer1 = new Observer("Print Number", (number) => {
  console.log(number);
});

const observer2 = new Observer("Print Dailling", (number) => {
  console.log(`Now Dailling ${number}`);
});

// created a telephone object
const telephone = new Telephone();

// adding observers
telephone.addObserver(observer1);
telephone.addObserver(observer2);

// testing code
telephone.addPhoneNumber("07088912345");
telephone.addPhoneNumber("09023456789");
console.log("---");

telephone.dialPhoneNumber("07088912345");
console.log("---");

telephone.dialPhoneNumber("0000000000");
console.log("---");

telephone.removePhoneNumber("09023456789");
telephone.dialPhoneNumber("09023456789");
