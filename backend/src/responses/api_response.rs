use axum::{Json, response::IntoResponse};
use mongodb::bson::Bson;
use reqwest::StatusCode;
use serde_json::{Value, json};
use crate::{handlers::query::SparqlResponse, models::{Course, DegreeProgram, Enrollment, Student}};

pub enum ApiResponse{
    OK,
    Created,
    Error(String),
    DegreeProgramData(Vec<DegreeProgram>),
    EnrollMentData(Vec<Enrollment>),
    StudentData(Vec<Student>),
    CourseData(Vec<Course>),
    Course(Course),
    DegreeProgram(DegreeProgram),
    Enrollment(Enrollment),
    Student(Student),
    Data(String,Bson)
}

impl IntoResponse for  ApiResponse{
    fn into_response(self) -> axum::response::Response {
        match self {
            ApiResponse::OK => StatusCode::OK.into_response(),
            ApiResponse::Created => StatusCode::CREATED.into_response(),
            
            ApiResponse::StudentData(students) => (StatusCode::OK,Json(students)).into_response(),
            ApiResponse::CourseData(courses) => (StatusCode::OK,Json(courses)).into_response(),
            ApiResponse::DegreeProgramData(degree_programs) => (StatusCode::OK,Json(degree_programs)).into_response(),
            ApiResponse::EnrollMentData(enrollments) => (StatusCode::OK,Json(enrollments)).into_response(),
            
            ApiResponse::DegreeProgram(degree_program) => (StatusCode::OK,Json(degree_program)).into_response(),
            ApiResponse::Enrollment(enrollment) => (StatusCode::OK,Json(enrollment)).into_response(),
            ApiResponse::Student(student) => (StatusCode::OK,Json(student)).into_response(),
            ApiResponse::Course(course) => (StatusCode::OK,Json(course)).into_response(),
            
            ApiResponse::Error(msg) => (StatusCode::INTERNAL_SERVER_ERROR,msg).into_response(),
            ApiResponse::Data(sparql,bson) => (StatusCode::OK,Json(json!({"Sparql_response":sparql,"Bson":bson}))).into_response(),
        }
    }
}