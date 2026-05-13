use mongodb::bson::oid::ObjectId;
use serde::{Deserialize, Serialize};

#[derive(Clone, Serialize, Deserialize)]
pub struct User{
    pub _id: ObjectId,
    pub user_id: String,
    pub email: String,
    pub hash: String,
    pub profile: UserProfile,
    pub role: UserRole    
}

#[derive(Clone, Serialize, Deserialize)]
pub struct UserProfile{
    pub first_name: Option<String>,
    pub last_name: Option<String>,
    pub middle_name: Option<String>,
}

#[derive(Clone, Serialize, Deserialize)]
pub enum UserRole{
    USER,
    ADVISOR,
    ADMIN
}

#[derive(Clone, Serialize, Deserialize)]
pub struct Sessions{
    pub _id: ObjectId,
    pub user_id: String,
    pub expires_at: String,
    pub refresh_token_hash: String,
    pub is_active: bool
}