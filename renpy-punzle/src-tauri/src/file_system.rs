use anyhow::{Context, Result};
use serde::{Deserialize, Serialize};
use std::path::Path;
use tokio::fs;

#[derive(Debug, Serialize, Deserialize)]
pub struct FileInfo {
    pub name: String,
    pub path: String,
    pub is_dir: bool,
    pub size: u64,
    pub extension: Option<String>,
}

pub async fn read_file(path: &str) -> Result<String> {
    fs::read_to_string(path)
        .await
        .with_context(|| format!("Failed to read file: {}", path))
}

pub async fn write_file(path: &str, content: &str) -> Result<()> {
    if let Some(parent) = Path::new(path).parent() {
        fs::create_dir_all(parent)
            .await
            .with_context(|| format!("Failed to create parent directories for: {}", path))?;
    }
    fs::write(path, content)
        .await
        .with_context(|| format!("Failed to write file: {}", path))
}

pub async fn list_directory(path: &str) -> Result<Vec<FileInfo>> {
    let mut entries = fs::read_dir(path)
        .await
        .with_context(|| format!("Failed to read directory: {}", path))?;

    let mut files = Vec::new();

    while let Some(entry) = entries.next_entry().await? {
        let metadata = entry.metadata().await?;
        let file_path = entry.path();
        let name = entry.file_name().to_string_lossy().to_string();
        let extension = file_path
            .extension()
            .map(|e| e.to_string_lossy().to_string());

        files.push(FileInfo {
            name,
            path: file_path.to_string_lossy().to_string(),
            is_dir: metadata.is_dir(),
            size: metadata.len(),
            extension,
        });
    }

    files.sort_by(|a, b| {
        b.is_dir
            .cmp(&a.is_dir)
            .then(a.name.to_lowercase().cmp(&b.name.to_lowercase()))
    });

    Ok(files)
}

pub async fn delete_path(path: &str) -> Result<()> {
    let p = Path::new(path);
    if p.is_dir() {
        fs::remove_dir_all(path)
            .await
            .with_context(|| format!("Failed to delete directory: {}", path))
    } else {
        fs::remove_file(path)
            .await
            .with_context(|| format!("Failed to delete file: {}", path))
    }
}
