# jobs Module

**Module:** `zoautil_py.jobs`

**Official Documentation:** https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-jobs-module

## Overview

The `jobs` module provides utilities for submitting, monitoring, and managing z/OS batch jobs. This module allows Python programs to interact with the z/OS job entry subsystem (JES).

## Key Capabilities

- Submit JCL jobs to JES
- Query job status and output
- Retrieve job logs and spool files
- Cancel running jobs
- List jobs by various criteria

## Common Functions

### Job Submission
Submit JCL to the z/OS job entry subsystem.

**Typical Usage:**
```python
from zoautil_py import jobs

# Submit JCL from string
jcl_content = """//MYJOB JOB ...
//STEP1 EXEC PGM=IEFBR14
"""
job_id = jobs.submit(jcl_content)
```

### Job Monitoring
Query and monitor job execution status.

**Typical Usage:**
```python
# Check job status
status = jobs.get_status(job_id)

# Wait for job completion
jobs.wait_for_completion(job_id)
```

### Job Output Retrieval
Retrieve job output and spool files.

**Typical Usage:**
```python
# Get job output
output = jobs.get_output(job_id)

# Get specific spool file
spool = jobs.get_spool_file(job_id, dd_name="SYSPRINT")
```

## Common Use Cases

1. **Submit and Monitor Job**
   ```python
   from zoautil_py import jobs
   
   # Submit job
   job_id = jobs.submit(jcl_string)
   
   # Wait for completion
   jobs.wait_for_completion(job_id)
   
   # Get results
   output = jobs.get_output(job_id)
   ```

2. **List Jobs**
   ```python
   # List jobs for current user
   job_list = jobs.list_jobs()
   
   # List jobs with specific prefix
   job_list = jobs.list_jobs(prefix="PROD*")
   ```

3. **Cancel Job**
   ```python
   # Cancel a running job
   jobs.cancel(job_id)
   ```

## Integration with Other Modules

The jobs module often works in conjunction with:
- **[datasets](./datasets.md)** - For reading JCL from datasets or writing output
- **[mvscmd](./mvscmd.md)** - For executing MVS commands related to jobs

## Best Practices

1. Always check job completion status before retrieving output
2. Handle job failures gracefully with appropriate error handling
3. Clean up job output when no longer needed
4. Use job name prefixes for easier job identification

## Additional Resources

- [Official IBM jobs module documentation](https://www.ibm.com/docs/en/zoau/1.4.x?topic=apis-python-api-jobs-module)
- [JCL and job submission examples](https://www.ibm.com/docs/en/zoau/1.4.x)