use mongodb::{Client, Collection, error::Error, results::InsertOneResult};

use crate::models::{CreateStudentRequest, Student};

#[derive(Clone)]
pub struct MongoDBConnection{
    pub students:mongodb::Collection<super::Student>,
    pub courses: mongodb::Collection<super::Course>,
    pub programs: mongodb::Collection<super::DegreeProgram>,
    pub enrollments: mongodb::Collection<super::Enrollment>
}

impl MongoDBConnection{

    pub async fn init() -> Self{
        let uri = match std::env::var("MONGO_URI") {
            Ok(v) => v.to_string(),
            Err(_) => "mongodb://192.168.56.1:27017/?directConnection=true".to_string()
        };

        let client = Client::with_uri_str(uri).await.unwrap();
        let db = client.database("colcomp");

        let students: Collection<super::Student> = db.collection("students");
        let courses: Collection<super::Course> = db.collection("courses");
        let programs: Collection<super::DegreeProgram> = db.collection("programs");
        let enrollments: Collection<super::Enrollment> = db.collection("enrollments");

        Self{
            students,
            courses,
            programs,
            enrollments
        }
    }

    pub async fn create_student(&self, student:Student) -> Result<InsertOneResult, Error>{

        let result = self
            .students
            .insert_one(student)
            .await
            .ok()
            .expect("Error creating student");

        Ok(result)
    }
}
