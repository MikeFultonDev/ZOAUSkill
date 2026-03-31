# ZOAU Python API Documentation Index

## Quick Navigation

- **[README](./README.md)** - Overview and getting started
- **[Quick Reference](./QUICK_REFERENCE.md)** - Common operations and code snippets

## Core Modules

### Data Management
- **[datasets](./modules/datasets.md)** - Dataset operations and management
  - Dataset class and methods
  - List, create, read, write datasets
  - Dataset attributes and properties
  
- **[members](./modules/members.md)** - PDS member operations
  - List, read, write PDS members
  - Member attributes and statistics
  - Copy and manage members

- **[gdgs](./modules/gdgs.md)** - Generation Data Group management
  - Create and manage GDG bases
  - Access generations (relative and absolute)
  - GDG attributes and limits

- **[volumes](./modules/volumes.md)** - Volume management
  - List and query volumes
  - Check volume space and capacity
  - Volume attributes and status

### Job Management
- **[jobs](./modules/jobs.md)** - Job submission and monitoring
  - Submit JCL jobs
  - Monitor job status
  - Retrieve job output
  - Cancel jobs

### Command Execution
- **[mvscmd](./modules/mvscmd.md)** - MVS command execution
  - Execute TSO commands
  - Execute ISPF commands
  - Run MVS utilities
  - Capture command output

- **[opercmd](./modules/opercmd.md)** - Operator command execution
  - Execute z/OS operator commands
  - System management commands
  - Display commands
  - Control commands

### System and I/O
- **[zsystem](./modules/zsystem.md)** - System-level operations
  - Query system information
  - Get system resources (CPU, memory)
  - Access system symbols
  - System configuration

- **[zoau_io](./modules/zoau_io.md)** - I/O operations
  - Read and write with encoding
  - Handle serialization
  - Stream processing
  - Record-oriented I/O

### Supporting Components
- **[exceptions](./modules/exceptions.md)** - Exception classes
  - ZOAUException (base)
  - DatasetException
  - MemberException
  - JobException
  - CommandException
  - VolumeException
  - GDGException

- **[classes](./modules/classes.md)** - Core classes
  - Dataset class
  - Member class
  - Job class
  - Volume class
  - GDG class

## Documentation by Use Case

