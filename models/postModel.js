import db from '../config/db.js';

// Function to create the users table
export const createPostTable = () => {
    const sql = `
 CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    userid INT NOT NULL,
    title VARCHAR(100) NOT NULL,
    content TEXT NOT NULL,
    postpic TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (userid) REFERENCES users(id) ON DELETE CASCADE
);


    `;

    db.query(sql)
    .then(() => {
      console.log('✅ Post table created or already exists');
    })
    .catch((err) => {
      console.error('❌ Failed to create post table:', err.message);
    });
};
