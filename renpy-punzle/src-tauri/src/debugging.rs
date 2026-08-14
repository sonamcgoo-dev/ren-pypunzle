use anyhow::{Context, Result};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::path::PathBuf;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Breakpoint {
    pub id: String,
    pub file_path: String,
    pub line: usize,
    pub enabled: bool,
    pub condition: Option<String>,
    pub hit_count: usize,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DebugSession {
    pub id: String,
    pub project_path: String,
    pub breakpoints: Vec<Breakpoint>,
    pub current_line: Option<usize>,
    pub current_file: Option<String>,
    pub variables: HashMap<String, DebugVariable>,
    pub call_stack: Vec<StackFrame>,
    pub status: DebugStatus,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum DebugStatus {
    Running,
    Paused,
    Stopped,
    Error(String),
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DebugVariable {
    pub name: String,
    pub value: String,
    pub type_name: String,
    pub scope: VariableScope,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub enum VariableScope {
    Local,
    Global,
    Store,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StackFrame {
    pub file: String,
    pub line: usize,
    pub function: String,
}

pub struct Debugger {
    session: Option<DebugSession>,
}

impl Debugger {
    pub fn new() -> Self {
        Self { session: None }
    }

    pub fn start_session(&mut self, project_path: String) -> Result<String> {
        let session_id = uuid::Uuid::new_v4().to_string();
        
        self.session = Some(DebugSession {
            id: session_id.clone(),
            project_path,
            breakpoints: Vec::new(),
            current_line: None,
            current_file: None,
            variables: HashMap::new(),
            call_stack: Vec::new(),
            status: DebugStatus::Running,
        });

        Ok(session_id)
    }

    pub fn stop_session(&mut self) -> Result<()> {
        self.session = None;
        Ok(())
    }

    pub fn add_breakpoint(&mut self, file_path: String, line: usize, condition: Option<String>) -> Result<String> {
        if let Some(session) = &mut self.session {
            let breakpoint = Breakpoint {
                id: uuid::Uuid::new_v4().to_string(),
                file_path,
                line,
                enabled: true,
                condition,
                hit_count: 0,
            };
            session.breakpoints.push(breakpoint);
            Ok(session.breakpoints.last().unwrap().id.clone())
        } else {
            Err(anyhow::anyhow!("No active debug session"))
        }
    }

    pub fn remove_breakpoint(&mut self, breakpoint_id: String) -> Result<()> {
        if let Some(session) = &mut self.session {
            session.breakpoints.retain(|b| b.id != breakpoint_id);
            Ok(())
        } else {
            Err(anyhow::anyhow!("No active debug session"))
        }
    }

    pub fn toggle_breakpoint(&mut self, breakpoint_id: String) -> Result<bool> {
        if let Some(session) = &mut self.session {
            if let Some(breakpoint) = session.breakpoints.iter_mut().find(|b| b.id == breakpoint_id) {
                breakpoint.enabled = !breakpoint.enabled;
                Ok(breakpoint.enabled)
            } else {
                Err(anyhow::anyhow!("Breakpoint not found"))
            }
        } else {
            Err(anyhow::anyhow!("No active debug session"))
        }
    }

    pub fn get_breakpoints(&self) -> Result<Vec<Breakpoint>> {
        if let Some(session) = &self.session {
            Ok(session.breakpoints.clone())
        } else {
            Err(anyhow::anyhow!("No active debug session"))
        }
    }

    pub fn step_over(&mut self) -> Result<()> {
        if let Some(session) = &mut self.session {
            // In a real implementation, this would interact with the Ren'Py engine
            session.status = DebugStatus::Running;
            Ok(())
        } else {
            Err(anyhow::anyhow!("No active debug session"))
        }
    }

    pub fn step_into(&mut self) -> Result<()> {
        if let Some(session) = &mut self.session {
            session.status = DebugStatus::Running;
            Ok(())
        } else {
            Err(anyhow::anyhow!("No active debug session"))
        }
    }

    pub fn step_out(&mut self) -> Result<()> {
        if let Some(session) = &mut self.session {
            session.status = DebugStatus::Running;
            Ok(())
        } else {
            Err(anyhow::anyhow!("No active debug session"))
        }
    }

    pub fn continue_execution(&mut self) -> Result<()> {
        if let Some(session) = &mut self.session {
            session.status = DebugStatus::Running;
            Ok(())
        } else {
            Err(anyhow::anyhow!("No active debug session"))
        }
    }

    pub fn pause(&mut self) -> Result<()> {
        if let Some(session) = &mut self.session {
            session.status = DebugStatus::Paused;
            Ok(())
        } else {
            Err(anyhow::anyhow!("No active debug session"))
        }
    }

    pub fn get_variables(&self) -> Result<HashMap<String, DebugVariable>> {
        if let Some(session) = &self.session {
            Ok(session.variables.clone())
        } else {
            Err(anyhow::anyhow!("No active debug session"))
        }
    }

    pub fn set_variable(&mut self, name: String, value: String) -> Result<()> {
        if let Some(session) = &mut self.session {
            // In a real implementation, this would set the variable in the Ren'Py store
            session.variables.insert(name.clone(), DebugVariable {
                name: name.clone(),
                value,
                type_name: "string".to_string(),
                scope: VariableScope::Store,
            });
            Ok(())
        } else {
            Err(anyhow::anyhow!("No active debug session"))
        }
    }

    pub fn get_call_stack(&self) -> Result<Vec<StackFrame>> {
        if let Some(session) = &self.session {
            Ok(session.call_stack.clone())
        } else {
            Err(anyhow::anyhow!("No active debug session"))
        }
    }

    pub fn evaluate_expression(&self, expression: String) -> Result<String> {
        // In a real implementation, this would evaluate the expression in the Ren'Py context
        if let Some(_session) = &self.session {
            // Placeholder evaluation
            Ok(format!("Evaluated: {}", expression))
        } else {
            Err(anyhow::anyhow!("No active debug session"))
        }
    }

    pub fn get_session_status(&self) -> Result<DebugStatus> {
        if let Some(session) = &self.session {
            Ok(session.status.clone())
        } else {
            Err(anyhow::anyhow!("No active debug session"))
        }
    }

    pub fn check_breakpoint_hit(&mut self, file_path: &str, line: usize) -> bool {
        if let Some(session) = &mut self.session {
            for breakpoint in &session.breakpoints {
                if breakpoint.file_path == file_path && breakpoint.line == line && breakpoint.enabled {
                    // Check condition if present
                    if let Some(condition) = &breakpoint.condition {
                        // In a real implementation, evaluate the condition
                        // For now, always break on condition presence
                        return true;
                    }
                    return true;
                }
            }
        }
        false
    }
}

impl Default for Debugger {
    fn default() -> Self {
        Self::new()
    }
}
