# opercmd Module

**Module:** `zoautil_py.opercmd`

**Official Documentation:** https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-opercmd-module

## Overview

The `opercmd` module provides utilities for executing z/OS operator commands from Python programs. These are system-level commands typically issued from the operator console.

## Key Capabilities

- Execute z/OS operator commands
- Issue system commands
- Query system status
- Manage system resources
- Capture command responses

## Common Functions

### execute()
Execute an operator command and return the response.

**Typical Usage:**
```python
from zoautil_py import opercmd

# Execute an operator command
result = opercmd.execute("D A,L")

# Display active jobs
result = opercmd.execute("D A")
```

## Common Operator Commands

### Display Commands
```python
from zoautil_py import opercmd

# Display active tasks
result = opercmd.execute("D A")

# Display system status
result = opercmd.execute("D M")

# Display job status
result = opercmd.execute("D J,jobname")

# Display dataset status
result = opercmd.execute("D U")
```

### System Management
```python
# Start a task
result = opercmd.execute("S taskname")

# Stop a task
result = opercmd.execute("P taskname")

# Modify system parameters
result = opercmd.execute("SETLOAD xx,IEASYS=yy")
```

### Message Commands
```python
# Send message to user
result = opercmd.execute("SEND 'message text',USER=userid")

# Reply to WTOR
result = opercmd.execute("R nn,reply")
```

## Common Use Cases

1. **Monitor System Activity**
   ```python
   from zoautil_py import opercmd
   
   # Check active jobs
   result = opercmd.execute("D A,L")
   print(result.stdout)
   ```

2. **Check Job Status**
   ```python
   # Display specific job
   job_name = "MYJOB"
   result = opercmd.execute(f"D J,{job_name}")
   ```

3. **Monitor System Resources**
   ```python
   # Display unit status
   result = opercmd.execute("D U,DASD")
   
   # Display storage usage
   result = opercmd.execute("D M=STOR")
   ```

4. **Start/Stop Tasks**
   ```python
   # Start a started task
   result = opercmd.execute("S MYTASK")
   
   # Stop a started task
   result = opercmd.execute("P MYTASK")
   ```

## Return Values

Operator commands typically return an object with:
- `rc` - Return code from the command
- `stdout` - Command response output
- `stderr` - Error output (if any)

## Security Considerations

⚠️ **Important:** Operator commands require appropriate security permissions:
- Commands are subject to SAF (System Authorization Facility) checks
- Users must have proper RACF/ACF2/Top Secret authorizations
- Unauthorized command attempts will be logged and rejected

## Error Handling

```python
from zoautil_py import opercmd

try:
    result = opercmd.execute("D A")
    if result.rc == 0:
        print(result.stdout)
    else:
        print(f"Command failed with RC={result.rc}")
        print(result.stderr)
except Exception as e:
    print(f"Error executing operator command: {e}")
```

## Integration with Other Modules

The opercmd module works well with:
- **[mvscmd](./mvscmd.md)** - For TSO-level commands
- **[jobs](./jobs.md)** - For job monitoring and management
- **[datasets](./datasets.md)** - For dataset operations

## Common Operator Command Categories

### Display Commands (D)
- `D A` - Display active jobs
- `D M` - Display system status
- `D U` - Display unit status
- `D J` - Display job information
- `D R` - Display requests
- `D T` - Display time

### Control Commands
- `S` - Start task
- `P` - Stop task
- `C` - Cancel task
- `VARY` - Vary device status

### Message Commands
- `SEND` - Send message
- `R` - Reply to message
- `K` - Delete message

## Best Practices

1. Always verify command syntax before execution
2. Check return codes and handle errors appropriately
3. Be aware of security implications
4. Log operator command execution for audit purposes
5. Use appropriate authorization levels
6. Test commands in non-production first

## Additional Resources

- [Official IBM opercmd module documentation](https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-opercmd-module)
- [z/OS MVS System Commands](https://www.ibm.com/docs/en/zos)
- [z/OS Security Server RACF Command Language Reference](https://www.ibm.com/docs/en/zos)