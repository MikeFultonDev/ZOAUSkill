# datasets Module

**Module:** `zoautil_py.datasets`

**Official Documentation:** https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-datasets-module

## Overview

The `datasets` module contains utilities needed to interact with and manipulate z/OS data sets. This module provides both a `Dataset` class and non-object-oriented functions for working with MVS datasets.

## Key Components

### Dataset Class

The `Dataset` class represents a z/OS dataset and provides methods for dataset operations.

**Constructor:**
```python
Dataset(name, organization=None, record_format=None, volume=None,
        block_size=None, record_length=None, total_space=None,
        used_space=None, last_referenced=None, type=None,
        allocated_extents=None, first_extent_size=None,
        secondary_space=None, used_directory_blocks=None,
        maximum_directory_blocks=None, encoding=None,
        serialize=None, next_record_char=None)
```

**Key Parameters:**
- `name` (str) - Name of the dataset (required)
- `organization` (str) - Dataset organization (PS, PO, etc.)
- `record_format` (str) - Record format (FB, VB, etc.)
- `volume` (str) - Volume the dataset resides on
- `block_size` (int) - Block size of the dataset
- `record_length` (int) - Record length of the dataset
- `type` (str) - Type of the dataset
- `encoding` (str) - Encoding of text content (exclusive to Python runtime)
- `serialize` (str) - Serialization method for read/write operations (exclusive to Python runtime)
- `next_record_char` (str) - New record character for serialization (exclusive to Python runtime)

### Dataset Methods

#### write()
```python
Dataset.write(content, member_name="", append=False, encoding=None,
              serialize=None, next_record_char=None, max_record_length=None,
              fill_char=" ", validate_record_length=True) -> None
```

Writes encoded text content to a z/OS dataset.

**Parameters:**
- `content` (str) - Content to write
- `member_name` (str) - Member to write to (for PDS)
- `encoding` (str) - Encoding character scheme (defaults to cp1047)
- `append` (bool) - Whether to append to existing content
- `serialize` (str) - Serialization method
- `next_record_char` (str) - New record character
- `max_record_length` (int) - Maximum record length
- `fill_char` (str) - Fill character for padding
- `validate_record_length` (bool) - Whether to validate record length

**Returns:** None

## Module Functions

The module also provides non-object-oriented functions for dataset operations:

### list_datasets()
Lists datasets matching a pattern.

**New in v1.3:** The `name_only` argument was removed; function now returns a single type.

**Example:**
```python
datasets.list_datasets("ZOAUSER.TEST.*")
```

Returns a list of Dataset objects matching the pattern.

## Common Use Cases

1. **Listing Datasets**
   ```python
   from zoautil_py import datasets
   dataset_list = datasets.list_datasets("USER.PROD.*")
   ```

2. **Creating Dataset Object**
   ```python
   ds = datasets.Dataset("USER.TEST.DATA")
   ```

3. **Writing to Dataset**
   ```python
   ds = datasets.Dataset("USER.TEST.OUTPUT")
   ds.write("Hello from ZOAU", encoding="cp1047")
   ```

## Version Notes

### ZOAU v1.3 Changes
- The `list_datasets()` function's `name_only` argument was removed
- Function now returns a single type instead of multiple types

## Related Modules

- **[members](./members.md)** - For working with PDS members
- **[volumes](./volumes.md)** - For volume-level operations

## Additional Resources

- [Official IBM datasets module documentation](https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-datasets-module)
- [Dataset examples and tutorials](https://www.ibm.com/docs/en/zoau/1.4.x)