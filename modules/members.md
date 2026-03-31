# members Module

**Module:** `zoautil_py.members`

**Official Documentation:** https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-members-module

## Overview

The `members` module provides utilities for working with members of partitioned datasets (PDS and PDSE). This module allows you to list, read, write, copy, and manage PDS members.

## Key Capabilities

- List members in a partitioned dataset
- Read member content
- Write content to members
- Copy members between datasets
- Delete members
- Rename members
- Get member statistics and attributes

## Common Functions

### Listing Members
List all members in a partitioned dataset.

**Typical Usage:**
```python
from zoautil_py import members

# List all members in a PDS
member_list = members.list_members("USER.SOURCE.LIB")

# List members matching a pattern
member_list = members.list_members("USER.SOURCE.LIB", pattern="TEST*")
```

### Reading Members
Read the content of a specific member.

**Typical Usage:**
```python
# Read member content
content = members.read("USER.SOURCE.LIB", "MEMBER01")

# Read with specific encoding
content = members.read("USER.SOURCE.LIB", "MEMBER01", encoding="cp1047")
```

### Writing Members
Write content to a member in a partitioned dataset.

**Typical Usage:**
```python
# Write to a member
members.write("USER.SOURCE.LIB", "MEMBER01", "Content here")

# Append to existing member
members.write("USER.SOURCE.LIB", "MEMBER01", "More content", append=True)
```

## Common Use Cases

1. **List and Process All Members**
   ```python
   from zoautil_py import members
   
   # Get all members
   pds_name = "USER.SOURCE.LIB"
   member_list = members.list_members(pds_name)
   
   # Process each member
   for member in member_list:
       content = members.read(pds_name, member.name)
       print(f"Member: {member.name}, Lines: {len(content.splitlines())}")
   ```

2. **Copy Member Between Datasets**
   ```python
   # Copy a member
   source_pds = "USER.SOURCE.LIB"
   target_pds = "USER.BACKUP.LIB"
   member_name = "PROGRAM1"
   
   content = members.read(source_pds, member_name)
   members.write(target_pds, member_name, content)
   ```

3. **Search Members for Content**
   ```python
   # Search for specific text in members
   pds_name = "USER.SOURCE.LIB"
   search_text = "CALL SUBPROG"
   
   member_list = members.list_members(pds_name)
   for member in member_list:
       content = members.read(pds_name, member.name)
       if search_text in content:
           print(f"Found in member: {member.name}")
   ```

4. **Create Backup of Members**
   ```python
   # Backup all members
   source = "USER.PROD.LIB"
   backup = "USER.BACKUP.LIB"
   
   for member in members.list_members(source):
       content = members.read(source, member.name)
       members.write(backup, member.name, content)
   ```

## Member Attributes

When listing members, you typically get objects with attributes such as:
- `name` - Member name
- `version` - Version number
- `modification_level` - Modification level
- `created` - Creation date
- `modified` - Last modification date
- `size` - Size in records
- `initial_records` - Initial number of records
- `changed_records` - Number of changed records
- `user_id` - User who last modified

## Working with Member Statistics

```python
from zoautil_py import members

# Get member with statistics
member_list = members.list_members("USER.SOURCE.LIB")
for member in member_list:
    print(f"Name: {member.name}")
    print(f"Modified: {member.modified}")
    print(f"Size: {member.size}")
    print(f"User: {member.user_id}")
```

## Integration with Other Modules

The members module works closely with:
- **[datasets](./datasets.md)** - For PDS dataset operations
- **[mvscmd](./mvscmd.md)** - For ISPF member operations
- **[zoau_io](./zoau_io.md)** - For I/O operations

## Best Practices

1. Always check if a member exists before reading
2. Use appropriate encoding when reading/writing text members
3. Handle exceptions for non-existent members
4. Be aware of PDS directory block limitations
5. Consider using PDSE for better performance with many members
6. Backup members before making modifications

## Error Handling

```python
from zoautil_py import members

try:
    content = members.read("USER.SOURCE.LIB", "MEMBER01")
except Exception as e:
    print(f"Error reading member: {e}")

# Check if member exists
member_list = members.list_members("USER.SOURCE.LIB")
member_names = [m.name for m in member_list]
if "MEMBER01" in member_names:
    content = members.read("USER.SOURCE.LIB", "MEMBER01")
```

## Common Operations

### Delete Member
```python
# Delete a member
members.delete("USER.SOURCE.LIB", "OLDMEMBER")
```

### Rename Member
```python
# Rename a member
members.rename("USER.SOURCE.LIB", "OLDNAME", "NEWNAME")
```

### Copy Member
```python
# Copy within same PDS
members.copy("USER.SOURCE.LIB", "SOURCE", "TARGET")
```

## Additional Resources

- [Official IBM members module documentation](https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-members-module)
- [PDS and PDSE concepts](https://www.ibm.com/docs/en/zos)
- [ISPF Edit and Edit Macros](https://www.ibm.com/docs/en/zos)