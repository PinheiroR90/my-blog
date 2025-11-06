const postModel = require("../models/post");

const postController ={
    index: (req,res)=>{
        const posts = postModel.findAllPost();
        res.render('index', { posts } )
    },
    post: (req,res)=>{
        const id = req.params.id;
        const post = postModel.findPostById(id)
        res.render(`post`, { post })
    }
}

module.exports = postController;