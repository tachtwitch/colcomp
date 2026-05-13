use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Course {
    pub id: String,
    pub uri: Option<String>,
    pub course_code: Option<String>,
    pub title: Option<String>,
    pub credit_value: Option<u32>,
    pub offered_in_term: Option<String>,
    //pub prerequisites: Option<String>,
    pub description: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CreateCourseRequest {
    pub course_code: String,
    pub course_title: String,
    pub credit_value: u32,
    pub offered_in_term: Option<String>,
    pub prerequisites: Vec<String>,
    pub description: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct UpdateCourseRequest {
    pub title: Option<String>,
    pub credit_value: Option<u32>,
    pub offered_in_term: Option<String>,
    pub prerequisites: Option<Vec<String>>,
}
