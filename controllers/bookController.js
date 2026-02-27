const Book = require("../models/Book");

const createBook = async (req, res)=>{
  const newBook = req.body;
  try{
    SaveNewBook = await Book.create(newBook);
    res.status(200).json({
      status : "Book Created...",
      data: SaveNewBook
    });
  }catch(error){
    res.status(400).json({
      status: "fail",
      massage: error
    })
  }
}

const reserveBooks = async (req, res) => {
  const {bookIds}  = req.body;

  try{
    let reservedCount = 0;
    for(const id of bookIds){
      const book = Book.findByIdAndUpdate(id,
        {isAvailable: false},
        {new: true}
      );
     if (book) reservedCount++;
    }

    res.status(200).json({
      msg: "Books reserved successfully",
      count: reservedCount
    });

  }catch(error){
    res.status(400).json({
      status: "fail",
      message: error.message
    })
  }
};

const deleteBook = async (req, res) => {
  const { id } = req.params;

  const deletedBook = await Book.findByIdAndDelete(id)

  if (!deletedBook) return res.status(404).json({ msg: "Book not found" });
  res.status(200).json({ msg: "Book deleted" });
};

module.exports = {createBook, reserveBooks, deleteBook };
