const express = require('express');
const { v4: uuid } = require('uuid');
const PORT = 3000;
const fs = require('fs');

let studentDB = require('./studentDB.json');

const app = express();
app.use(express.json());

const writeToDB = (content) => {
    fs.writeFileSync('./studentDB.json', JSON.stringify(content, null, 2), 'utf-8');
};

app.get('/', (req, res) => {
    res.send('Welcome to Festac hub');
});

app.post('/create-student', (req, res) => {
    const { name, isMarried, role, gender, age } = req.body;
    const student = {
        id: uuid(),
        name,
        role,
        gender,
        age,
        isMarried
    };
    studentDB.push(student);
    writeToDB(studentDB);
    res.status(201).json({
        message: "Student created successfully",
        data: student
    });
});

app.get('/students', (req, res) => {
    if (studentDB.length > 0) {
        res.status(200).json({
            message: 'All students in the database',
            data: studentDB
        });
    } else {
        res.status(200).json({
            message: 'No student available'
        });
    }
});

app.get('/student/:studentId', (req, res) => {
    const studentId = req.params.studentId;
    const student = studentDB.find(student => student.id === studentId);
    if (!student) {
        res.status(404).json({
            message: 'Student not found'
        });
    } else {
        res.status(200).json({
            message: 'Student found',
            data: student
        });
    }
});

app.put('/student/:studentId', (req, res) => {
    const studentId = req.params.studentId;
    const index = studentDB.findIndex(student => student.id === studentId);

    if (index === -1) {
        return res.status(404).json({ message: 'Student not found' });
    }

    const updatedStudent = {
        ...studentDB[index],
        ...req.body
    };

    studentDB[index] = updatedStudent;
    writeToDB(studentDB);

    res.status(200).json({
        message: 'Student updated successfully',
        data: updatedStudent
    });
});

app.delete('/student/:studentId', (req, res) => {
    const studentId = req.params.studentId;
    const index = studentDB.findIndex(student => student.id === studentId);

    if (index === -1) {
        return res.status(404).json({ message: 'Student not found' });
    }

    const removedStudent = studentDB.splice(index, 1)[0];
    writeToDB(studentDB);

    res.status(200).json({
        message: 'Student deleted successfully',
        data: removedStudent
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on PORT: ${PORT}`);
});
