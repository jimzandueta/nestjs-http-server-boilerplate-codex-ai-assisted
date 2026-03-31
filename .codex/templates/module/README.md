# Template: Module README

Use this template when creating a new module or service within the project. Copy this file, rename it to `README.md`, and place it in the module's root directory.

---

# {{module_name}}

## Purpose

_What does this module do? One or two sentences._

## Public Interface

_List the main exports, endpoints, or entry points._

| Export / Endpoint | Description |
|---|---|
| `{{function_or_class}}` | _Brief description_ |

## Dependencies

_What does this module depend on?_

- **Internal**: _Other project modules this depends on_
- **External**: _Third-party libraries used_

## Configuration

_What config does this module need?_

| Variable | Required | Default | Description |
|---|---|---|---|
| `{{CONFIG_KEY}}` | Yes/No | `{{default}}` | _What this controls_ |

## Usage

```
// Example of how to use this module
import { {{export}} } from './{{module_name}}'

const result = {{export}}({{args}})
```

## Testing

```bash
# How to run tests for this module
{{test_command}}
```

## Notes

_Any caveats, known issues, or future improvements._
