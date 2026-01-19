import db from '../config/db.js';

// Function to create the users table
export const createCommentTable = () => {
    const sql = `
 CREATE TABLE IF NOT EXISTS comments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  post_id INT NOT NULL,
  user_id INT NOT NULL,
  comment TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);


    `;

    db.query(sql)
    .then(() => {
      console.log('✅ comment table created or already exists');
    })
    .catch((err) => {
      console.error('❌ Failed to create post table:', err.message);
    });
};
