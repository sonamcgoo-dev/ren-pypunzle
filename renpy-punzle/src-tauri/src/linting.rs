use anyhow::{Context, Result};
use regex::Regex;
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct LintIssue {
    pub line: usize,
    pub column: usize,
    pub severity: LintSeverity,
    pub message: String,
    pub rule_id: String,
    pub suggestion: Option<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub enum LintSeverity {
    Error,
    Warning,
    Info,
    Hint,
}

pub struct RenPyLinter {
    script_content: String,
}

impl RenPyLinter {
    pub fn new(script_content: String) -> Self {
        Self { script_content }
    }

    pub fn lint(&self) -> Result<Vec<LintIssue>> {
        let mut issues = Vec::new();

        // Check for required elements
        issues.extend(self.check_required_elements());
        
        // Check for syntax issues
        issues.extend(self.check_syntax());
        
        // Check for common errors
        issues.extend(self.check_common_errors());
        
        // Check for style issues
        issues.extend(self.check_style());
        
        // Check for character definitions
        issues.extend(self.check_characters());
        
        // Check for image declarations
        issues.extend(self.check_images());
        
        Ok(issues)
    }

    fn check_required_elements(&self) -> Vec<LintIssue> {
        let mut issues = Vec::new();

        // Check for start label
        if !self.script_content.contains("label start:") {
            issues.push(LintIssue {
                line: 0,
                column: 0,
                severity: LintSeverity::Error,
                message: "Missing required 'label start:'".to_string(),
                rule_id: "required-start-label".to_string(),
                suggestion: Some("Add 'label start:' to define the entry point of your game".to_string()),
            });
        }

        // Check for init block
        if !self.script_content.contains("init:") {
            issues.push(LintIssue {
                line: 0,
                column: 0,
                severity: LintSeverity::Warning,
                message: "No init block found".to_string(),
                rule_id: "missing-init-block".to_string(),
                suggestion: Some("Consider adding an init block for character and image definitions".to_string()),
            });
        }

        issues
    }

    fn check_syntax(&self) -> Vec<LintIssue> {
        let mut issues = Vec::new();
        let lines: Vec<&str> = self.script_content.lines().collect();

        for (line_num, line) in lines.iter().enumerate() {
            let line_content = line.trim();
            
            // Check for unmatched quotes
            let quote_count = line_content.matches('"').count();
            if quote_count % 2 != 0 {
                issues.push(LintIssue {
                    line: line_num + 1,
                    column: 0,
                    severity: LintSeverity::Error,
                    message: "Unmatched quotes in line".to_string(),
                    rule_id: "unmatched-quotes".to_string(),
                    suggestion: Some("Ensure all strings have matching opening and closing quotes".to_string()),
                });
            }

            // Check for invalid indentation (should be multiples of 4 spaces)
            let leading_spaces = line.len() - line.trim_start().len();
            if leading_spaces % 4 != 0 && !line_content.is_empty() && !line_content.starts_with('#') {
                issues.push(LintIssue {
                    line: line_num + 1,
                    column: leading_spaces,
                    severity: LintSeverity::Warning,
                    message: "Indentation should be multiples of 4 spaces".to_string(),
                    rule_id: "indentation".to_string(),
                    suggestion: Some("Use 4 spaces for each indentation level".to_string()),
                });
            }
        }

        issues
    }

    fn check_common_errors(&self) -> Vec<LintIssue> {
        let mut issues = Vec::new();
        let lines: Vec<&str> = self.script_content.lines().collect();

        for (line_num, line) in lines.iter().enumerate() {
            let line_content = line.trim();

            // Check for undefined labels in jump statements
            if line_content.starts_with("jump ") {
                let label_name = line_content.strip_prefix("jump ")
                    .map(|s| s.split_whitespace().next().unwrap_or(""))
                    .unwrap_or("");
                
                if !self.script_content.contains(&format!("label {}:", label_name)) && !label_name.is_empty() {
                    issues.push(LintIssue {
                        line: line_num + 1,
                        column: 0,
                        severity: LintSeverity::Error,
                        message: format!("Jump to undefined label: {}", label_name),
                        rule_id: "undefined-label".to_string(),
                        suggestion: Some(format!("Define the label with 'label {}:'", label_name)),
                    });
                }
            }

            // Check for undefined labels in call statements
            if line_content.starts_with("call ") {
                let label_name = line_content.strip_prefix("call ")
                    .map(|s| s.split_whitespace().next().unwrap_or(""))
                    .unwrap_or("");
                
                if !self.script_content.contains(&format!("label {}:", label_name)) && !label_name.is_empty() {
                    issues.push(LintIssue {
                        line: line_num + 1,
                        column: 0,
                        severity: LintSeverity::Warning,
                        message: format!("Call to undefined label: {}", label_name),
                        rule_id: "undefined-label-call".to_string(),
                        suggestion: Some(format!("Define the label with 'label {}:'", label_name)),
                    });
                }
            }

            // Check for missing return after call
            if line_content.starts_with("call ") {
                // Check if there's a return statement after this call
                let remaining_lines = &lines[line_num + 1..];
                let has_return = remaining_lines.iter().any(|l| {
                    let trimmed = l.trim();
                    trimmed == "return" || trimmed.starts_with("return ")
                });
                
                if !has_return {
                    issues.push(LintIssue {
                        line: line_num + 1,
                        column: 0,
                        severity: LintSeverity::Warning,
                        message: "Call statement without return".to_string(),
                        rule_id: "missing-return".to_string(),
                        suggestion: Some("Add 'return' after the call statement".to_string()),
                    });
                }
            }
        }

        issues
    }

    fn check_style(&self) -> Vec<LintIssue> {
        let mut issues = Vec::new();
        let lines: Vec<&str> = self.script_content.lines().collect();

        for (line_num, line) in lines.iter().enumerate() {
            let line_content = line.trim();

            // Check for line length (should be under 120 characters)
            if line_content.len() > 120 {
                issues.push(LintIssue {
                    line: line_num + 1,
                    column: 120,
                    severity: LintSeverity::Info,
                    message: "Line exceeds 120 characters".to_string(),
                    rule_id: "line-length".to_string(),
                    suggestion: Some("Consider breaking long lines for better readability".to_string()),
                });
            }

            // Check for trailing whitespace
            if line.len() > line_content.len() {
                issues.push(LintIssue {
                    line: line_num + 1,
                    column: line_content.len(),
                    severity: LintSeverity::Hint,
                    message: "Trailing whitespace".to_string(),
                    rule_id: "trailing-whitespace".to_string(),
                    suggestion: Some("Remove trailing spaces".to_string()),
                });
            }

            // Check for missing comments on complex logic
            if (line_content.contains("if ") || line_content.contains("while ") || line_content.contains("for "))
                && !line_content.starts_with('#') 
                && line_num > 0 
                && !lines[line_num - 1].trim().starts_with('#') {
                issues.push(LintIssue {
                    line: line_num + 1,
                    column: 0,
                    severity: LintSeverity::Info,
                    message: "Complex logic without comment".to_string(),
                    rule_id: "missing-comment".to_string(),
                    suggestion: Some("Add a comment to explain the logic".to_string()),
                });
            }
        }

        issues
    }

    fn check_characters(&self) -> Vec<LintIssue> {
        let mut issues = Vec::new();
        let character_def_regex = Regex::new(r"define\s+(\w+)\s*=\s*Character").unwrap();
        
        let mut defined_characters = Vec::new();
        for capture in character_def_regex.captures_iter(&self.script_content) {
            if let Some(char_name) = capture.get(1) {
                defined_characters.push(char_name.as_str().to_string());
            }
        }

        // Check for undefined character usage
        let lines: Vec<&str> = self.script_content.lines().collect();
        for (line_num, line) in lines.iter().enumerate() {
            let line_content = line.trim();
            
            // Look for character usage patterns (e.g., "e "Hello"")
            let char_usage_regex = Regex::new(r"^(\w+)\s+\"").unwrap();
            if let Some(capture) = char_usage_regex.captures(line_content) {
                if let Some(char_name) = capture.get(1) {
                    let name = char_name.as_str();
                    if !defined_characters.contains(&name.to_string()) && 
                        name != "image" && name != "scene" && name != "show" && name != "hide" {
                        issues.push(LintIssue {
                            line: line_num + 1,
                            column: 0,
                            severity: LintSeverity::Warning,
                            message: format!("Possible undefined character: {}", name),
                            rule_id: "undefined-character".to_string(),
                            suggestion: Some(format!("Define the character with 'define {} = Character(...)'", name)),
                        });
                    }
                }
            }
        }

        issues
    }

    fn check_images(&self) -> Vec<LintIssue> {
        let mut issues = Vec::new();
        let image_def_regex = Regex::new(r"image\s+(\S+)\s*=").unwrap();
        
        let mut defined_images = Vec::new();
        for capture in image_def_regex.captures_iter(&self.script_content) {
            if let Some(image_name) = capture.get(1) {
                defined_images.push(image_name.as_str().to_string());
            }
        }

        // Check for undefined image usage
        let lines: Vec<&str> = self.script_content.lines().collect();
        for (line_num, line) in lines.iter().enumerate() {
            let line_content = line.trim();
            
            // Check for scene/show statements
            if line_content.starts_with("scene ") || line_content.starts_with("show ") {
                let parts: Vec<&str> = line_content.split_whitespace().collect();
                if parts.len() > 1 {
                    let image_name = parts[1];
                    if !defined_images.contains(&image_name.to_string()) && !image_name.starts_with("bg ") {
                        issues.push(LintIssue {
                            line: line_num + 1,
                            column: 0,
                            severity: LintSeverity::Warning,
                            message: format!("Possible undefined image: {}", image_name),
                            rule_id: "undefined-image".to_string(),
                            suggestion: Some(format!("Define the image with 'image {} = \"file.png\"'", image_name)),
                        });
                    }
                }
            }
        }

        issues
    }

    pub fn fix_issues(&self, issues: &[LintIssue]) -> Result<String> {
        let mut fixed_content = self.script_content.clone();
        
        for issue in issues {
            match issue.rule_id.as_str() {
                "trailing-whitespace" => {
                    let lines: Vec<&str> = fixed_content.lines().collect();
                    if issue.line <= lines.len() {
                        let line = lines[issue.line - 1];
                        let trimmed = line.trim_end();
                        let before = &fixed_content[..fixed_content.find(line).unwrap()];
                        let after = &fixed_content[fixed_content.find(line).unwrap() + line.len()..];
                        fixed_content = format!("{}{}{}", before, trimmed, after);
                    }
                }
                // Add more fix implementations
                _ => {}
            }
        }
        
        Ok(fixed_content)
    }
}
