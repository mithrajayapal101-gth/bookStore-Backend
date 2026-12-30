const express = require('express')
const userController = require('../controllers/useController')
const authMiddleware = require('../middleware/authMiddleware')
const multerMiddleware = require('../middleware/multerMiddleware')
const bookController=require('../controllers/bookController')

const router = new express.Router()


// register

router.post('/register',userController.registerController)

// login
router.post('/login', userController.loginController)

// google login
router.post('/google-login', userController.googleLoginController)

//home books
router.get('/home-books', bookController.getHomePageBookController)

//------------------------------------------Authorized users----------------------------------------

// edit
router.put('/user/:id',authMiddleware, multerMiddleware.single('picture'), userController.userEditController)

// add books
router.post('/books',authMiddleware, multerMiddleware.array('uploadImages'),bookController.addBookController)

//get all books
router.get('/all-books',authMiddleware,bookController.getBooksPageController)

module.exports = router