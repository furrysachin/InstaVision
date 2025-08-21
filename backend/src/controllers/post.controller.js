// 📦 Required modules/services/DAOs import kiye gaye
import { uploadFile } from "../services/storage.service.js"  // file ko cloud ya storage me upload karne ka service
import { generateCaption } from "../services/ai.service.js"   // AI service se image ke liye caption generate karna
import { v4 as uuidv4 } from "uuid"                           // unique ID generate karne ke liye (filename me use hota hai)
import { createPost, getPosts } from "../dao/post.dao.js"     // post create aur fetch karne wale DB methods
import { createComment } from "../dao/comment.dao.js"         // comment create karne wala DB method
import { createLike, isLikeExists, deleteLike } from "../dao/like.dao.js"  // like ke related DB operations

// =============================================
// 📸 Create Post Controller - image upload, caption generate & post create
// =============================================
export async function createPostController(req, res) {
    const { mentions } = req.body // request body se "mentions" extract kiya

    // Parallel async operations: file upload + caption generate
    const [ file, caption ] = await Promise.all([
        uploadFile(req.file, uuidv4()), // file ko unique naam ke saath upload karo (4 seconds lagte approx)
        generateCaption(req.file)       // image se AI based caption generate karo (10 seconds approx)
    ])

    // Post create kiya DB me
    const post = await createPost({
        mentions,           // user mentions
        url: file.url,      // uploaded image ka URL
        caption,            // AI se generate kiya hua caption
        user: req.user._id  // currently logged in user ka ID
    })

    // Response bheja success ke saath
    res.status(201).json({
        message: "Post created successfully",
        post
    })
}

// =============================================
// 📥 Get Posts Controller - posts ko fetch karta hai paginated way me
// =============================================
export async function getPostController(req, res) {
    // query params se skip aur limit liya (limit max 20)
    const posts = await getPosts(req.query.skip, Math.min(req.query.limit, 20))

    // Posts fetch hone ke baad response bheja
    return res.status(200).json({
        message: "Posts fetched successfully",
        posts
    })
}

// =============================================
// 💬 Create Comment Controller - kisi post pe comment add karta hai
// =============================================
export async function createCommentController(req, res) {
    const { post, text } = req.body // post ID aur comment text extract kiya
    const user = req.user           // currently logged in user

    // DB me naya comment create kiya
    const comment = await createComment({
        user: user._id,
        post,
        text
    })

    // Success response bheja with created comment
    return res.status(201).json({
        message: "Comment created successfully",
        comment
    })
}

// =============================================
// ❤️ Create Like Controller - like/unlike toggle karta hai
// =============================================
export async function createLikeController(req, res) {
    const { post } = req.body  // post ID jise like karna hai
    const user = req.user      // current user

    // Check kiya user ne pehle se like to nahi kiya
    const isLikeAlreadyExists = await isLikeExists({ user: user._id, post })

    if (isLikeAlreadyExists) {
        // Agar like pehle se hai to use delete kar do (unlike)
        await deleteLike({ user: user._id, post })

        return res.status(200).json({
            message: "Like removed successfully"
        })
    }

    // Like nahi tha to naya like create kar do
    const like = await createLike({ user: user._id, post })

    // Response bhejo like hone ka
    res.status(201).json({
        message: "Post liked successfully",
        like
    })
}
