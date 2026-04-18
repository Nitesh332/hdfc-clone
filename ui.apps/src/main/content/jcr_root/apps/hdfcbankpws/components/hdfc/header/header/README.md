# Header Component Configuration

## Overview
This README provides detailed documentation for understanding the XML configuration of the Header component in an Adobe Experience Manager (AEM) project. The XML defines various tabs, fields, and multifields for configuring different sections of the header, including the login section and data reference section.

## XML Structure

### 1. jcr:root
- **Attributes**:
  - `jcr:primaryType`: `nt:unstructured`
  - `jcr:title`: Title of the Header component.
  - `sling:resourceType`: `cq/gui/components/authoring/dialog`
  - `extraClientlibs`: `[hdfcbankpws.unicodeToggle]`
  - `helpPath`: `/mnt/overlay/wcm/core/content/sites/components/details.html/apps/hdfcbankpws/components/hdfc/header/header`
  - `title`: Title of the Header component.

   This element serves as the root of the configuration and defines attributes such as the primary type, resource type for the dialog, additional client libraries required, help path, and the title of the Header component.

### 2. content
- **Attributes**:
  - `jcr:primaryType`: `nt:unstructured`
  - `sling:resourceType`: `granite/ui/components/coral/foundation/container`

   The `content` node functions as a container for organizing content-related configurations within the Header component. It specifies the primary type and resource type for the container.

### 3. column
- **Attributes**:
  - `jcr:primaryType`: `nt:unstructured`
  - `sling:resourceType`: `granite/ui/components/coral/foundation/container`

   The `column` node defines columns within the Header component layout. It includes attributes specifying the primary type and resource type for the container.

### 4. tabs
- **Attributes**:
  - `jcr:primaryType`: `nt:unstructured`
  - `sling:resourceType`: `granite/ui/components/coral/foundation/tabs`
  - `maximized`: `{Boolean}true`

   The `tabs` node defines tabs within the Header component interface. It includes attributes for the primary type, resource type for the tab container, and a boolean flag (`maximized`) indicating whether the tab is maximized.

### 5. leftnavtab - Left Navigation Tab
- **Attributes**:
  - `jcr:primaryType`: `nt:unstructured`
  - `jcr:title`: Title of the Left Navigation Tab
  - `sling:resourceType`: `granite/ui/components/coral/foundation/container`

   The `leftnavtab` represents the tab specifically dedicated to configuring the left navigation section of the Header. It defines its own primary type, title, and resource type for the container.

#### - brandSection
- **Attributes**:
  - `jcr:primaryType`: `nt:unstructured`
  - `sling:resourceType`: `granite/ui/components/coral/foundation/well`

   Within the `leftnavtab`, the `brandSection` defines a well component used to organize fields related to the brand section of the Header.

##### - logo
   This field allows for uploading/selecting the brand logo. It includes attributes specific to configuring the file upload dialog for selecting the logo.

##### - logoalttext
   This field allows for entering alternative text for the brand logo. It includes attributes specific to configuring a text field.

##### - link
   This field allows for entering/selecting the link for redirection after clicking on the brand logo. It includes attributes specific to configuring the path browser for selecting the link.

##### - target
   This field allows for selecting whether the link opens in the same tab or a new tab. It includes attributes specific to configuring a select dropdown for choosing the target.

#### - dropdownSection
- **Attributes**:
  - `jcr:primaryType`: `nt:unstructured`
  - `sling:resourceType`: `granite/ui/components/coral/foundation/well`

   Within the `leftnavtab`, the `dropdownSection` defines a well component used to organize fields related to the dropdown section of the Header.

##### - rightNavMulti
   This multifield allows for configuring multiple dropdown links within the dropdown section. It includes nested elements for configuring each dropdown option.

##### Additional Elements
   Developers can further configure elements within the `dropdownSection` to customize the dropdown section, such as `linktext`, `link`, `target`, and `linkcheck`.

#### - fontSection
- **Attributes**:
  - `jcr:primaryType`: `nt:unstructured`
  - `sling:resourceType`: `granite/ui/components/coral/foundation/well`

   Within the `leftnavtab`, the `fontSection` defines a well component used to organize fields related to font variations in the Header.

##### - fontOptionMulti
   This multifield allows for configuring multiple font options within the font section. It includes nested elements for configuring each font option.

### 6. loginsection - Login Section
- **Attributes**:
  - `jcr:primaryType`: `nt:unstructured`
  - `jcr:title`: Title of the Login Section tab
  - `sling:resourceType`: `granite/ui/components/coral/foundation/container`

   The `loginsection` represents the tab specifically dedicated to configuring the login section of the Header. It defines its own primary type, title, and resource type for the container.

#### - loginSection
- **Attributes**:
  - `jcr:primaryType`: `nt:unstructured`
  - `sling:resourceType`: `granite/ui/components/coral/foundation/well`

   Within the `loginsection`, the `loginSection` defines a well component used to organize fields related to the login section of the Header.

##### - loginSectionMulti
   This multifield allows for configuring multiple login options within the login section. It includes nested elements for configuring each login option.

##### Additional Elements
   Developers can further configure elements within the `loginSection` to customize the login section, such as `logoLight`, `logoDark`, `primaryCtaText`, `primaryCtaLink`, etc.

### 7. datarefrence - Data Reference Section
- **Attributes**:
  - `jcr:primaryType`: `nt:unstructured`
  - `jcr:title`: Title of the Data Reference Section tab
  - `sling:resourceType`: `granite/ui/components/coral/foundation/container`

   The `datarefrence` tab provides placeholders for configuring elements related to data references within the Header component.

#### - headerrefrenceSection
- **Attributes**:
  - `jcr:primaryType`: `nt:unstructured`
  - `sling:resourceType`: `granite/ui/components/coral/foundation/well`

   Within the `datarefrence` tab, the `headerrefrenceSection` defines a well component used to organize fields related to the header fragment reference.

##### - dataRefrence
   This field allows for selecting the header fragment reference. It includes attributes specific to configuring the path browser for selecting the header fragment.

#### - languagerefrenceSection
- **Attributes**:
  - `jcr:primaryType`: `nt:unstructured`
  - `sling:resourceType`: `granite/ui/components/coral/foundation/well`

   Within the `datarefrence` tab, the `languagerefrenceSection` defines a well component used to organize fields related to the language fragment reference.

##### - dataRefrence
   This field allows for selecting the language fragment reference. It includes attributes specific to configuring the path browser for selecting the language fragment.

#### - notificationrefrenceSection
- **Attributes**:
  - `jcr:primaryType`: `nt:unstructured`
  - `sling:resourceType`: `granite/ui/components/coral/foundation/well`

   Within the `datarefrence` tab, the `notificationrefrenceSection` defines a well component used to organize fields related to the notification fragment reference.

##### - contentrefrence
   This field allows for selecting the notification fragment reference. It includes attributes specific to configuring the path browser for selecting the notification fragment.

## Usage
This XML configuration offers a comprehensive structure for setting up and customizing the Header component in an AEM project. Developers and content authors can leverage this configuration to tailor the Header component's functionality and appearance to suit specific project requirements.

For detailed usage instructions and examples, refer to the project documentation and relevant AEM development resources.
