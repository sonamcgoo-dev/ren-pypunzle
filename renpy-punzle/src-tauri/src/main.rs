#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod ai;
mod renpy;
mod project;
mod assets;
mod file_system;
mod linting;
mod debugging;

use std::path::PathBuf;
use tauri::Manager;
use file_system::FileInfo;
use linting::{LintIssue, RenPyLinter};
use debugging::{Debugger, Breakpoint, DebugSession};

#[derive(Debug, serde::Serialize, serde::Deserialize)]
struct ProjectInfo {
    name: String,
    path: PathBuf,
    created_at: String,
}

#[derive(Debug, serde::Serialize, serde::Deserialize)]
struct GameState {
    current_scene: String,
    characters: Vec<CharacterInfo>,
    assets: Vec<AssetInfo>,
}

#[derive(Debug, serde::Serialize, serde::Deserialize)]
struct CharacterInfo {
    id: String,
    name: String,
    description: String,
    personality: String,
    image_path: Option<String>,
}

#[derive(Debug, serde::Serialize, serde::Deserialize)]
struct AssetInfo {
    id: String,
    name: String,
    asset_type: String,
    path: String,
    metadata: serde_json::Value,
}

#[tauri::command]
async fn create_project(name: String, base_path: String) -> Result<ProjectInfo, String> {
    project::create_project(&name, &base_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
async fn generate_script(prompt: String, project_path: String) -> Result<String, String> {
    renpy::generate_script(&prompt, &project_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
async fn generate_character(
    description: String,
    project_path: String,
) -> Result<CharacterInfo, String> {
    ai::generate_character(&description, &project_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
async fn generate_image(
    prompt: String,
    image_type: String,
    project_path: String,
) -> Result<AssetInfo, String> {
    ai::generate_image(&prompt, &image_type, &project_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
async fn generate_audio(
    prompt: String,
    audio_type: String,
    project_path: String,
) -> Result<AssetInfo, String> {
    ai::generate_audio(&prompt, &audio_type, &project_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
async fn get_project_state(project_path: String) -> Result<GameState, String> {
    project::get_project_state(&project_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
async fn export_game(project_path: String, export_path: String) -> Result<String, String> {
    project::export_game(&project_path, &export_path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
async fn list_ai_models() -> Result<Vec<String>, String> {
    ai::list_available_models()
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
async fn test_ai_connection(model_name: String) -> Result<bool, String> {
    ai::test_connection(&model_name)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
async fn read_file(path: String) -> Result<String, String> {
    file_system::read_file(&path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
async fn write_file(path: String, content: String) -> Result<(), String> {
    file_system::write_file(&path, &content)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
async fn list_directory(path: String) -> Result<Vec<FileInfo>, String> {
    file_system::list_directory(&path)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
async fn delete_asset(project_path: String, asset_id: String) -> Result<(), String> {
    assets::delete_asset(&project_path, &asset_id)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
async fn lint_script(script_content: String) -> Result<Vec<LintIssue>, String> {
    let linter = RenPyLinter::new(script_content);
    linter.lint()
        .map_err(|e| e.to_string())
}

#[tauri::command]
async fn fix_lint_issues(script_content: String, issues: Vec<LintIssue>) -> Result<String, String> {
    let linter = RenPyLinter::new(script_content);
    linter.fix_issues(&issues)
        .map_err(|e| e.to_string())
}

// Global debugger instance (in production, this would be managed properly)
static mut DEBUGGER: Option<Debugger> = None;

#[tauri::command]
fn start_debug_session(project_path: String) -> Result<String, String> {
    unsafe {
        DEBUGGER = Some(Debugger::new());
        DEBUGGER.as_mut().unwrap()
            .start_session(project_path)
            .map_err(|e| e.to_string())
    }
}

#[tauri::command]
fn stop_debug_session() -> Result<(), String> {
    unsafe {
        if let Some(debugger) = &mut DEBUGGER {
            debugger.stop_session().map_err(|e| e.to_string())
        } else {
            Err("No active debug session".to_string())
        }
    }
}

#[tauri::command]
fn add_breakpoint(file_path: String, line: usize, condition: Option<String>) -> Result<String, String> {
    unsafe {
        if let Some(debugger) = &mut DEBUGGER {
            debugger.add_breakpoint(file_path, line, condition).map_err(|e| e.to_string())
        } else {
            Err("No active debug session".to_string())
        }
    }
}

#[tauri::command]
fn remove_breakpoint(breakpoint_id: String) -> Result<(), String> {
    unsafe {
        if let Some(debugger) = &mut DEBUGGER {
            debugger.remove_breakpoint(breakpoint_id).map_err(|e| e.to_string())
        } else {
            Err("No active debug session".to_string())
        }
    }
}

#[tauri::command]
fn toggle_breakpoint(breakpoint_id: String) -> Result<bool, String> {
    unsafe {
        if let Some(debugger) = &mut DEBUGGER {
            debugger.toggle_breakpoint(breakpoint_id).map_err(|e| e.to_string())
        } else {
            Err("No active debug session".to_string())
        }
    }
}

#[tauri::command]
fn get_breakpoints() -> Result<Vec<Breakpoint>, String> {
    unsafe {
        if let Some(debugger) = &DEBUGGER {
            debugger.get_breakpoints().map_err(|e| e.to_string())
        } else {
            Err("No active debug session".to_string())
        }
    }
}

#[tauri::command]
fn debug_step_over() -> Result<(), String> {
    unsafe {
        if let Some(debugger) = &mut DEBUGGER {
            debugger.step_over().map_err(|e| e.to_string())
        } else {
            Err("No active debug session".to_string())
        }
    }
}

#[tauri::command]
fn debug_step_into() -> Result<(), String> {
    unsafe {
        if let Some(debugger) = &mut DEBUGGER {
            debugger.step_into().map_err(|e| e.to_string())
        } else {
            Err("No active debug session".to_string())
        }
    }
}

#[tauri::command]
fn debug_step_out() -> Result<(), String> {
    unsafe {
        if let Some(debugger) = &mut DEBUGGER {
            debugger.step_out().map_err(|e| e.to_string())
        } else {
            Err("No active debug session".to_string())
        }
    }
}

#[tauri::command]
fn debug_continue() -> Result<(), String> {
    unsafe {
        if let Some(debugger) = &mut DEBUGGER {
            debugger.continue_execution().map_err(|e| e.to_string())
        } else {
            Err("No active debug session".to_string())
        }
    }
}

#[tauri::command]
fn debug_pause() -> Result<(), String> {
    unsafe {
        if let Some(debugger) = &mut DEBUGGER {
            debugger.pause().map_err(|e| e.to_string())
        } else {
            Err("No active debug session".to_string())
        }
    }
}

#[tauri::command]
fn get_debug_variables() -> Result<std::collections::HashMap<String, debugging::DebugVariable>, String> {
    unsafe {
        if let Some(debugger) = &DEBUGGER {
            debugger.get_variables().map_err(|e| e.to_string())
        } else {
            Err("No active debug session".to_string())
        }
    }
}

#[tauri::command]
fn set_debug_variable(name: String, value: String) -> Result<(), String> {
    unsafe {
        if let Some(debugger) = &mut DEBUGGER {
            debugger.set_variable(name, value).map_err(|e| e.to_string())
        } else {
            Err("No active debug session".to_string())
        }
    }
}

#[tauri::command]
fn evaluate_debug_expression(expression: String) -> Result<String, String> {
    unsafe {
        if let Some(debugger) = &DEBUGGER {
            debugger.evaluate_expression(expression).map_err(|e| e.to_string())
        } else {
            Err("No active debug session".to_string())
        }
    }
}

fn main() {
    tauri::Builder::default()
        .setup(|app| {
            // Initialize any global state here
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            create_project,
            generate_script,
            generate_character,
            generate_image,
            generate_audio,
            get_project_state,
            export_game,
            list_ai_models,
            test_ai_connection,
            read_file,
            write_file,
            list_directory,
            delete_asset,
            lint_script,
            fix_lint_issues,
            start_debug_session,
            stop_debug_session,
            add_breakpoint,
            remove_breakpoint,
            toggle_breakpoint,
            get_breakpoints,
            debug_step_over,
            debug_step_into,
            debug_step_out,
            debug_continue,
            debug_pause,
            get_debug_variables,
            set_debug_variable,
            evaluate_debug_expression
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
