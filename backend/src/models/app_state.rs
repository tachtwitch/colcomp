use axum::extract::FromRef;

use crate::models::mongodb::MongoDBConnection;

#[derive(Clone)]
pub struct ApiState{
    pub client: reqwest::Client,
    pub database_collections: MongoDBConnection
}

#[derive(Clone)]
pub struct AdminState{
    //pub admin_key: String
}

#[derive(Clone)]
pub struct AppState{
    pub api_state: ApiState,
    pub admin_state: AdminState
}

impl FromRef<AppState> for ApiState{
    fn from_ref(app_state: &AppState) -> ApiState{
        app_state.api_state.clone()
    }
}

impl FromRef<AppState> for AdminState{
    fn from_ref(app_state: &AppState) -> AdminState{
        app_state.admin_state.clone()
    }
}