import db from '../config/db.js'; 
export const createPost = async (req, res) => {
    
    try {
        const userid = req.user?.userId;
        const { title, content} = req.body; // userid must come from req.body or session

        const postPicUrl = req.file ? req.file.path : null;

        const sql = `
            INSERT INTO posts (userid, title, content, postpic)
            VALUES (?, ?, ?, ?)
        `;

        const [result] = await db.query(sql, [
            userid,
            title,
            content,
            postPicUrl
        ]);

        res.status(201).json({
            message: 'Post created successfully',
            postId: result.insertId,
            postPicUrl
        });
    } catch (error) {
        console.error('Error creating post:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};


//get all posts
export const getAllPosts = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 5;
  const offset = (page - 1) * limit;

  const [posts] = await db.query(`
    SELECT posts.*, users.username, users.profile,
    (SELECT COUNT(*) FROM likes WHERE likes.post_id = posts.id) AS likes
    FROM posts
    JOIN users ON users.id = posts.userid
    ORDER BY posts.created_at DESC
    LIMIT ? OFFSET ?
  `, [limit, offset]);

  res.json(posts);
  console.log("posts",posts)
};

//add comment 
export const addComment = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { post_id, comment } = req.body;

    await db.query(
      "INSERT INTO comments (post_id, user_id, comment) VALUES (?, ?, ?)",
      [post_id, userId, comment]
    );

    res.json({ message: "Comment added" });
  } catch (err) {
    res.status(500).json(err);
  }
};


export const deletePost = async (req, res) => {
    const { id } = req.params;

    const sql = 'DELETE FROM post WHERE id=?';
    try {
        const [result] = await db.query(sql, [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ status: false, error: 'post not found' });
        }

        res.json({ status: true, msg: 'post successfully deleted' });
    } catch (err) {
        res.status(500).json({ status: false, error: 'Query error: ' + err });
    }
};
//get comments section
export const getCommentsByPost = async (req, res) => {
  const { post_id } = req.params;

  const [comments] = await db.query(`
    SELECT 
      comments.id,
      comments.comment,
      comments.created_at,
      users.username,
      users.profile
    FROM comments
    JOIN users ON users.id = comments.user_id
    WHERE comments.post_id = ?
    ORDER BY comments.created_at ASC
  `, [post_id]);

  res.json(comments);
};

//like comments
export const toggleLike = async (req, res) => {
  const userId = req.user.userId;
  const { post_id } = req.body;

  const [existing] = await db.query(
    "SELECT * FROM likes WHERE post_id = ? AND user_id = ?",
    [post_id, userId]
  );

  if (existing.length > 0) {
    await db.query("DELETE FROM likes WHERE post_id = ? AND user_id = ?", [post_id, userId]);
    return res.json({ liked: false });
  } else {
    await db.query("INSERT INTO likes (post_id, user_id) VALUES (?, ?)", [post_id, userId]);
    return res.json({ liked: true });
  }
};

