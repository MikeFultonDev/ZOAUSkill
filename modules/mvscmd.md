# mvscmd Module

**Module:** `zoautil_py.mvscmd`

**Official Documentation:** https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-mvscmd-module

## Overview

The `mvscmd` module provides utilities for executing MVS (Multiple Virtual Storage) commands from Python programs running on z/OS. This module allows you to run TSO commands, ISPF commands, and other MVS system commands.

## Key Capabilities

- Execute TSO commands
- Execute ISPF commands
- Run MVS utilities
- Capture command output
- Handle command return codes

## Common Functions

### execute()
Execute an MVS command and return the results.

**Typical Usage:**
```python
from zoautil_py import mvscmd

# Execute a TSO command
result = mvscmd.execute("LISTCAT")

# Execute with parameters
result = mvscmd.execute("LISTDS 'USER.TEST.*'")
```

### Command Execution Patterns

**Basic Command:**
```python
# Simple command execution
output = mvscmd.execute("TIME")
```

**Command with Output Capture:**
```python
# Capture and process output
result = mvscmd.execute("LISTCAT ENTRIES('USER.DATA.*')")
if result.rc == 0:
    print(result.stdout)
else:
    print(f"Command failed with RC={result.rc}")
```

## Common Use Cases

1. **List Catalog Entries**
   ```python
   from zoautil_py import mvscmd
   
   # List datasets in catalog
   result = mvscmd.execute("LISTCAT ENTRIES('PROD.*') ALL")
   ```

2. **Allocate Dataset**
   ```python
   # Allocate a new dataset
   cmd = "ALLOCATE DATASET('USER.NEW.DATA') NEW SPACE(5,5) TRACKS"
   result = mvscmd.execute(cmd)
   ```

3. **Delete Dataset**
   ```python
   # Delete a dataset
   result = mvscmd.execute("DELETE 'USER.OLD.DATA'")
   ```

4. **Execute IDCAMS**
   ```python
   # Run IDCAMS utility
   idcams_cmd = """
   DELETE USER.VSAM.CLUSTER CLUSTER
   DEFINE CLUSTER (NAME(USER.VSAM.CLUSTER) ...)
   """
   result = mvscmd.execute(idcams_cmd)
   ```

## Return Values

Commands typically return an object with:
- `rc` - Return code from the command
- `stdout` - Standard output from the command
- `stderr` - Standard error output (if any)

## Error Handling

```python
from zoautil_py import mvscmd

try:
    result = mvscmd.execute("LISTDS 'NONEXIST.DATA'")
    if result.rc != 0:
        print(f"Command failed: {result.stderr}")
except Exception as e:
    print(f"Error executing command: {e}")
```

## Integration with Other Modules

The mvscmd module complements:
- **[datasets](./datasets.md)** - For dataset operations
- **[opercmd](./opercmd.md)** - For operator-level commands
- **[jobs](./jobs.md)** - For job-related commands

## Best Practices

1. Always check return codes before processing output
2. Use proper quoting for dataset names with special characters
3. Handle exceptions for command execution errors
4. Be aware of TSO/ISPF environment requirements
5. Consider security implications of executed commands

## Common MVS Commands

- `LISTCAT` - List catalog entries
- `LISTDS` - List dataset information
- `ALLOCATE` - Allocate datasets
- `DELETE` - Delete datasets
- `RENAME` - Rename datasets
- `TIME` - Display system time
- `SEND` - Send messages to users

## Additional Resources

- [Official IBM mvscmd module documentation](https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-mvscmd-module)
- [TSO/E Command Reference](https://www.ibm.com/docs/en/zos)
- [IDCAMS Reference](https://www.ibm.com/docs/en/zos)