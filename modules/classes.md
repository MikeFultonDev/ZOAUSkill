# classes Module

**Module:** `zoautil_py.classes`

**Official Documentation:** https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-classes

## Overview

The `classes` module contains core classes and data structures used across the ZOAU Python APIs. These classes provide object-oriented interfaces for working with z/OS resources.

## Key Classes

### Dataset Class
Represents a z/OS dataset with its attributes and methods.

**Location:** Also available in `zoautil_py.datasets`

**Key Attributes:**
- `name` - Dataset name
- `organization` - Dataset organization (PS, PO, etc.)
- `record_format` - Record format (FB, VB, etc.)
- `record_length` - Record length
- `block_size` - Block size
- `volume` - Volume serial
- `type` - Dataset type

**Key Methods:**
- `read()` - Read dataset content
- `write()` - Write content to dataset
- `delete()` - Delete the dataset
- `exists()` - Check if dataset exists

**Usage:**
```python
from zoautil_py.classes import Dataset

# Create dataset object
ds = Dataset(
    name="USER.TEST.DATA",
    organization="PS",
    record_format="FB",
    record_length=80,
    block_size=3120
)

# Use dataset methods
ds.write("Hello from ZOAU")
content = ds.read()
```

### Member Class
Represents a member of a partitioned dataset.

**Key Attributes:**
- `name` - Member name
- `dataset` - Parent dataset name
- `version` - Version number
- `modification_level` - Modification level
- `created` - Creation timestamp
- `modified` - Last modification timestamp
- `size` - Size in records
- `user_id` - Last modifier user ID

**Usage:**
```python
from zoautil_py.classes import Member

# Member object typically returned by list operations
member = Member(
    name="MEMBER01",
    dataset="USER.SOURCE.LIB"
)
```

### Job Class
Represents a z/OS batch job.

**Key Attributes:**
- `job_id` - Job identifier (e.g., JOB12345)
- `job_name` - Job name
- `owner` - Job owner
- `status` - Job status (ACTIVE, OUTPUT, etc.)
- `return_code` - Job return code
- `class` - Job class
- `queue` - Queue position

**Key Methods:**
- `submit()` - Submit the job
- `cancel()` - Cancel the job
- `get_output()` - Retrieve job output
- `wait()` - Wait for job completion

**Usage:**
```python
from zoautil_py.classes import Job

# Job object typically returned by job operations
job = Job(job_id="JOB12345")
job.wait()
output = job.get_output()
```

### Volume Class
Represents a z/OS storage volume.

**Key Attributes:**
- `name` - Volume serial number
- `device_type` - Device type (3390, etc.)
- `total_space` - Total space available
- `used_space` - Space currently used
- `free_space` - Free space available
- `status` - Volume status
- `mount_status` - Mount status

**Usage:**
```python
from zoautil_py.classes import Volume

# Volume object typically returned by volume operations
volume = Volume(name="USER01")
print(f"Free space: {volume.free_space} tracks")
```

### GDG Class
Represents a Generation Data Group.

**Key Attributes:**
- `base_name` - GDG base name
- `limit` - Maximum generations
- `scratch` - Scratch option
- `empty` - Empty option
- `generations` - List of current generations

**Usage:**
```python
from zoautil_py.classes import GDG

# GDG object
gdg = GDG(
    base_name="USER.BACKUP.GDG",
    limit=10,
    scratch=True
)
```

## Common Patterns

### Working with Dataset Objects
```python
from zoautil_py import datasets

# Create and use dataset object
ds = datasets.Dataset("USER.TEST.DATA")

# Check if exists
if ds.exists():
    content = ds.read()
    print(content)
else:
    ds.write("Initial content")
```

### Processing Member Objects
```python
from zoautil_py import members

# Get member objects
member_list = members.list_members("USER.SOURCE.LIB")

# Process each member
for member in member_list:
    print(f"Member: {member.name}")
    print(f"  Modified: {member.modified}")
    print(f"  Size: {member.size} records")
    print(f"  User: {member.user_id}")
```

### Working with Job Objects
```python
from zoautil_py import jobs

# Submit and get job object
jcl = "//MYJOB JOB ..."
job = jobs.submit(jcl)

# Use job object
print(f"Job ID: {job.job_id}")
print(f"Status: {job.status}")

job.wait()
print(f"Return Code: {job.return_code}")
```

## Object Attributes vs Methods

### Read-Only Attributes
Most attributes are read-only and reflect the current state:
```python
ds = datasets.Dataset("USER.TEST.DATA")
print(ds.name)  # Read-only
print(ds.organization)  # Read-only
```

### Mutable Operations via Methods
Changes are made through methods:
```python
ds = datasets.Dataset("USER.TEST.DATA")
ds.write("New content")  # Method call
ds.delete()  # Method call
```

## Class Inheritance

Some classes may inherit from base classes:
```
ZOAUObject (base)
├── Dataset
├── Member
├── Job
├── Volume
└── GDG
```

## Object Serialization

Classes may support serialization for persistence:
```python
import json
from zoautil_py import datasets

ds = datasets.Dataset("USER.TEST.DATA")

# Convert to dictionary
ds_dict = ds.to_dict()

# Serialize to JSON
ds_json = json.dumps(ds_dict)

# Deserialize
ds_dict = json.loads(ds_json)
ds_restored = datasets.Dataset.from_dict(ds_dict)
```

## Object Comparison

Classes may implement comparison operators:
```python
from zoautil_py import datasets

ds1 = datasets.Dataset("USER.TEST.DATA1")
ds2 = datasets.Dataset("USER.TEST.DATA2")

# Compare by name
if ds1.name == ds2.name:
    print("Same dataset")

# Compare objects
if ds1 == ds2:
    print("Equal datasets")
```

## Best Practices

1. **Use Object Methods**
   ```python
   # Preferred: Use object methods
   ds = datasets.Dataset("USER.TEST.DATA")
   ds.write("content")
   
   # Instead of: Module-level functions
   datasets.write("USER.TEST.DATA", "content")
   ```

2. **Check Object State**
   ```python
   ds = datasets.Dataset("USER.TEST.DATA")
   if ds.exists():
       content = ds.read()
   ```

3. **Handle Object Lifecycle**
   ```python
   # Create
   ds = datasets.Dataset("USER.TEMP.DATA")
   
   # Use
   ds.write("content")
   
   # Clean up
   ds.delete()
   ```

4. **Reuse Objects**
   ```python
   # Create once
   ds = datasets.Dataset("USER.TEST.DATA")
   
   # Use multiple times
   ds.write("content 1")
   content = ds.read()
   ds.write("content 2")
   ```

## Integration with Other Modules

Classes are used throughout ZOAU modules:
- **[datasets](./datasets.md)** - Dataset class
- **[members](./members.md)** - Member class
- **[jobs](./jobs.md)** - Job class
- **[volumes](./volumes.md)** - Volume class
- **[gdgs](./gdgs.md)** - GDG class

## Additional Resources

- [Official IBM classes documentation](https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-classes)
- [Python Object-Oriented Programming](https://docs.python.org/3/tutorial/classes.html)
- [ZOAU API Design Patterns](https://www.ibm.com/docs/en/zoau/1.4.x)