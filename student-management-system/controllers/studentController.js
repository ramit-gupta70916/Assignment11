import Student from "../models/Student.js";

export const getStudents = async (req, res) => {

    const search = req.query.search || "";

    const students = await Student.find({
        $or: [
            { name: { $regex: search, $options: "i" } },
            { course: { $regex: search, $options: "i" } },
            { city: { $regex: search, $options: "i" } }
        ]
    });

    res.render("index", { students, search });
};

export const showAddForm = (req, res) => {
    res.render("addStudent");
};

export const addStudent = async (req, res) => {

    try {

        const { name, rollno, course, age, email, city } = req.body;

        const student = new Student({
            name,
            rollno,
            course,
            age,
            email,
            city
        });

        await student.save();

        res.redirect("/students");

    } catch (error) {
        res.send(error.message);
    }
};

export const viewStudent = async (req, res) => {

    const student = await Student.findById(req.params.id);

    res.render("viewStudent", { student });
};

export const showEditForm = async (req, res) => {

    const student = await Student.findById(req.params.id);

    res.render("editStudent", { student });
};

export const updateStudent = async (req, res) => {

    await Student.findByIdAndUpdate(req.params.id, req.body);

    res.redirect("/students");
};

export const deleteStudent = async (req, res) => {

    await Student.findByIdAndDelete(req.params.id);

    res.redirect("/students");
};