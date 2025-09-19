// Data Source: Array of all student records with new attributes
const students = [
    { id: 101, name: 'Srinivas Rao', gpa: 3.8, attendance: 92, section: 'A', enrolled: true },
    { id: 102, name: 'Meena Kumari', gpa: 3.1, attendance: 78, section: 'B', enrolled: false },
    { id: 103, name: 'Gopal Reddy', gpa: 4.0, attendance: 99, section: 'A', enrolled: true },
    { id: 104, name: 'Lakshmi Devi', gpa: 3.5, attendance: 85, section: 'C', enrolled: false },
    { id: 105, name: 'Arjun Venkatesh', gpa: 3.9, attendance: 95, section: 'A', enrolled: true },
    { id: 106, name: 'Deepika Mohan', gpa: 2.9, attendance: 72, section: 'B', enrolled: false },
    { id: 107, name: 'Rahul Chandra', gpa: 3.7, attendance: 90, section: 'C', enrolled: true },
    { id: 108, name: 'Nisha Sharma', gpa: 3.2, attendance: 81, section: 'A', enrolled: false },
    { id: 109, name: 'Venkata Ramana', gpa: 3.6, attendance: 88, section: 'B', enrolled: true },
    { id: 110, name: 'Sujatha Reddy', gpa: 2.8, attendance: 65, section: 'C', enrolled: false },
    { id: 111, name: 'Krishna Murthy', gpa: 4.0, attendance: 98, section: 'A', enrolled: true },
    { id: 112, name: 'Bhavana Krishna', gpa: 3.4, attendance: 83, section: 'B', enrolled: false },
    { id: 113, name: 'Pavan Kumar', gpa: 3.8, attendance: 94, section: 'C', enrolled: true },
    { id: 114, name: 'Sravani Rao', gpa: 3.0, attendance: 75, section: 'A', enrolled: false },
    { id: 115, name: 'Suresh Kumar', gpa: 3.9, attendance: 91, section: 'B', enrolled: true },
    { id: 116, name: 'Anitha Reddy', gpa: 3.1, attendance: 77, section: 'C', enrolled: false },
    { id: 117, name: 'Rajesh Naidu', gpa: 3.7, attendance: 89, section: 'A', enrolled: true },
    { id: 118, name: 'Sandhya Rani', gpa: 2.9, attendance: 68, section: 'B', enrolled: false },
    { id: 119, name: 'Chaitanya', gpa: 3.6, attendance: 86, section: 'C', enrolled: true },
    { id: 120, name: 'Nagaraju', gpa: 3.3, attendance: 82, section: 'A', enrolled: false },
    { id: 121, name: 'Sai Karthik', gpa: 4.0, attendance: 97, section: 'B', enrolled: true },
    { id: 122, name: 'Ramya Sree', gpa: 3.2, attendance: 79, section: 'C', enrolled: false },
    { id: 123, name: 'Vamsi Krishna', gpa: 3.5, attendance: 84, section: 'A', enrolled: true },
    { id: 124, name: 'Swapna Rao', gpa: 2.7, attendance: 62, section: 'B', enrolled: false },
    { id: 125, name: 'Mahesh Babu', gpa: 3.8, attendance: 93, section: 'C', enrolled: true },
    { id: 126, name: 'Geetha Priya', gpa: 3.0, attendance: 76, section: 'A', enrolled: false },
    { id: 127, name: 'Akash Reddy', gpa: 3.9, attendance: 96, section: 'B', enrolled: true },
    { id: 128, name: 'Nandini Das', gpa: 3.1, attendance: 74, section: 'C', enrolled: false },
    { id: 129, name: 'Vikas Kumar', gpa: 3.7, attendance: 87, section: 'A', enrolled: true },
    { id: 130, name: 'Sowmya Sharma', gpa: 2.9, attendance: 69, section: 'B', enrolled: false }
];

// DOM elements
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const statusMessage = document.getElementById('statusMessage');
const rosterBody = document.getElementById('rosterBody');

// Timeout variable to control message display
let messageTimeout;

/**
 * Renders the student roster table.
 */
const renderRoster = () => {
    rosterBody.innerHTML = ''; // Clear existing table rows
    students.forEach(student => {
        // Using object destructuring for all properties
        const { id, name, section, gpa, attendance, enrolled } = student;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${id}</td>
            <td>${name}</td>
            <td>${section}</td>
            <td>${gpa.toFixed(2)}</td>
            <td>${attendance}%</td>
            <td>${enrolled ? 'Enrolled' : 'Not Enrolled'}</td>
        `;
        rosterBody.appendChild(row);
    });
};

/**
 * Displays a temporary status message on the page.
 * @param {string} message The message to display.
 * @param {string} type The type of message ('success' or 'error') for styling.
 */
const displayMessage = (message, type) => {
    clearTimeout(messageTimeout);
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;
    statusMessage.style.display = 'block';

    messageTimeout = setTimeout(() => {
        statusMessage.style.display = 'none';
    }, 3000);
};

// Event listener for the search button click
searchButton.addEventListener('click', () => {
    const query = searchInput.value.trim();

    if (query === '') {
        displayMessage('Please enter a student ID or name.', 'error');
        return;
    }

    const findStudent = (students, query) => {
        return students.find(student => {
            const { id, name } = student;
            const lowerCaseQuery = query.toLowerCase();
            return id.toString() === lowerCaseQuery || name.toLowerCase().includes(lowerCaseQuery);
        });
    };

    const foundStudent = findStudent(students, query);

    if (foundStudent) {
        const { name, enrolled } = foundStudent;
        if (enrolled) {
            displayMessage(`${name} is Enrolled.`, 'success');
        } else {
            displayMessage(`${name} is Not Enrolled.`, 'error');
        }
    } else {
        displayMessage(`Student with ID or Name '${query}' was not found.`, 'error');
    }
});

// Initial call to render the student roster when the page loads
document.addEventListener('DOMContentLoaded', renderRoster);