# gdgs Module

**Module:** `zoautil_py.gdgs`

**Official Documentation:** https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-gdgs-module

## Overview

The `gdgs` module provides utilities for working with Generation Data Groups (GDGs) on z/OS. GDGs are collections of related datasets that are organized chronologically, with each dataset called a generation.

## Key Capabilities

- Create GDG bases
- List GDG generations
- Access specific generations
- Manage GDG attributes
- Delete GDG bases and generations

## GDG Concepts

### What is a GDG?
A Generation Data Group (GDG) is a group of chronologically related datasets that can be referenced collectively or individually. Each dataset in the group is called a generation.

### Generation Naming
- **Absolute generation:** `GDG.BASE.G0001V00` (actual dataset name)
- **Relative generation:** `GDG.BASE(0)` (current generation)
- **Relative generation:** `GDG.BASE(-1)` (previous generation)
- **Relative generation:** `GDG.BASE(+1)` (next generation to be created)

## Common Functions

### Creating GDG Base
Create a new GDG base definition.

**Typical Usage:**
```python
from zoautil_py import gdgs

# Create GDG base
gdgs.create_gdg_base(
    name="USER.BACKUP.GDG",
    limit=10,
    scratch=True,
    empty=False
)
```

### Listing Generations
List all generations in a GDG.

**Typical Usage:**
```python
# List all generations
generations = gdgs.list_generations("USER.BACKUP.GDG")

# Process each generation
for gen in generations:
    print(f"Generation: {gen.name}, Created: {gen.created}")
```

### Accessing Generations
Access specific generations by relative or absolute reference.

**Typical Usage:**
```python
# Get current generation (0)
current = gdgs.get_generation("USER.BACKUP.GDG", 0)

# Get previous generation (-1)
previous = gdgs.get_generation("USER.BACKUP.GDG", -1)
```

## Common Use Cases

1. **Create and Manage Daily Backups**
   ```python
   from zoautil_py import gdgs, datasets
   
   # Create GDG base for daily backups
   gdg_base = "USER.DAILY.BACKUP"
   gdgs.create_gdg_base(gdg_base, limit=7, scratch=True)
   
   # Create new generation
   new_gen = f"{gdg_base}(+1)"
   ds = datasets.Dataset(new_gen)
   ds.write("Backup data for today")
   ```

2. **Process Historical Generations**
   ```python
   # Process last 5 generations
   gdg_base = "USER.TRANSACTION.LOG"
   
   for i in range(-4, 1):  # -4 to 0
       try:
           gen = gdgs.get_generation(gdg_base, i)
           print(f"Processing generation {i}: {gen.name}")
           # Process the generation data
       except Exception as e:
           print(f"Generation {i} not found")
   ```

3. **Cleanup Old Generations**
   ```python
   # Delete GDG base and all generations
   gdgs.delete_gdg_base("USER.OLD.GDG", force=True)
   ```

4. **List and Analyze Generations**
   ```python
   # Get information about all generations
   gdg_base = "USER.REPORT.GDG"
   generations = gdgs.list_generations(gdg_base)
   
   print(f"Total generations: {len(generations)}")
   for gen in generations:
       print(f"  {gen.name}")
       print(f"    Created: {gen.created}")
       print(f"    Size: {gen.size}")
   ```

## GDG Attributes

### GDG Base Attributes
- `name` - GDG base name
- `limit` - Maximum number of generations to keep
- `scratch` - Whether to scratch (delete) datasets when rolled off
- `empty` - Whether to allow empty GDG base
- `extended` - Whether to use extended format

### Generation Attributes
- `name` - Absolute generation name
- `generation_number` - Generation number (G0001V00)
- `created` - Creation date/time
- `referenced` - Last reference date
- `size` - Dataset size

## GDG Parameters

### LIMIT
Specifies the maximum number of generations to maintain.
```python
# Keep last 30 generations
gdgs.create_gdg_base("USER.MONTHLY.GDG", limit=30)
```

### SCRATCH vs NOSCRATCH
- **SCRATCH:** Datasets are deleted when rolled off
- **NOSCRATCH:** Datasets are uncataloged but not deleted

```python
# Auto-delete old generations
gdgs.create_gdg_base("USER.TEMP.GDG", limit=5, scratch=True)

# Keep datasets after roll-off
gdgs.create_gdg_base("USER.ARCHIVE.GDG", limit=100, scratch=False)
```

### EMPTY vs NOEMPTY
- **EMPTY:** GDG base can exist with no generations
- **NOEMPTY:** At least one generation must exist

```python
# Allow empty GDG
gdgs.create_gdg_base("USER.NEW.GDG", limit=10, empty=True)
```

## Integration with Other Modules

The gdgs module works with:
- **[datasets](./datasets.md)** - For working with generation datasets
- **[mvscmd](./mvscmd.md)** - For IDCAMS GDG operations
- **[jobs](./jobs.md)** - For batch processing of generations

## Best Practices

1. Choose appropriate LIMIT based on retention requirements
2. Use SCRATCH for temporary data to save space
3. Use NOSCRATCH for archival data
4. Document GDG naming conventions
5. Monitor GDG space usage
6. Plan for generation rollover in batch jobs
7. Use relative generation numbers in JCL for flexibility

## Error Handling

```python
from zoautil_py import gdgs

try:
    # Try to access a generation
    gen = gdgs.get_generation("USER.BACKUP.GDG", -1)
except Exception as e:
    print(f"Generation not found: {e}")

# Check if GDG base exists
try:
    generations = gdgs.list_generations("USER.BACKUP.GDG")
    if len(generations) > 0:
        print(f"GDG has {len(generations)} generations")
except Exception as e:
    print(f"GDG base does not exist: {e}")
```

## Common Operations

### Delete GDG Base
```python
# Delete GDG base and all generations
gdgs.delete_gdg_base("USER.OLD.GDG", force=True)

# Delete GDG base only (must be empty)
gdgs.delete_gdg_base("USER.EMPTY.GDG", force=False)
```

### Modify GDG Base
```python
# Modify GDG limit
gdgs.modify_gdg_base("USER.BACKUP.GDG", limit=20)
```

## Additional Resources

- [Official IBM gdgs module documentation](https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-gdgs-module)
- [z/OS DFSMS Using Data Sets](https://www.ibm.com/docs/en/zos)
- [IDCAMS GDG Commands](https://www.ibm.com/docs/en/zos)