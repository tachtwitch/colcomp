use mongodb::bson::oid::ObjectId;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Enrollment {
    pub id: String,
    pub enrollment_uri: String,
    pub student_id: String,
    pub course_id: String,
    pub term_id: String,
    //pub status: EnrollmentStatus,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum EnrollmentStatus {
    Enrolled,
    Completed,
    Dropped,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CreateEnrollmentRequest {
    pub student_id: String,
    pub course_id: String,
    pub term_id: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct UpdateEnrollmentRequest {
    pub status: Option<EnrollmentStatus>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Plan{
    pub _id: ObjectId,
    pub semester: String,
    pub courses: Vec<String>,
    pub total_units: u32,
    pub created_at: String,
    pub updated_at: String,
}