### Working with Datasets
1. [List datasets](./modules/datasets.md#listing-datasets)
2. [Create datasets](./modules/datasets.md#dataset-class)
3. [Read dataset content](./modules/datasets.md#dataset-methods)
4. [Write to datasets](./modules/datasets.md#write)
5. [Dataset attributes](./modules/datasets.md#key-parameters)

### Working with PDS Members
1. [List members](./modules/members.md#listing-members)
2. [Read member content](./modules/members.md#reading-members)
3. [Write to members](./modules/members.md#writing-members)
4. [Copy members](./modules/members.md#common-use-cases)
5. [Member statistics](./modules/members.md#member-attributes)

### Job Operations
1. [Submit jobs](./modules/jobs.md#job-submission)
2. [Monitor job status](./modules/jobs.md#job-monitoring)
3. [Retrieve job output](./modules/jobs.md#job-output-retrieval)
4. [Cancel jobs](./modules/jobs.md#common-use-cases)
5. [List jobs](./modules/jobs.md#common-use-cases)

### Command Execution
1. [Execute MVS commands](./modules/mvscmd.md#execute)
2. [Execute operator commands](./modules/opercmd.md#execute)
3. [Handle command output](./modules/mvscmd.md#return-values)
4. [Check return codes](./modules/mvscmd.md#error-handling)
5. [Common commands](./modules/mvscmd.md#common-mvs-commands)

### GDG Management
1. [Create GDG base](./modules/gdgs.md#creating-gdg-base)
2. [List generations](./modules/gdgs.md#listing-generations)
3. [Access generations](./modules/gdgs.md#accessing-generations)
4. [GDG parameters](./modules/gdgs.md#gdg-parameters)
5. [Generation naming](./modules/gdgs.md#generation-naming)

### Volume Management
1. [List volumes](./modules/volumes.md#listing-volumes)
2. [Get volume information](./modules/volumes.md#getting-volume-information)
3. [Check volume space](./modules/volumes.md#checking-volume-space)
4. [List datasets on volume](./modules/volumes.md#common-use-cases)
5. [Volume attributes](./modules/volumes.md#volume-attributes)

### I/O Operations
1. [Read with encoding](./modules/zoau_io.md#read)
2. [Write with encoding](./modules/zoau_io.md#write)
3. [Handle serialization](./modules/zoau_io.md#serialization-methods)
4. [Stream processing](./modules/zoau_io.md#stream-processing)
5. [Binary data](./modules/zoau_io.md#binary-data-handling)

### System Operations
1. [Get system information](./modules/zsystem.md#system-information)
2. [Query system resources](./modules/zsystem.md#system-resources)
3. [Access system symbols](./modules/zsystem.md#system-symbols)
4. [Monitor resources](./modules/zsystem.md#performance-monitoring)
5. [System health checks](./modules/zsystem.md#common-use-cases)

### Error Handling
1. [Exception hierarchy](./modules/exceptions.md#exception-hierarchy)
2. [Catch specific exceptions](./modules/exceptions.md#error-handling-patterns)
3. [Exception attributes](./modules/exceptions.md#exception-attributes)
4. [Common error scenarios](./modules/exceptions.md#common-error-scenarios)
5. [Best practices](./modules/exceptions.md#best-practices)

## Code Examples by Task

### Basic Operations
- [List and read datasets](./QUICK_REFERENCE.md#dataset-operations)
- [Submit and monitor jobs](./QUICK_REFERENCE.md#job-operations)
- [Work with PDS members](./QUICK_REFERENCE.md#pds-member-operations)
- [Execute commands](./QUICK_REFERENCE.md#command-execution)

### Advanced Operations
- [GDG management](./QUICK_REFERENCE.md#gdg-operations)
- [Volume operations](./QUICK_REFERENCE.md#volume-operations)
- [I/O with encoding](./QUICK_REFERENCE.md#io-operations)
- [System monitoring](./QUICK_REFERENCE.md#system-operations)

### Common Patterns
- [Error handling](./QUICK_REFERENCE.md#error-handling)
- [Check before operation](./QUICK_REFERENCE.md#check-before-operation)
- [Batch processing](./QUICK_REFERENCE.md#batch-processing)
- [Resource monitoring](./QUICK_REFERENCE.md#resource-monitoring)

## Reference Information

### Encoding
- [Encoding reference table](./QUICK_REFERENCE.md#encoding-reference)
- [EBCDIC vs ASCII](./modules/zoau_io.md#encoding-support)
- [Encoding conversion](./modules/zoau_io.md#encoding-conversion)

### Return Codes
- [Checking return codes](./QUICK_REFERENCE.md#return-code-checking)
- [Command return values](./modules/mvscmd.md#return-values)
- [Error handling](./modules/exceptions.md)

### Best Practices
- [General best practices](./QUICK_REFERENCE.md#best-practices)
- [Dataset best practices](./modules/datasets.md#best-practices)
- [Job best practices](./modules/jobs.md#best-practices)
- [Command best practices](./modules/mvscmd.md#best-practices)
- [Error handling best practices](./modules/exceptions.md#best-practices)

## Module Cross-Reference

### Modules that Work Together
- **datasets + members**: Working with partitioned datasets
- **datasets + gdgs**: Managing generation data groups
- **jobs + datasets**: Job submission with dataset I/O
- **mvscmd + opercmd**: Comprehensive command execution
- **volumes + datasets**: Volume-aware dataset allocation
- **zoau_io + datasets**: Advanced I/O operations
- **zsystem + all modules**: System-aware operations

### Common Integration Patterns
1. **Dataset → Member**: Access PDS members
2. **Job → Dataset**: Read JCL, write output
3. **Command → Dataset**: Command results to dataset
4. **GDG → Dataset**: Generation as dataset
5. **Volume → Dataset**: Volume-specific operations

## Getting Started

### For New Users
1. Start with [README](./README.md) for overview
2. Review [Quick Reference](./QUICK_REFERENCE.md) for common operations
3. Explore individual [module documentation](./modules/)
4. Try [code examples](./QUICK_REFERENCE.md#common-operations-by-task)

### For Specific Tasks
1. Identify your task in the [Use Case Index](#documentation-by-use-case)
2. Navigate to the relevant module documentation
3. Review the [code examples](./QUICK_REFERENCE.md)
4. Check [error handling](./modules/exceptions.md) patterns

### For Reference
1. Use [Quick Reference](./QUICK_REFERENCE.md) for syntax
2. Check [module documentation](./modules/) for details
3. Review [best practices](#best-practices)
4. Consult [official IBM documentation](https://www.ibm.com/docs/en/zoau/1.4.x)

## Additional Resources

### Official Documentation
- [IBM ZOAU Documentation](https://www.ibm.com/docs/en/zoau/1.4.x)
- [ZOAU Python APIs](https://www.ibm.com/docs/en/zoau/1.4.x?topic=python-apis)
- [Installation Guide](https://www.ibm.com/docs/en/zoau/1.4.x?topic=configuring-zoau)
- [Migration Guide](https://www.ibm.com/docs/en/zoau/1.4.x)

### z/OS Resources
- [z/OS Documentation](https://www.ibm.com/docs/en/zos)
- [TSO/E Command Reference](https://www.ibm.com/docs/en/zos)
- [MVS System Commands](https://www.ibm.com/docs/en/zos)
- [JCL Reference](https://www.ibm.com/docs/en/zos)

## Version Information

- **ZOAU Version**: 1.4.x
- **Documentation Last Updated**: 2025-10-17
- **Python Version**: 3.x required

## Copyright Notice

This reference guide provides summaries and structural information about the ZOAU Python APIs. For complete, authoritative documentation, always refer to the official IBM documentation.

IBM, z/OS, and ZOAU are trademarks of International Business Machines Corporation.