# AEM Component: Loan Display Component

## Overview
This AEM component, named Loan Display Component, is designed to display various loan options with icons and descriptions. It fetches data dynamically using the `CAConfigModel`.

## Usage
To use this component in an AEM project, follow these steps:

1. Include the provided code snippet in your AEM project's component file.
2. Ensure that the `CAConfigModel` is properly configured and accessible in your AEM project.
3. The component expects data in a specific format from the `CAConfigModel`, where loans with icons and descriptions are organized under the `iconMulti` node.

## Component Structure
- `loan-wrap`: This div wraps the entire loan display component.
- `iconMulti`: This node in the `CAConfigModel` represents a collection of loan options with icons.
- `iconData`: Each child node of `iconMulti` contains information about a specific loan option, including its icon class, CSS class, and description.
- `loan-list`: Each loan option is represented as a clickable link with a CSS class derived from the `iconData`.
- `loan-box`: This div contains the icon and description of each loan option.
- `icon-loan`: This span element displays the loan icon based on the `iconData.iconClass`.
- `loan-description`: This h4 element displays the loan description fetched from `iconData.loandescription`.


## Dependencies
- AEM 6.x
- `CAConfigModel`

## Installation
1. [Step 1: Configure the `CAConfigModel` if not already done.]
2. [Step 2: Add the provided code snippet to your AEM project.]

## Acknowledgements
Special thanks to [CAConfigModel](link/to/caconfigmodel) for providing the dynamic loan data.

