# defang-refang Specification

## Purpose
TBD - created by archiving change add-defang-refang-commands. Update Purpose after archive.
## Requirements
### Requirement: Defang Selection Command
The extension SHALL provide a command `defang.selection` that transforms malicious indicators in the selected text to a safe, non-clickable format.

The command SHALL support the following indicator types:
- IPv4 addresses: Replace the last dot with `[.]` (e.g., `8.8.8.8` → `8.8.8[.]8`)
- Domains: Replace dots with `[.]` (e.g., `evil.com` → `evil[.]com`)
- URLs: Replace `http://` with `hxxp://`, `https://` with `hxxps://`, and dots in domain with `[.]`

#### Scenario: Defang IPv4 address
- **WHEN** user selects text containing `8.8.8.8`
- **AND** runs the Defang Selection command
- **THEN** the selected text SHALL be replaced with `8.8.8[.]8`

#### Scenario: Defang URL
- **WHEN** user selects text containing `https://malware.evil.com/payload.exe`
- **AND** runs the Defang Selection command
- **THEN** the selected text SHALL be replaced with `hxxps://malware[.]evil[.]com/payload.exe`

#### Scenario: No selection
- **WHEN** user runs the Defang Selection command with no text selected
- **THEN** the extension SHALL display an informational message

### Requirement: Refang Selection Command
The extension SHALL provide a command `refang.selection` that restores defanged indicators to their original format.

#### Scenario: Refang IPv4 address
- **WHEN** user selects text containing `8.8.8[.]8`
- **AND** runs the Refang Selection command
- **THEN** the selected text SHALL be replaced with `8.8.8.8`

#### Scenario: Refang URL
- **WHEN** user selects text containing `hxxps://malware[.]evil[.]com/payload.exe`
- **AND** runs the Refang Selection command
- **THEN** the selected text SHALL be replaced with `https://malware.evil.com/payload.exe`

#### Scenario: No selection
- **WHEN** user runs the Refang Selection command with no text selected
- **THEN** the extension SHALL display an informational message

### Requirement: Context Menu Integration
The extension SHALL add context menu entries for both commands that appear when text is selected in the editor.

#### Scenario: Context menu visibility
- **WHEN** user right-clicks in the editor with text selected
- **THEN** the context menu SHALL display "Defang Selection" and "Refang Selection" options

#### Scenario: Context menu hidden without selection
- **WHEN** user right-clicks in the editor with no text selected
- **THEN** the defang/refang context menu entries SHALL NOT be visible

### Requirement: Command Palette Access
The extension SHALL register both commands in the VS Code command palette.

#### Scenario: Command palette access
- **WHEN** user opens the command palette (Ctrl+Shift+P / Cmd+Shift+P)
- **AND** types "defang" or "refang"
- **THEN** the relevant commands SHALL appear in the results

