#!/usr/bin/env python3
"""
ZOAU Dataset Members Listing Example

This script demonstrates how to use Z Open Automation Utilities (ZOAU) to list
all members of a partitioned dataset (PDS or PDSE) on z/OS.

Usage:
    python example_list_members.py <dataset_name>
    
Example:
    python example_list_members.py USER.SOURCE.LIB
    python example_list_members.py SYS1.PROCLIB

Requirements:
    - ZOAU must be installed and configured on z/OS
    - Python 3.6 or higher
    - zoautil_py package must be available

Author: ZOAU Example
"""

import sys
from zoautil_py import members


def list_dataset_members(dataset_name):
    """
    List all members of a partitioned dataset and display their information.
    
    Args:
        dataset_name (str): The name of the PDS/PDSE to list members from
        
    Returns:
        list: List of member objects, or empty list if error occurs
    """
    try:
        # Use ZOAU's members.list_members() to get all members
        print(f"\nListing members of dataset: {dataset_name}")
        print("-" * 70)
        
        member_list = members.list_members(dataset_name)
        
        # Check if any members were found
        if not member_list:
            print(f"No members found in dataset '{dataset_name}'")
            print("(Dataset may be empty or may not be a partitioned dataset)")
            return []
        
        # Display header
        print(f"{'Member Name':<8} {'Modified':<20} {'Size':<8} {'User ID':<8}")
        print("-" * 70)
        
        # Iterate through and display each member
        for member in member_list:
            # Extract member attributes (some may not be available for all datasets)
            name = member.name if hasattr(member, 'name') else 'N/A'
            modified = str(member.modified) if hasattr(member, 'modified') else 'N/A'
            size = str(member.size) if hasattr(member, 'size') else 'N/A'
            user_id = member.user_id if hasattr(member, 'user_id') else 'N/A'
            
            # Print member information
            print(f"{name:<8} {modified:<20} {size:<8} {user_id:<8}")
        
        # Display summary
        print("-" * 70)
        print(f"Total members: {len(member_list)}")
        
        return member_list
        
    except Exception as e:
        print(f"\nError listing members: {e}", file=sys.stderr)
        print(f"Please verify that '{dataset_name}' exists and is a partitioned dataset.",
              file=sys.stderr)
        return []


def main():
    """
    Main function to handle command-line arguments and execute the listing.
    """
    # Check if dataset name was provided as command-line argument
    if len(sys.argv) < 2:
        print("Usage: python example_list_members.py <dataset_name>")
        print("\nExample:")
        print("  python example_list_members.py USER.SOURCE.LIB")
        sys.exit(1)
    
    # Get dataset name from command-line argument
    dataset_name = sys.argv[1].upper()  # Convert to uppercase (z/OS convention)
    
    # List the members
    member_list = list_dataset_members(dataset_name)
    
    # Exit with appropriate status code
    if member_list or member_list == []:  # Success even if empty
        sys.exit(0)
    else:
        sys.exit(1)


if __name__ == "__main__":
    main()

# Made with Bob
