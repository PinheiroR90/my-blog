let posts = [
  {id:'2232',title:"meu tidulo",content:"meu conteiudo de texto",createAt:new Date(), updateAt: new Date()},
  {id:'3121',title:"meu tidulo 2",content:"meu conteiudo de texto 2",createAt:new Date(),updateAt: new Date()}
];

const postModel ={
  findAllPost(){
    return posts;
  },

  findPostById(id){
    return posts.find(post => post.id === id);
  },

  createPost(title, content){
    const post = {
        id: Date.now().toString(),
        title:title,
        content: content,
        createAt: new Date(),
        updateAt: new Date()
    }
    return post;
   },

  savePost(post){
    posts.unshift(post)
  },

  updatePost(id, postUpdate){
    const index = posts.findIndex(post => post.id === id);
    posts[index] = {...posts[index],...postUpdate, updateAt: new Date() }
  },

  deletePost(id){
    posts = posts.filter(i => i.id !== id );
  }
}

module.exports = postModel;