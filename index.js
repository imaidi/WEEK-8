const mongoose = require("mongoose");

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/week8")
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.log("Connection error:", err));

// Schema
const PersonSchema = new mongoose.Schema({
  name: String,
  age: Number,
  Gender: String,
  Salary: Number
});

// Model
const personCollection = mongoose.model("personCollection", PersonSchema);

// Document
const doc1 = new personCollection({
  name: "Yousuf",
  age: 44,
  Gender: "Male",
  Salary: 3456
});

// Save document
doc1.save()
  .then(() => console.log("Document saved successfully"))
  .catch(err => console.log(err));

  const manyPersons = [
  { name: "Anna", age: 22, Gender: "Female", Salary: 3000 },
  { name: "John", age: 28, Gender: "Male", Salary: 4000 },
  { name: "Sara", age: 26, Gender: "Female", Salary: 3500 },
  { name: "Mike", age: 30, Gender: "Male", Salary: 5000 }
];

personCollection.insertMany(manyPersons)
  .then(() => console.log("Multiple documents inserted"))
  .catch(err => console.log(err));

  personCollection.find({})
  .then(docs => {
    console.log("All documents");
    console.log(docs);
  })
  .catch(err => console.log(err));

personCollection.find({ Gender: "Female", age: { $gte: 25 } })
  .then(docs => {
    console.log("Filtered documents (Female, age >= 25)");
    console.log(docs);
  })
  .catch(err => console.log(err));

  personCollection.countDocuments()
  .then(count => {
    console.log("Total documents Count:", count);
  })
  .catch(err => console.log(err));

  personCollection.deleteMany({ age: { $gte: 25 } })
  .then(result => {
    console.log("Deleted documents:", result.deletedCount);
  })
  .catch(err => console.log(err));

  personCollection.updateMany(
  { Gender: "Female" },
  { Salary: 5555 }
)
.then(result => {
  console.log("Updated documents:", result.modifiedCount);
})
.catch(err => console.log(err));

