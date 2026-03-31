# ZOAU Python API Reference Guide

## Overview

This repository contains a structured reference guide for IBM Z Open Automation Utilities (ZOAU) Python APIs version 1.4.x. ZOAU provides Python APIs for working with z/OS MVS assets.

**Official Documentation:** https://www.ibm.com/docs/en/zoau/1.4.x?topic=python-apis

## What is ZOAU?

Z Open Automation Utilities (ZOAU) is a set of Python APIs that run on z/OS for working with MVS assets. When you install the ZOAU Python language pack, you get access to the ZOAU Python application program interfaces (APIs).

## Module Structure

The ZOAU Python APIs include the following modules:

1. **[datasets](./modules/datasets.md)** - Utilities for interacting with and manipulating z/OS data sets
2. **[exceptions](./modules/exceptions.md)** - Exception classes for ZOAU operations
3. **[gdgs](./modules/gdgs.md)** - Generation Data Group (GDG) management
4. **[members](./modules/members.md)** - Partitioned data set (PDS) member operations
5. **[jobs](./modules/jobs.md)** - z/OS job submission and management
6. **[mvscmd](./modules/mvscmd.md)** - Execute MVS commands
7. **[opercmd](./modules/opercmd.md)** - Execute operator commands
8. **[volumes](./modules/volumes.md)** - Volume management operations

## Additional Components

- **[classes](./modules/classes.md)** - Core classes used across modules
- **[zoau_io](./modules/zoau_io.md)** - I/O operations
- **[zsystem](./modules/zsystem.md)** - System-level operations

## Installation

Refer to the official IBM documentation for installation instructions:
https://www.ibm.com/docs/en/zoau/1.4.x?topic=configuring-zoau

## Version Information

- **ZOAU Version:** 1.4.x
- **Last Documentation Update:** 2025-10-17

## Important Notes

- ZOAU v1.3 introduced new capabilities and breaking changes from previous versions
- Migration from v1.2.x or earlier requires careful review of changes
- See official migration guide: https://www.ibm.com/docs/en/zoau/1.4.x

## Usage Pattern

```python
# Import ZOAU modules
from zoautil_py import datasets, jobs, mvscmd

# Example: List datasets
dataset_list = datasets.list_datasets("USER.TEST.*")

# Example: Submit a job
job_id = jobs.submit("//MYJOB JCL...")

# Example: Execute MVS command
result = mvscmd.execute("LISTCAT")
```

## Copyright Notice

This reference guide provides summaries and structural information about the ZOAU Python APIs. For complete, authoritative documentation, always refer to the official IBM documentation at:
https://www.ibm.com/docs/en/zoau/1.4.x

IBM, z/OS, and ZOAU are trademarks of International Business Machines Corporation.