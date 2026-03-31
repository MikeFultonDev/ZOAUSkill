# volumes Module

**Module:** `zoautil_py.volumes`

**Official Documentation:** https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-volumes-module

## Overview

The `volumes` module provides utilities for working with z/OS storage volumes (DASD volumes). This module allows you to query volume information, check space availability, and manage volume-related operations.

## Key Capabilities

- List volumes in the system
- Query volume attributes and status
- Check volume space availability
- Get volume capacity information
- List datasets on a volume
- Query volume mount status

## Common Functions

### Listing Volumes
List available volumes in the system.

**Typical Usage:**
```python
from zoautil_py import volumes

# List all volumes
volume_list = volumes.list_volumes()

# List volumes matching pattern
volume_list = volumes.list_volumes(pattern="USER*")
```

### Getting Volume Information
Retrieve detailed information about a specific volume.

**Typical Usage:**
```python
# Get volume details
vol_info = volumes.get_volume_info("USER01")

print(f"Volume: {vol_info.name}")
print(f"Device Type: {vol_info.device_type}")
print(f"Total Space: {vol_info.total_space}")
print(f"Free Space: {vol_info.free_space}")
```

### Checking Volume Space
Check available space on a volume.

**Typical Usage:**
```python
# Check if volume has enough space
volume_name = "USER01"
required_space = 1000  # tracks

vol_info = volumes.get_volume_info(volume_name)
if vol_info.free_space >= required_space:
    print(f"Volume {volume_name} has sufficient space")
else:
    print(f"Volume {volume_name} needs more space")
```

## Common Use Cases

1. **Find Volumes with Available Space**
   ```python
   from zoautil_py import volumes
   
   # Find volumes with at least 5000 tracks free
   min_space = 5000
   
   for vol in volumes.list_volumes():
       vol_info = volumes.get_volume_info(vol.name)
       if vol_info.free_space >= min_space:
           print(f"Volume {vol.name}: {vol_info.free_space} tracks free")
   ```

2. **List Datasets on a Volume**
   ```python
   # Get all datasets on a specific volume
   volume_name = "USER01"
   dataset_list = volumes.list_datasets_on_volume(volume_name)
   
   print(f"Datasets on volume {volume_name}:")
   for ds in dataset_list:
       print(f"  {ds.name}")
   ```

3. **Monitor Volume Usage**
   ```python
   # Monitor volume space usage
   volume_name = "PROD01"
   vol_info = volumes.get_volume_info(volume_name)
   
   used_percent = (vol_info.used_space / vol_info.total_space) * 100
   print(f"Volume {volume_name} is {used_percent:.1f}% full")
   
   if used_percent > 90:
       print("WARNING: Volume is nearly full!")
   ```

4. **Find Best Volume for Allocation**
   ```python
   # Find volume with most free space
   volumes_list = volumes.list_volumes(pattern="USER*")
   
   best_volume = None
   max_free_space = 0
   
   for vol in volumes_list:
       vol_info = volumes.get_volume_info(vol.name)
       if vol_info.free_space > max_free_space:
           max_free_space = vol_info.free_space
           best_volume = vol.name
   
   print(f"Best volume for allocation: {best_volume}")
   print(f"Free space: {max_free_space} tracks")
   ```

## Volume Attributes

When querying volume information, you typically get attributes such as:
- `name` - Volume serial number
- `device_type` - Device type (3390, etc.)
- `total_space` - Total space in tracks or cylinders
- `used_space` - Used space
- `free_space` - Available free space
- `largest_extent` - Largest contiguous free space
- `status` - Volume status (online, offline, etc.)
- `mount_status` - Mount status
- `storage_group` - Associated storage group

## Volume Space Units

Space can be measured in:
- **Tracks** - Basic unit of DASD space
- **Cylinders** - Group of tracks (typically 15 tracks per cylinder on 3390)
- **Bytes** - Actual byte capacity

```python
# Convert between units
tracks = 100
cylinders = tracks / 15  # For 3390 devices
bytes_per_track = 56664  # For 3390 devices
total_bytes = tracks * bytes_per_track
```

## Integration with Other Modules

The volumes module works with:
- **[datasets](./datasets.md)** - For dataset allocation on specific volumes
- **[mvscmd](./mvscmd.md)** - For volume-related MVS commands
- **[opercmd](./opercmd.md)** - For volume status commands

## Best Practices

1. Check volume space before allocating large datasets
2. Monitor volume usage regularly
3. Balance dataset allocation across volumes
4. Consider storage groups for automatic volume selection
5. Be aware of volume mount status
6. Plan for volume capacity growth
7. Use appropriate volume types for different workloads

## Error Handling

```python
from zoautil_py import volumes

try:
    vol_info = volumes.get_volume_info("USER01")
    print(f"Volume found: {vol_info.name}")
except Exception as e:
    print(f"Error accessing volume: {e}")

# Check if volume exists
volume_list = volumes.list_volumes()
volume_names = [v.name for v in volume_list]
if "USER01" in volume_names:
    print("Volume USER01 exists")
else:
    print("Volume USER01 not found")
```

## Common Operations

### Check Volume Status
```python
# Check if volume is online
vol_info = volumes.get_volume_info("USER01")
if vol_info.status == "ONLINE":
    print("Volume is online and available")
```

### Get Volume Statistics
```python
# Get comprehensive volume statistics
vol_info = volumes.get_volume_info("USER01")

print(f"Volume Statistics for {vol_info.name}:")
print(f"  Device Type: {vol_info.device_type}")
print(f"  Total Space: {vol_info.total_space} tracks")
print(f"  Used Space: {vol_info.used_space} tracks")
print(f"  Free Space: {vol_info.free_space} tracks")
print(f"  Largest Extent: {vol_info.largest_extent} tracks")
print(f"  Fragmentation: {calculate_fragmentation(vol_info)}")
```

### Find Volumes by Criteria
```python
# Find volumes matching specific criteria
def find_suitable_volumes(min_free_space, device_type=None):
    suitable = []
    for vol in volumes.list_volumes():
        vol_info = volumes.get_volume_info(vol.name)
        if vol_info.free_space >= min_free_space:
            if device_type is None or vol_info.device_type == device_type:
                suitable.append(vol_info)
    return suitable

# Find 3390 volumes with at least 10000 tracks free
volumes_found = find_suitable_volumes(10000, "3390")
```

## Volume Management Commands

Common operator commands for volume management:
```python
from zoautil_py import opercmd

# Display volume status
opercmd.execute("D U,VOL=USER01")

# Vary volume online
opercmd.execute("V USER01,ONLINE")

# Vary volume offline
opercmd.execute("V USER01,OFFLINE")
```

## Additional Resources

- [Official IBM volumes module documentation](https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-volumes-module)
- [z/OS DFSMS Using Data Sets](https://www.ibm.com/docs/en/zos)
- [DASD Device Types and Capacities](https://www.ibm.com/docs/en/zos)