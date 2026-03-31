# zoau_io Module

**Module:** `zoautil_py.zoau_io`

**Official Documentation:** https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-zoau-io-module

## Overview

The `zoau_io` module provides I/O (Input/Output) operations for working with z/OS datasets and files. This module offers specialized functions for reading and writing data with proper encoding and serialization for z/OS environments.

## Key Capabilities

- Read data from z/OS datasets
- Write data to z/OS datasets
- Handle encoding conversions (EBCDIC/ASCII)
- Manage serialization formats
- Stream large datasets efficiently
- Handle record-oriented I/O

## Encoding Support

### Common Encodings
- **cp1047** - EBCDIC code page (default for z/OS)
- **cp037** - EBCDIC code page (US)
- **utf-8** - Unicode UTF-8
- **ascii** - ASCII encoding
- **iso8859-1** - Latin-1 encoding

### Encoding Conversion
```python
from zoautil_py import zoau_io

# Read with EBCDIC encoding
content = zoau_io.read("USER.TEST.DATA", encoding="cp1047")

# Write with UTF-8 encoding
zoau_io.write("USER.TEST.DATA", "content", encoding="utf-8")
```

## Serialization Methods

### Record-Based Serialization
- **None** - No serialization (raw records)
- **text** - Text serialization with newlines
- **json** - JSON serialization
- **pickle** - Python pickle serialization

### Serialization Examples
```python
from zoautil_py import zoau_io

# Text serialization (adds newlines between records)
content = zoau_io.read("USER.TEST.DATA", serialize="text")

# JSON serialization
data = {"key": "value"}
zoau_io.write("USER.TEST.DATA", data, serialize="json")
```

## Common Functions

### read()
Read content from a z/OS dataset.

**Typical Usage:**
```python
from zoautil_py import zoau_io

# Basic read
content = zoau_io.read("USER.TEST.DATA")

# Read with encoding
content = zoau_io.read("USER.TEST.DATA", encoding="cp1047")

# Read with serialization
content = zoau_io.read("USER.TEST.DATA", serialize="text")

# Read specific member
content = zoau_io.read("USER.SOURCE.LIB(MEMBER01)")
```

### write()
Write content to a z/OS dataset.

**Typical Usage:**
```python
from zoautil_py import zoau_io

# Basic write
zoau_io.write("USER.TEST.DATA", "Hello from ZOAU")

# Write with encoding
zoau_io.write("USER.TEST.DATA", "content", encoding="cp1047")

# Append to dataset
zoau_io.write("USER.TEST.DATA", "more content", append=True)

# Write to member
zoau_io.write("USER.SOURCE.LIB(MEMBER01)", "program code")
```

### read_lines()
Read dataset as a list of lines.

**Typical Usage:**
```python
from zoautil_py import zoau_io

# Read all lines
lines = zoau_io.read_lines("USER.TEST.DATA")
for line in lines:
    print(line)

# Read with encoding
lines = zoau_io.read_lines("USER.TEST.DATA", encoding="cp1047")
```

### write_lines()
Write a list of lines to a dataset.

**Typical Usage:**
```python
from zoautil_py import zoau_io

# Write multiple lines
lines = [
    "Line 1",
    "Line 2",
    "Line 3"
]
zoau_io.write_lines("USER.TEST.DATA", lines)
```

## Common Use Cases

### 1. Read and Process Text Data
```python
from zoautil_py import zoau_io

# Read text file
content = zoau_io.read("USER.TEXT.DATA", encoding="cp1047")

# Process content
lines = content.splitlines()
for line in lines:
    # Process each line
    print(line.strip())
```

### 2. Write Log Data
```python
from zoautil_py import zoau_io
from datetime import datetime

# Append log entry
timestamp = datetime.now().isoformat()
log_entry = f"{timestamp} - Application started\n"
zoau_io.write("USER.APP.LOG", log_entry, append=True, encoding="cp1047")
```

### 3. Copy Dataset with Encoding Conversion
```python
from zoautil_py import zoau_io

# Read from EBCDIC dataset
content = zoau_io.read("USER.EBCDIC.DATA", encoding="cp1047")

# Write to UTF-8 dataset
zoau_io.write("USER.UTF8.DATA", content, encoding="utf-8")
```

