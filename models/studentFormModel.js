import db from '../config/db.js';

// Function to create the student form table
export const createStudentFormTable = () => {
    const sql = `
 CREATE TABLE student_applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  gender ENUM('Male', 'Female', 'Other') NOT NULL,
  dob DATE NOT NULL,
  address TEXT NOT NULL,
  sponsor_name VARCHAR(255) NOT NULL,
  sponsor_address TEXT NOT NULL,
  sponsor_contact VARCHAR(50) NOT NULL,
  course VARCHAR(255) NOT NULL,
  previous_school VARCHAR(255),
  level VARCHAR(255),
  start_date DATE,
  end_date DATE,
  amount_paid DECIMAL(10,2),
  status ENUM('Pending', 'Accepted', 'Rejected') DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);



    `;

    db.query(sql)
    .then(() => {
      console.log('✅ student form table created or already exists');
    })
    .catch((err) => {
      console.error('❌ Failed to create student form table:', err.message);
    });
};
