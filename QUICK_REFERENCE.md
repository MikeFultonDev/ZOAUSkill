# ZOAU Python API Quick Reference

## Quick Start

```python
# Import ZOAU modules
from zoautil_py import datasets, jobs, mvscmd, opercmd, members

# Work with datasets
ds = datasets.Dataset("USER.TEST.DATA")
ds.write("Hello from ZOAU")
content = ds.read()

# Submit a job
job_id = jobs.submit(jcl_string)

# Execute MVS command
result = mvscmd.execute("LISTCAT")

# Execute operator command
result = opercmd.execute("D A")

# Work with PDS members
member_list = members.list_members("USER.SOURCE.LIB")
```

## Common Operations by Task

### Dataset Operations
```python
from zoautil_py import datasets

# List datasets
ds_list = datasets.list_datasets("USER.PROD.*")

# Create and write to dataset
ds = datasets.Dataset("USER.NEW.DATA")
ds.write("Content here", encoding="cp1047")

# Read dataset
content = ds.read()

# Check if dataset exists
if ds.exists():
    print("Dataset exists")
```

### Job Operations
```python
from zoautil_py import jobs

# Submit job
jcl = """//MYJOB JOB ...
//STEP1 EXEC PGM=IEFBR14
"""
job_id = jobs.submit(jcl)

# Wait for completion
jobs.wait_for_completion(job_id)

# Get job output
output = jobs.get_output(job_id)

# Check job status
status = jobs.get_status(job_id)
```

### PDS Member Operations
```python
from zoautil_py import members

# List members
member_list = members.list_members("USER.SOURCE.LIB")

# Read member
content = members.read("USER.SOURCE.LIB", "MEMBER01")

# Write to member
members.write("USER.SOURCE.LIB", "MEMBER01", "code here")

# Copy member
source_content = members.read("USER.SOURCE.LIB", "PROG1")
members.write("USER.BACKUP.LIB", "PROG1", source_content)
```

### Command Execution
```python
from zoautil_py import mvscmd, opercmd

# MVS commands
result = mvscmd.execute("LISTCAT ENTRIES('USER.DATA.*')")
result = mvscmd.execute("LISTDS 'USER.TEST.DATA'")

# Operator commands
result = opercmd.execute("D A,L")  # Display active jobs
result = opercmd.execute("D U")    # Display units
result = opercmd.execute("D M")    # Display system status
```

### GDG Operations
```python
from zoautil_py import gdgs

# Create GDG base
gdgs.create_gdg_base("USER.BACKUP.GDG", limit=10, scratch=True)

# List generations
generations = gdgs.list_generations("USER.BACKUP.GDG")

# Access specific generation
current = gdgs.get_generation("USER.BACKUP.GDG", 0)   # Current
previous = gdgs.get_generation("USER.BACKUP.GDG", -1) # Previous
```

### Volume Operations
```python
from zoautil_py import volumes

# List volumes
volume_list = volumes.list_volumes(pattern="USER*")

# Get volume information
vol_info = volumes.get_volume_info("USER01")
print(f"Free space: {vol_info.free_space} tracks")

# List datasets on volume
ds_list = volumes.list_datasets_on_volume("USER01")
```

### I/O Operations
```python
from zoautil_py import zoau_io

# Read with encoding
content = zoau_io.read("USER.TEST.DATA", encoding="cp1047")

# Write with encoding
zoau_io.write("USER.TEST.DATA", "content", encoding="cp1047")

# Read lines
lines = zoau_io.read_lines("USER.TEST.DATA")

# Write lines
zoau_io.write_lines("USER.TEST.DATA", ["line1", "line2"])
```

### System Operations
```python
from zoautil_py import zsystem

# Get system information
sys_info = zsystem.get_system_info()
print(f"System: {sys_info.name}")

# Get system symbols
symbols = zsystem.get_system_symbols()
sysname = symbols.get('SYSNAME')

# Get resource information
cpu_info = zsystem.get_cpu_info()
mem_info = zsystem.get_memory_info()
```

## Error Handling

```python
from zoautil_py import datasets
from zoautil_py.exceptions import DatasetException, ZOAUException

try:
    ds = datasets.Dataset("USER.TEST.DATA")
    content = ds.read()
except DatasetException as e:
    print(f"Dataset error: {e}")
except ZOAUException as e:
    print(f"ZOAU error: {e}")
except Exception as e:
    print(f"Unexpected error: {e}")
```

## Common Patterns

### Check Before Operation
```python
from zoautil_py import datasets

ds = datasets.Dataset("USER.TEST.DATA")
if ds.exists():
    content = ds.read()
else:
    ds.write("Initial content")
```

### Batch Processing
```python
from zoautil_py import members

pds_name = "USER.SOURCE.LIB"
member_list = members.list_members(pds_name)

for member in member_list:
    content = members.read(pds_name, member.name)
    # Process content
    print(f"Processed {member.name}")
```

### Resource Monitoring
```python
from zoautil_py import volumes

for vol in volumes.list_volumes(pattern="PROD*"):
    vol_info = volumes.get_volume_info(vol.name)
    used_percent = (vol_info.used_space / vol_info.total_space) * 100
    if used_percent > 90:
        print(f"WARNING: Volume {vol.name} is {used_percent:.1f}% full")
```

## Encoding Reference

| Encoding | Description | Use Case |
|----------|-------------|----------|
| cp1047 | EBCDIC (default) | Standard z/OS text |
| cp037 | EBCDIC US | US EBCDIC text |
| utf-8 | Unicode UTF-8 | Modern text files |
| ascii | ASCII | ASCII text |
| iso8859-1 | Latin-1 | Western European text |

## Return Code Checking

```python
from zoautil_py import mvscmd

result = mvscmd.execute("LISTCAT")
if result.rc == 0:
    print("Success")
    print(result.stdout)
else:
    print(f"Failed with RC={result.rc}")
    print(result.stderr)
```

## Module Import Summary

```python
# Core modules
from zoautil_py import datasets      # Dataset operations
from zoautil_py import members       # PDS member operations
from zoautil_py import jobs          # Job operations
from zoautil_py import mvscmd        # MVS commands
from zoautil_py import opercmd       # Operator commands
from zoautil_py import gdgs          # GDG operations
from zoautil_py import volumes       # Volume operations

# Utility modules
from zoautil_py import zoau_io       # I/O operations
from zoautil_py import zsystem       # System operations
from zoautil_py import exceptions    # Exception classes
from zoautil_py import classes       # Core classes
```

## Best Practices

1. **Always specify encoding** when working with text data
2. **Check return codes** from command executions
3. **Handle exceptions** appropriately for your use case
4. **Use object methods** when available (e.g., `ds.read()` vs module functions)
5. **Validate inputs** before operations
6. **Clean up resources** after use
7. **Log operations** for audit and debugging
8. **Test in non-production** first

## Getting Help

- **Official Documentation:** https://www.ibm.com/docs/en/zoau/1.4.x?topic=python-apis
- **Module Reference:** See individual module files in `modules/` directory
- **README:** See main README.md for overview and structure

## Version Information

- ZOAU Version: 1.4.x
- Last Updated: 2025-10-17
- Python: 3.x required