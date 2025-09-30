const express = require("express");
const fs = require("fs").promises;

const app = express();
const PORT = 3000;

// Helper function
function simulateDelay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Callback Example 
app.get("/callback", (req, res) => {
  setTimeout(() => {
    try {
      const data = { id: 1, name: "Kayle" };
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: "Callback error" });
    }
  }, 1000);
});

// Promise Example
app.get("/promise", (req, res) => {
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = { id: 2, name: "Kayle" };
      if (data) resolve(data);
      else reject("No data found");
    }, 1000);
  })
    .then((data) => res.json(data))
    .catch((err) => res.status(500).json({ error: err }));
});

// Async/Await Example
app.get("/async", async (req, res) => {
  try {
    const data = await new Promise((resolve) =>
      setTimeout(() => resolve({ id: 3, name: "Kayle" }), 1000)
    );
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Async error" });
  }
});

// File Reading
app.get("/file", async (req, res) => {
  try {
    const content = await fs.readFile("sample.txt", "utf-8");
    res.send({ message: "File read successfully", content });
  } catch (err) {
    res.status(500).json({ error: "Error reading file" });
  }
});

// Chaining tasks (login → fetch → render)
app.get("/chain", async (req, res) => {
  try {
    await simulateDelay(1000);
    console.log("Login successful");

    await simulateDelay(1000);
    console.log("Data fetched");

    await simulateDelay(1000);
    console.log("Rendered successfully");

    res.send("Chained tasks completed: login → fetch → render");
  } catch (err) {
    res.status(500).json({ error: "Chain error" });
  }
});

// START SERVER
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
