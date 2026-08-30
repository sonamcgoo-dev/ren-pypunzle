use anyhow::{Context, Result};
use chrono::Utc;
use serde::{Deserialize, Serialize};
use std::path::{Path, PathBuf};
use tokio::fs;

#[derive(Debug, Serialize, Deserialize)]
pub struct ProjectInfo {
    pub name: String,
    pub path: PathBuf,
    pub created_at: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct GameState {
    pub current_scene: String,
    pub characters: Vec<CharacterInfo>,
    pub assets: Vec<AssetInfo>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct CharacterInfo {
    pub id: String,
    pub name: String,
    pub description: String,
    pub personality: String,
    pub image_path: Option<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct AssetInfo {
    pub id: String,
    pub name: String,
    pub asset_type: String,
    pub path: String,
    pub metadata: serde_json::Value,
}

const PROJECT_MANIFEST: &str = "project.json";
const GAME_DIR: &str = "game";
const IMAGES_DIR: &str = "images";
const AUDIO_DIR: &str = "audio";

pub async fn create_project(name: &str, base_path: &str) -> Result<ProjectInfo> {
    let project_dir = Path::new(base_path).join(name);

    // Create project directory structure
    for sub in &[
        GAME_DIR,
        &format!("{}/{}", GAME_DIR, IMAGES_DIR),
        &format!("{}/{}", GAME_DIR, AUDIO_DIR),
        "exports",
    ] {
        fs::create_dir_all(project_dir.join(sub))
            .await
            .with_context(|| format!("Failed to create directory: {}", sub))?;
    }

    // Write a starter script.rpy
    let starter_script = format!(
        r#"# {name} - created by Ren'PyPunzle

define e = Character("Eileen", color="#c8ffc8")

label start:
    e "Welcome to {name}!"
    return
"#
    );
    fs::write(project_dir.join(GAME_DIR).join("script.rpy"), starter_script)
        .await
        .context("Failed to write starter script")?;

    let now = chrono::Utc::now().to_rfc3339();

    let project = ProjectInfo {
        name: name.to_string(),
        path: project_dir.clone(),
        created_at: now.clone(),
    };

    // Persist manifest
    let manifest = serde_json::json!({
        "name": project.name,
        "created_at": now,
        "version": "0.1.0"
    });
    fs::write(
        project_dir.join(PROJECT_MANIFEST),
        serde_json::to_string_pretty(&manifest)?,
    )
    .await
    .context("Failed to write project manifest")?;

    Ok(project)
}

pub async fn get_project_state(project_path: &str) -> Result<GameState> {
    let manifest_path = Path::new(project_path).join(PROJECT_MANIFEST);

    // Read characters list if it exists
    let chars_path = Path::new(project_path).join("characters.json");
    let characters: Vec<CharacterInfo> = if chars_path.exists() {
        let data = fs::read_to_string(&chars_path).await?;
        serde_json::from_str(&data).unwrap_or_default()
    } else {
        Vec::new()
    };

    // Read assets list if it exists
    let assets_path = Path::new(project_path).join("assets.json");
    let assets: Vec<AssetInfo> = if assets_path.exists() {
        let data = fs::read_to_string(&assets_path).await?;
        serde_json::from_str(&data).unwrap_or_default()
    } else {
        Vec::new()
    };

    let _ = manifest_path; // may be used for scene tracking in future
    Ok(GameState {
        current_scene: "start".to_string(),
        characters,
        assets,
    })
}

pub async fn export_game(project_path: &str, export_path: &str) -> Result<String> {
    let src = Path::new(project_path).join(GAME_DIR);
    let dst = Path::new(export_path);

    fs::create_dir_all(dst)
        .await
        .context("Failed to create export directory")?;

    copy_dir_recursive(&src, dst).await?;

    Ok(export_path.to_string())
}

// Recursively copy a directory
async fn copy_dir_recursive(src: &Path, dst: &Path) -> Result<()> {
    let mut entries = fs::read_dir(src).await?;
    while let Some(entry) = entries.next_entry().await? {
        let ty = entry.file_type().await?;
        let dest_path = dst.join(entry.file_name());
        if ty.is_dir() {
            fs::create_dir_all(&dest_path).await?;
            Box::pin(copy_dir_recursive(&entry.path(), &dest_path)).await?;
        } else {
            fs::copy(entry.path(), &dest_path).await?;
        }
    }
    Ok(())
}
