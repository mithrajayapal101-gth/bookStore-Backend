const books = require('../models/bookModel')


exports.addBookController = async(req, res) => {
   console.log("Inside add Book Controller");
  //  get book details from req body
  const {title, author, pages, imageURL, price, discountPrice, abstract, publisher, isbn, language, category} = req.body
  const uploadImages = req.files.map(item => item.filename)
  const sellerMail = req.payload
  console.log(sellerMail);
  
  console.log(uploadImages, sellerMail);

  // check book existing

  const existingBook=await books.findOne({title,sellerMail})

  //if book already exists:send response as denied
  if(existingBook){
    res.status(409).json("Book already exist...operation denied")
  }else{
    const newBook=await books.create({
      title,author,pages,imageURL,price,discountPrice,abstract,publisher,isbn,language,category,uploadImages,sellerMail
    })
    res.status(201).json(newBook)
  }
  
}

//get latest books
exports.getHomePageBookController=async (req,res)=>{
  console.log("Inside getHomePageBookController");
  const homeBooks=await books.find().sort({_id:1}).limit(4)
  res.status(200).json(homeBooks)
  
}


//get all books excluding logined user uploaded books
exports.getBooksPageController=async(req,res)=>{
  console.log("getBooksPageController");
  const loginUserMail=req.payload
  const allBooks=await books.find({sellerMail:{$ne:loginUserMail}})
  res.status(200).json(allBooks)
  
}