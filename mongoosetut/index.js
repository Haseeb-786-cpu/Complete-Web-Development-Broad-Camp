// getting-started.js
const mongoose = require('mongoose');

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/Harrykart');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled

  // console.log("We are connected Bro")
}

const kittySchema = new mongoose.Schema({
  name: String
});

kittySchema.methods.speak = function speak() {
  const greeting = "my name is " + this.name
  console.log(greeting);
};

const Kitten = mongoose.model('Haseebkitty', kittySchema);

const Haseebkitty = new Kitten({ name: 'Haseebkitty' });
const Haseebkitty2 = new Kitten({ name: 'Haseebkitty2' });
// console.log(Haseebkitty.name); // 'Silence'
// Haseebkitty.speak();

Haseebkitty.save();
// Haseebkitty.speak();

Haseebkitty2.save();
// Haseebkitty2.speak();

const kittens = await Kitten.find();
console.log(kittens);
