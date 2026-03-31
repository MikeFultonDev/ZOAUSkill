# zsystem Module

**Module:** `zoautil_py.zsystem`

**Official Documentation:** https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-zsystem-module

## Overview

The `zsystem` module provides system-level operations and utilities for interacting with z/OS system resources. This module offers functions for querying system information, managing system resources, and performing system-level operations.

## Key Capabilities

- Query system information
- Get system configuration
- Access system resources
- Retrieve system status
- Manage system parameters
- Execute system-level operations

## Common Functions

### System Information

#### get_system_info()
Retrieve general z/OS system information.

**Typical Usage:**
```python
from zoautil_py import zsystem

# Get system information
sys_info = zsystem.get_system_info()

print(f"System Name: {sys_info.name}")
print(f"z/OS Version: {sys_info.version}")
print(f"System ID: {sys_info.sysid}")
```

#### get_hostname()
Get the system hostname.

**Typical Usage:**
```python
from zoautil_py import zsystem

hostname = zsystem.get_hostname()
print(f"Hostname: {hostname}")
```

#### get_system_symbols()
Retrieve system symbols and their values.

**Typical Usage:**
```python
from zoautil_py import zsystem

symbols = zsystem.get_system_symbols()
for symbol, value in symbols.items():
    print(f"{symbol} = {value}")
```

### System Resources

#### get_cpu_info()
Get CPU information and utilization.

**Typical Usage:**
```python
from zoautil_py import zsystem

cpu_info = zsystem.get_cpu_info()
print(f"CPU Count: {cpu_info.count}")
print(f"CPU Utilization: {cpu_info.utilization}%")
```

#### get_memory_info()
Get system memory information.

**Typical Usage:**
```python
from zoautil_py import zsystem

mem_info = zsystem.get_memory_info()
print(f"Total Memory: {mem_info.total} MB")
print(f"Available Memory: {mem_info.available} MB")
print(f"Used Memory: {mem_info.used} MB")
```

#### get_storage_info()
Get storage subsystem information.

**Typical Usage:**
```python
from zoautil_py import zsystem

storage_info = zsystem.get_storage_info()
print(f"Total Storage: {storage_info.total}")
print(f"Available Storage: {storage_info.available}")
```

## Common Use Cases

### 1. System Health Check
```python
from zoautil_py import zsystem

def check_system_health():
    """Perform basic system health check"""
    
    # Check CPU
    cpu_info = zsystem.get_cpu_info()
    if cpu_info.utilization > 90:
        print("WARNING: High CPU utilization")
    
    # Check Memory
    mem_info = zsystem.get_memory_info()
    mem_used_percent = (mem_info.used / mem_info.total) * 100
    if mem_used_percent > 85:
        print("WARNING: High memory usage")
    
    # Check System Status
    sys_info = zsystem.get_system_info()
    print(f"System {sys_info.name} is operational")
    
    return True
```

### 2. System Information Report
```python
from zoautil_py import zsystem

def generate_system_report():
    """Generate comprehensive system report"""
    
    sys_info = zsystem.get_system_info()
    cpu_info = zsystem.get_cpu_info()
    mem_info = zsystem.get_memory_info()
    
    report = f"""
    System Report
    =============
    System Name: {sys_info.name}
    z/OS Version: {sys_info.version}
    Hostname: {zsystem.get_hostname()}
    
    CPU Information:
    - Count: {cpu_info.count}
    - Utilization: {cpu_info.utilization}%
    
    Memory Information:
    - Total: {mem_info.total} MB
    - Used: {mem_info.used} MB
    - Available: {mem_info.available} MB
    """
    
    return report
```

### 3. Monitor System Resources
```python
from zoautil_py import zsystem
import time

def monitor_resources(duration=60, interval=5):
    """Monitor system resources over time"""
    
    end_time = time.time() + duration
    
    while time.time() < end_time:
        cpu_info = zsystem.get_cpu_info()
        mem_info = zsystem.get_memory_info()
        
        timestamp = time.strftime("%Y-%m-%d %H:%M:%S")
        print(f"{timestamp} - CPU: {cpu_info.utilization}%, "
              f"Memory: {mem_info.used}/{mem_info.total} MB")
        
        time.sleep(interval)
```

