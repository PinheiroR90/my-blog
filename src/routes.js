const express = require('express');
const postController = require('./controllers/postController');
const adminController = require('./controllers/adminController');

const router = express.Router();

//routes blog
router.get("/", postController.index);
router.get("/posts/:id", postController.post); 

//routes admin
router.get("/admin/", adminController.index);
router.get("/admin/newpost", adminController.create);
router.post("/admin/save", adminController.save);
router.post('/admin/:id', adminController.delete);
router.get('/admin/edit/:id', adminController.edit);
router.post('/admin/update/:id', adminController.update);


module.exports = router;
