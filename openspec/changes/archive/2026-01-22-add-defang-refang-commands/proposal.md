# Change: Add Defang/Refang Commands

## Why
Cybersecurity professionals need to safely share malicious indicators (IoCs) without triggering security tools or enabling accidental clicks. Currently they must manually edit URLs, IPs, and domains - this extension automates that process.

## What Changes
- Add `defang.selection` command to convert indicators in selected text to safe format
- Add `refang.selection` command to restore defanged indicators to original format
- Add context menu entries for both commands (visible when text is selected)
- Add command palette entries for both commands

## Impact
- Affected specs: `defang-refang` (new capability)
- Affected code: New VS Code extension (all files are new)