### 4. System Configuration Validation
```python
from zoautil_py import zsystem

def validate_system_config():
    """Validate system meets application requirements"""
    
    sys_info = zsystem.get_system_info()
    cpu_info = zsystem.get_cpu_info()
    mem_info = zsystem.get_memory_info()
    
    # Check minimum requirements
    min_cpus = 4
    min_memory = 8192  # MB
    
    if cpu_info.count < min_cpus:
        print(f"ERROR: Insufficient CPUs (need {min_cpus}, have {cpu_info.count})")
        return False
    
    if mem_info.total < min_memory:
        print(f"ERROR: Insufficient memory (need {min_memory}MB, have {mem_info.total}MB)")
        return False
    
    print("System configuration validated successfully")
    return True
```

### 5. Get System Symbols for JCL
```python
from zoautil_py import zsystem

def get_jcl_symbols():
    """Get system symbols for use in JCL"""
    
    symbols = zsystem.get_system_symbols()
    
    # Common system symbols
    sysname = symbols.get('SYSNAME', 'UNKNOWN')
    sysplex = symbols.get('SYSPLEX', 'UNKNOWN')
    lpar = symbols.get('LPAR', 'UNKNOWN')
    
    print(f"System Name: {sysname}")
    print(f"Sysplex: {sysplex}")
    print(f"LPAR: {lpar}")
    
    return symbols
```

## System Attributes

### System Information Attributes
- `name` - System name
- `version` - z/OS version
- `release` - z/OS release
- `sysid` - System identifier
- `sysplex` - Sysplex name
- `lpar` - LPAR name
- `timezone` - System timezone

### CPU Information Attributes
- `count` - Number of CPUs
- `utilization` - CPU utilization percentage
- `type` - CPU type/model
- `speed` - CPU speed

### Memory Information Attributes
- `total` - Total memory
- `used` - Used memory
- `available` - Available memory
- `cached` - Cached memory
- `buffers` - Buffer memory

## Integration with Other Modules

The zsystem module works with:
- **[opercmd](./opercmd.md)** - For system commands
- **[mvscmd](./mvscmd.md)** - For MVS commands
- **[volumes](./volumes.md)** - For storage information
- **[jobs](./jobs.md)** - For workload information

## System Symbols

Common z/OS system symbols:
- `&SYSNAME` - System name
- `&SYSPLEX` - Sysplex name
- `&LPAR` - LPAR name
- `&SYSCLONE` - System clone identifier
- `&SYSALVL` - System architecture level

**Usage:**
```python
from zoautil_py import zsystem

symbols = zsystem.get_system_symbols()
sysname = symbols.get('SYSNAME')
print(f"Running on system: {sysname}")
```

## Performance Monitoring

```python
from zoautil_py import zsystem

def get_performance_metrics():
    """Get current performance metrics"""
    
    metrics = {
        'cpu': zsystem.get_cpu_info(),
        'memory': zsystem.get_memory_info(),
        'storage': zsystem.get_storage_info()
    }
    
    return metrics
```

## Best Practices

1. **Cache System Information**
   ```python
   # Cache static information
   _system_info = None
   
   def get_cached_system_info():
       global _system_info
       if _system_info is None:
           _system_info = zsystem.get_system_info()
       return _system_info
   ```

2. **Handle Unavailable Information**
   ```python
   try:
       cpu_info = zsystem.get_cpu_info()
   except Exception as e:
       print(f"CPU information unavailable: {e}")
       cpu_info = None
   ```

3. **Monitor Resource Trends**
   ```python
   # Track resource usage over time
   history = []
   
   def track_resources():
       cpu = zsystem.get_cpu_info()
       mem = zsystem.get_memory_info()
       history.append({
           'timestamp': time.time(),
           'cpu': cpu.utilization,
           'memory': mem.used
       })
   ```

4. **Use System Symbols Appropriately**
   ```python
   # Get symbols once and reuse
   symbols = zsystem.get_system_symbols()
   sysname = symbols.get('SYSNAME', 'UNKNOWN')
   ```

## Error Handling

```python
from zoautil_py import zsystem
from zoautil_py.exceptions import ZOAUException

try:
    sys_info = zsystem.get_system_info()
    print(f"System: {sys_info.name}")
except ZOAUException as e:
    print(f"Error getting system information: {e}")
except Exception as e:
    print(f"Unexpected error: {e}")
```

## Security Considerations

- System information queries may require specific permissions
- Some operations may be restricted based on user authority
- Always validate user permissions before exposing system information
- Be cautious about logging sensitive system information

## Additional Resources

- [Official IBM zsystem module documentation](https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-zsystem-module)
- [z/OS System Commands](https://www.ibm.com/docs/en/zos)
- [z/OS Performance Management](https://www.ibm.com/docs/en/zos)
- [z/OS System Symbols](https://www.ibm.com/docs/en/zos)