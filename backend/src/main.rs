mod routes;
mod handlers;
mod models;
mod services;
mod responses;

use listenfd::ListenFd;
use mongodb::{Client, bson::doc, options::{ClientOptions, ServerApi, ServerApiVersion}};
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};
use std::{net::SocketAddr, sync::Arc};
use axum::Router;
use tokio::net::TcpListener;
use crate::{models::{app_state::{AdminState, ApiState, AppState}, mongodb::MongoDBConnection}, routes::route::get_routes};

#[tokio::main]
async fn main() -> anyhow::Result<()> {

    
    tracing_subscriber::registry()
    .with(
        tracing_subscriber::EnvFilter::new(
            std::env::var("RUST_LOG").unwrap_or_else(|_|
                "info".into()),
            ))
            .with(tracing_subscriber::fmt::layer())
            .init();

    dotenvy::dotenv().ok();

    let uri = std::env::var("MONGO_URI")?;
    
    let http_client = reqwest::Client::new();
    let mongodb_conn = MongoDBConnection::init().await;

    let shared_state = AppState{
        api_state: ApiState{
            client: http_client,
            database_collections: mongodb_conn
        },
        admin_state: AdminState{ } 
    };
    
    let router = Router::new().nest("/api", get_routes(shared_state));
    
    let address = SocketAddr::from(([127,0,0,1],8080));
    
    tracing::info!("Starting COLCOM server on {}", address);

    let listener = TcpListener::bind(address).await?;
    axum::serve(listener,router.into_make_service()).await?;
    
    
    Ok(())
}
