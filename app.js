const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 3
  },
  age: {
    type: Number,
    required: true,
    min: 18,
    max: 60
  }
});

const Student = mongoose.model("Student", studentSchema);

async function run() {
  try {
    const s1 = new Student({ name: "Al", age: 20 });
    await s1.save();
  } catch (err) {
    console.log("Validation Error:", err.message);
  }

  try {
    const s2 = new Student({ name: "Ali", age: 25 });
    await s2.save();
    console.log("Student saved successfully!");
  } catch (err) {
    console.log("Error:", err.message);
  }
}

run();