### 4. Process Large Datasets
```python
from zoautil_py import zoau_io

# Read in chunks for large datasets
def process_large_dataset(dataset_name):
    lines = zoau_io.read_lines(dataset_name, encoding="cp1047")
    
    batch = []
    batch_size = 1000
    
    for line in lines:
        batch.append(line)
        if len(batch) >= batch_size:
            # Process batch
            process_batch(batch)
            batch = []
    
    # Process remaining
    if batch:
        process_batch(batch)
```

### 5. JSON Data Exchange
```python
from zoautil_py import zoau_io
import json

# Write JSON data
data = {
    "application": "MyApp",
    "version": "1.0",
    "config": {
        "timeout": 30,
        "retries": 3
    }
}
zoau_io.write("USER.CONFIG.JSON", json.dumps(data), encoding="utf-8")

# Read JSON data
content = zoau_io.read("USER.CONFIG.JSON", encoding="utf-8")
config = json.loads(content)
```

## Record Format Handling

### Fixed Block (FB)
```python
# Write fixed-length records
record_length = 80
content = "Data".ljust(record_length)  # Pad to record length
zoau_io.write("USER.FB.DATA", content)
```

### Variable Block (VB)
```python
# Write variable-length records
lines = ["Short line", "A much longer line of text"]
zoau_io.write_lines("USER.VB.DATA", lines)
```

## Binary Data Handling

```python
from zoautil_py import zoau_io

# Read binary data
binary_data = zoau_io.read("USER.BINARY.DATA", encoding=None)

# Write binary data
zoau_io.write("USER.BINARY.DATA", binary_data, encoding=None)
```

## Stream Processing

### Reading Streams
```python
from zoautil_py import zoau_io

# Process dataset as stream
with zoau_io.open("USER.TEST.DATA", mode="r", encoding="cp1047") as f:
    for line in f:
        process_line(line)
```

### Writing Streams
```python
from zoautil_py import zoau_io

# Write to dataset as stream
with zoau_io.open("USER.OUTPUT.DATA", mode="w", encoding="cp1047") as f:
    for item in data_source:
        f.write(f"{item}\n")
```

## Error Handling

```python
from zoautil_py import zoau_io
from zoautil_py.exceptions import ZOAUException

try:
    content = zoau_io.read("USER.TEST.DATA", encoding="cp1047")
except ZOAUException as e:
    print(f"Error reading dataset: {e}")

# Check before reading
from zoautil_py import datasets
if datasets.Dataset("USER.TEST.DATA").exists():
    content = zoau_io.read("USER.TEST.DATA")
```

## Best Practices

1. **Always Specify Encoding**
   ```python
   # Explicit encoding is better
   content = zoau_io.read("USER.DATA", encoding="cp1047")
   ```

2. **Use Appropriate Serialization**
   ```python
   # For text data
   content = zoau_io.read("USER.TEXT", serialize="text")
   
   # For structured data
   data = zoau_io.read("USER.JSON", serialize="json")
   ```

3. **Handle Large Files Efficiently**
   ```python
   # Use line-by-line processing for large files
   for line in zoau_io.read_lines("USER.LARGE.DATA"):
       process_line(line)
   ```

4. **Validate Record Lengths**
   ```python
   # For fixed-block datasets
   record_length = 80
   content = data.ljust(record_length)[:record_length]
   zoau_io.write("USER.FB.DATA", content)
   ```

## Integration with Other Modules

The zoau_io module complements:
- **[datasets](./datasets.md)** - Dataset operations
- **[members](./members.md)** - PDS member I/O
- **[jobs](./jobs.md)** - Job output retrieval

## Performance Considerations

1. **Buffering:** Use appropriate buffer sizes for large datasets
2. **Encoding:** Minimize encoding conversions
3. **Streaming:** Use streaming for large files
4. **Batch Processing:** Process records in batches

## Additional Resources

- [Official IBM zoau_io module documentation](https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-zoau-io-module)
- [z/OS Character Encoding](https://www.ibm.com/docs/en/zos)
- [Python I/O Best Practices](https://docs.python.org/3/library/io.html)