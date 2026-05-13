use mongodb::bson::oid::ObjectId;
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct Student {
    pub id: String,
    pub student_uri: String,
    pub name: Option<String>,
    pub matric_number: Option<String>,
    pub program_id: Option<String>,
    pub department_id: Option<String>,
    pub current_gpa: Option<f64>,
    pub cumulative_current_gpa: Option<f64>,
    pub matriculation_date: Option<String>,
    pub expected_graduation_date: Option<String>,
    pub level: Option<String>
}

impl Student{

    pub fn from_create_student_request(create_student_request:&CreateStudentRequest) -> Self{
        Self {
            id: ObjectId::new().to_string(),
            student_uri: create_student_request.uri_name(),
            name:Some(create_student_request.get_name()),
            matric_number: Some(create_student_request.get_matric()),
            program_id: Some(create_student_request.get_program()),
            department_id: Some(create_student_request.get_department()),
            current_gpa: Some(create_student_request.get_gpa()),
            cumulative_current_gpa: Some(create_student_request.get_cgpa()),
            matriculation_date: Some(create_student_request.get_matriculation_date()),
            expected_graduation_date: Some(create_student_request.get_graduation_date()),
            level: Some(create_student_request.get_level()) 
        }
    }
}

#[derive(Debug, Serialize, Deserialize)]
pub struct CreateStudentRequest {
    pub first_name: Option<String>,
    pub last_name: Option<String>,
    pub middle_name: Option<String>,
    pub matric_number: Option<String>,
    pub program_id: Option<String>,
    pub department_id: Option<String>,
    pub current_gpa: Option<f64>,
    pub cumulative_current_gpa: Option<f64>,
    pub matriculation_date: Option<String>,
    pub expected_graduation_date: Option<String>,
    pub level: Option<String>
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct UpdateStudentRequest {
    pub program_id: Option<String>,
    pub current_gpa: Option<f64>,
    pub cumulative_current_gpa: Option<f64>,
    pub current_total_units: Option<u32>,
    pub matriculation_date: Option<String>,
    pub expected_graduation_term: Option<String>,
    pub level: Option<String>
}

impl CreateStudentRequest{
    pub fn uri_name(&self) -> String{
        format!("{}_{}",self.first_name.as_ref().expect("first name is required"),self.last_name.as_ref().expect("last name is required"))
    }
    pub fn get_name(&self) -> String{
            format!("{} {} {}",self.first_name.as_ref().expect("first name is required"),self.middle_name.as_ref().expect("middle name is required"),self.last_name.as_ref().expect("last name is required"))
    }
    pub fn get_program(&self) -> String{
        if let Some(program) = &self.program_id{
            program.to_string()
        }else{
            panic!("Program is required")
        }
    }
    pub fn get_matric(&self) -> String{
        if let Some(matric) = &self.matric_number{
            matric.to_string()
        }else{
            panic!("Matric number is required")
        }
    }
    pub fn get_department(&self) -> String{
        if let Some(department) = &self.department_id{
            department.to_string()
        }else{
            panic!("Department is required")
        }
    }
    pub fn get_gpa(&self)-> f64{
        (&self.current_gpa).unwrap_or_default()
    }
    pub fn get_cgpa(&self)-> f64{
        (&self.cumulative_current_gpa).unwrap_or_default()
    }
    pub fn get_level(&self)-> String{
        if let Some(level) = &self.level{
            level.to_string()
        }else{
            String::from("100")
        }
    }
    pub fn get_matriculation_date(&self) -> String{
        self.matriculation_date.clone().unwrap_or_default()
    }
    pub fn get_graduation_date(&self) -> String{
        self.expected_graduation_date.clone().unwrap_or_default()
    }
}