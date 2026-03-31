# exceptions Module

**Module:** `zoautil_py.exceptions`

**Official Documentation:** https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-exceptions-module

## Overview

The `exceptions` module defines custom exception classes used throughout the ZOAU Python APIs. These exceptions provide specific error handling for z/OS operations and help identify the nature of failures.

## Key Exception Classes

### ZOAUException
Base exception class for all ZOAU-related errors.

**Usage:**
```python
from zoautil_py.exceptions import ZOAUException

try:
    # ZOAU operation
    pass
except ZOAUException as e:
    print(f"ZOAU error occurred: {e}")
```

### DatasetException
Raised when dataset operations fail.

**Common Scenarios:**
- Dataset not found
- Dataset already exists
- Invalid dataset name
- Insufficient space for allocation
- Access denied

**Usage:**
```python
from zoautil_py import datasets
from zoautil_py.exceptions import DatasetException

try:
    ds = datasets.Dataset("INVALID..NAME")
except DatasetException as e:
    print(f"Dataset error: {e}")
```

### MemberException
Raised when PDS member operations fail.

**Common Scenarios:**
- Member not found
- Member already exists
- Invalid member name
- Directory full

**Usage:**
```python
from zoautil_py import members
from zoautil_py.exceptions import MemberException

try:
    content = members.read("USER.SOURCE.LIB", "NONEXIST")
except MemberException as e:
    print(f"Member error: {e}")
```

### JobException
Raised when job operations fail.

**Common Scenarios:**
- Job submission failure
- Job not found
- Invalid JCL
- JES errors

**Usage:**
```python
from zoautil_py import jobs
from zoautil_py.exceptions import JobException

try:
    job_id = jobs.submit(invalid_jcl)
except JobException as e:
    print(f"Job error: {e}")
```

### CommandException
Raised when MVS or operator command execution fails.

**Common Scenarios:**
- Command syntax error
- Insufficient authority
- Command not found
- System error

**Usage:**
```python
from zoautil_py import mvscmd
from zoautil_py.exceptions import CommandException

try:
    result = mvscmd.execute("INVALID COMMAND")
except CommandException as e:
    print(f"Command error: {e}")
```

### VolumeException
Raised when volume operations fail.

**Common Scenarios:**
- Volume not found
- Volume offline
- Insufficient space
- Volume not mounted

**Usage:**
```python
from zoautil_py import volumes
from zoautil_py.exceptions import VolumeException

try:
    vol_info = volumes.get_volume_info("NOEXIST")
except VolumeException as e:
    print(f"Volume error: {e}")
```

### GDGException
Raised when GDG operations fail.

**Common Scenarios:**
- GDG base not found
- Generation not found
- Invalid generation number
- GDG limit exceeded

**Usage:**
```python
from zoautil_py import gdgs
from zoautil_py.exceptions import GDGException

try:
    gen = gdgs.get_generation("USER.GDG", -10)
except GDGException as e:
    print(f"GDG error: {e}")
```

## Exception Hierarchy

```
ZOAUException (base)
├── DatasetException
├── MemberException
├── JobException
├── CommandException
├── VolumeException
├── GDGException
└── [Other specific exceptions]
```

## Error Handling Patterns

### Specific Exception Handling
```python
from zoautil_py import datasets
from zoautil_py.exceptions import DatasetException

try:
    ds = datasets.Dataset("USER.TEST.DATA")
    ds.write("content")
except DatasetException as e:
    print(f"Dataset operation failed: {e}")
    # Handle dataset-specific error
```

### Multiple Exception Types
```python
from zoautil_py import datasets, members
from zoautil_py.exceptions import DatasetException, MemberException

try:
    # Operations that might raise different exceptions
    ds = datasets.Dataset("USER.SOURCE.LIB")
    content = members.read("USER.SOURCE.LIB", "MEMBER01")
except DatasetException as e:
    print(f"Dataset error: {e}")
except MemberException as e:
    print(f"Member error: {e}")
```

### Catch-All with Base Exception
```python
from zoautil_py import datasets
from zoautil_py.exceptions import ZOAUException

try:
    # Any ZOAU operation
    ds = datasets.Dataset("USER.TEST.DATA")
except ZOAUException as e:
    print(f"ZOAU operation failed: {e}")
    # Handle any ZOAU error
except Exception as e:
    print(f"Unexpected error: {e}")
```

## Exception Attributes

ZOAU exceptions typically include:
- `message` - Error message describing the failure
- `rc` - Return code (if applicable)
- `reason` - Detailed reason for the failure
- `details` - Additional error details

**Accessing Exception Information:**
```python
from zoautil_py import datasets
from zoautil_py.exceptions import DatasetException

try:
    ds = datasets.Dataset("INVALID.NAME")
except DatasetException as e:
    print(f"Message: {e.message}")
    print(f"Return Code: {e.rc}")
    print(f"Reason: {e.reason}")
```

## Best Practices

1. **Catch Specific Exceptions First**
   ```python
   try:
       # operation
       pass
   except DatasetException as e:
       # Handle dataset errors
       pass
   except ZOAUException as e:
       # Handle other ZOAU errors
       pass
   except Exception as e:
       # Handle unexpected errors
       pass
   ```

2. **Log Exception Details**
   ```python
   import logging
   from zoautil_py.exceptions import ZOAUException
   
   try:
       # operation
       pass
   except ZOAUException as e:
       logging.error(f"ZOAU error: {e}", exc_info=True)
   ```

3. **Provide Context in Error Messages**
   ```python
   try:
       ds = datasets.Dataset(dataset_name)
   except DatasetException as e:
       raise Exception(f"Failed to access dataset {dataset_name}: {e}")
   ```

4. **Clean Up Resources on Error**
   ```python
   try:
       # Allocate resources
       ds = datasets.Dataset("USER.TEMP.DATA")
       # Use resources
   except ZOAUException as e:
       # Clean up
       print(f"Error: {e}")
   finally:
       # Always clean up
       pass
   ```

## Common Error Scenarios

### Dataset Not Found
```python
try:
    ds = datasets.Dataset("NONEXIST.DATA")
except DatasetException as e:
    if "not found" in str(e).lower():
        print("Dataset does not exist")
        # Create it or handle accordingly
```

### Insufficient Authority
```python
try:
    result = opercmd.execute("PRIVILEGED COMMAND")
except CommandException as e:
    if "not authorized" in str(e).lower():
        print("Insufficient authority for this operation")
```

### Space Issues
```python
try:
    ds = datasets.Dataset("USER.LARGE.DATA")
    ds.write(large_content)
except DatasetException as e:
    if "space" in str(e).lower():
        print("Insufficient space for operation")
        # Allocate more space or use different volume
```

## Integration with Logging

```python
import logging
from zoautil_py import datasets
from zoautil_py.exceptions import ZOAUException

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

try:
    ds = datasets.Dataset("USER.TEST.DATA")
    ds.write("content")
    logger.info("Dataset operation successful")
except ZOAUException as e:
    logger.error(f"ZOAU operation failed: {e}", exc_info=True)
```

## Additional Resources

- [Official IBM exceptions module documentation](https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-exceptions-module)
- [Python Exception Handling Best Practices](https://docs.python.org/3/tutorial/errors.html)
- [z/OS System Messages](https://www.ibm.com/docs/en/zos)