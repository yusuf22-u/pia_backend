import db from '../config/db.js';

// Function to create the users table
export const createLikesTable = () => {
    const sql = `
 CREATE TABLE IF NOT EXISTS likes (
   id INT PRIMARY KEY AUTO_INCREMENT,
  post_id INT NOT NULL,
  user_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(post_id, user_id),
  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);


    `;

    db.query(sql)
    .then(() => {
      console.log('✅ Likes table created or already exists');
    })
    .catch((err) => {
      console.error('❌ Failed to create post table:', err.message);
    });
};
