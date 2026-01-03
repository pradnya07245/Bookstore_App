import express from 'express';
import { addBook } from '../controller/book.controller.js';

const router = express.Router()

router.get('/', addBook);

export default router;
    