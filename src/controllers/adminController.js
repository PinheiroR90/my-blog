const postModel = require("../models/post");

const adminController ={
    index: (req,res)=>{
        const posts = postModel.findAllPost();
        res.render('admin',{ posts} )
    },

    create: (req,res)=>{
    res.render('newpost')
    },

    save: (req,res)=>{
    const {title, content} = req.body
    const newposto = postModel.createPost(title,content);
    postModel.savePost(newposto)
    res.redirect("/admin");
    },

    edit:(req,res)=>{
        const id = req.params.id;
        const post = postModel.findPostById(id);

        res.render('editpost', { post })
    },

    update: (req,res)=>{
        const id = req.params.id;
        const { title, content } = req.body;

        postModel.updatePost(id, { title, content});
        res.redirect('/admin');
    },

    delete: (req,res)=>{
        const id = req.params.id;
        postModel.deletePost(id);
        
        res.redirect('/admin');
    }
}

module.exports = adminController;