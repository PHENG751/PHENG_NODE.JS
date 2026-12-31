const Listproduct = require("../MODEL/studentModule");

// 1.Create getAllstudent()-> Status 200 -> Success
const getaAllStudent=(rep,res)=>{
    return res.status(200).json({
        status:200,
        message: "Get all students successfully",
        data: Listproduct
    });
};

// 2.Create CreateStudent()->Post(Status 201 ) -> created
const createStudent=(req,res)=>{
    const {studentid,studentname,age,gender,subject,payment}=req.body;    
    const newStudent={
        studentid:Listproduct.length+1,
        studentname:studentname,
        age:age,
        gender:gender,
        subject:subject,
        payment:payment
       
    };
    Listproduct.push(newStudent);
    return res.status(201).json({
        status:201,
        message: "Student created successfully",
        data: newStudent
    });
};
//3.Create getstudent() => (status: 400,404,266)
const getStudentByID=(req,res)=>{
    
    const id= Number(req.params.id)
    //A.set status code 400 => bad request
    if(!Number.isInteger(id) || id<0){
        return res.status(400).json({
            status: 400,
            message: "studentID must be a positive integer , Not string or negative number"
        });
    }
    const Findstudent = Listproduct.find(
        s => s.studentid === id
    );

    //B.set status code 404 => Not found
    if(!Findstudent){
        return res.status(404).json({
            status: 404,
            message: "Student not found! , please check the studentID and try again"
        });
    }

    //C.set status code 200 => Get to successfully
    return res.status(200).json({
        status: 200,
        message: "Student found successfully",
        data: Findstudent
    });
};

module.exports={
    getaAllStudent,
    createStudent,
    getStudentByID
}