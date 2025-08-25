const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

router.post('/', async (req,res)=>{
    try {
        const newBook = new Book(req,res);
        const saveBook = await newBook.save();
        res.status(201).json(saveBook);
    } catch (err){
        res.status(400).json({error: err.message});
    }
});

router.get('/', async (req,res)=>{
    try {
        const books = await Book.find();
        res.json(books);
    } catch (err){
        res.status(500).json({error: err.message});
    }
});

router.get('./:id', async (req,res)=>{
    try {
        const book = await Book.findById(req.params.id);
        if (!book){
            return res.status(404).json({error: 'Book not found'});
        }
        res.json(book);
     } catch (err){
        res.status(500).json({error: err.message});
     }
});
router.put('/:id', async (req,res)=> {
    try {
        const updateBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true, runValidators: true}
        );
        if (!updateBook){
            return res.status(404).json({error: 'Book not found'});
        }
        res.json(updateBook);
    } catch (err){
            res.status(400).json({error: err.message});
        }
    });

    router.delete('./:id', async (req,res) => {
        try {
            const deleteBook = await Book.findByIdAndDelete(req.params.id);
            if (!deleteBook) {
                return res.status(404).json({error: 'Book not found'});
            } res.json({message: 'Book deleted successfully'});
        } catch (err){
            res.status(500).json({error:err.message});
        }
    });
    module.exports = router;