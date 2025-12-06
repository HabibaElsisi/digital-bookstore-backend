const asyncHandler = require("./../utils/async-handler.js")
const Author = require("../models/author.js"); 

const addAuthor = asyncHandler(async (req, res) => {
  const { name } = req.body;

  // Validation
  if (!name || name.trim() === "") {
    return res.status(400).json({ message: "Author name is required" });
  }

  // Check if author already exists
  const existingAuthor = await Author.findOne({ where: { name } });
  if (existingAuthor) {
    return res.status(400).json({ message: "Author already exists" });
  }

  // Create author
  const author = await Author.create({ name });

  res.status(201).json({
    message: "Author added successfully",
    author,
  });
});

module.exports = {
  addAuthor,
};
