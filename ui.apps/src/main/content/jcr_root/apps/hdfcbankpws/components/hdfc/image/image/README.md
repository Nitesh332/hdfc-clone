## Image Component Dialog README
This README provides an overview of the XML structure and functionality of the Adobe Experience Manager (AEM) Image Component Dialog.

## Overview
The Image Component Dialog is used within Adobe Experience Manager (AEM) for configuring image components on web pages. It allows content authors to upload images, set alternative text for accessibility, configure lazy loading, add captions, provide image links, and more.

## XML Structure
The XML provided defines the structure of the Image Component Dialog. Here's a breakdown of its key components:

Tabs: The dialog is organized into tabs for different themes and settings.
- Light Theme: Configuration options for the light theme.
- Dark Theme: Configuration options for the dark theme.
- Metadata: Settings related to metadata and dynamic media.
- Common: General settings applicable to both themes.

Each theme tab contains configurations specific to its theme, such as file upload, alternative text, lazy loading options, etc. The - Metadata tab includes settings for dynamic media presets, image modifiers, captions, and links. The Common tab includes general settings like image size.

## Light Theme Tab:
- Page Image Thumbnail: This field allows users to select an image from the DAM (Digital Asset Manager) to be displayed as a thumbnail on the page.

- File Upload: Enables users to upload an image file. Mime types are restricted to common image formats.

- Alternative Text for Accessibility: Users can provide alternative text for visually impaired readers, describing the meaning or function of the image.

- Disable Lazy Loading: When checked, it preloads all images without using lazy loading, which can improve performance but increase initial load times.

## Dark Theme Tab:
- Page Image Thumbnail: Similar to the light theme, this field allows users to select an image from DAM for the dark theme.

- File Upload: Allows users to upload an image file for the dark theme.

- Alternative Text for Accessibility: Similar to the light theme, users can provide alternative text for the dark theme image.

- Disable Lazy Loading: A checkbox to disable lazy loading specifically for the dark theme image.

## Metadata Tab:
Dynamic Media Group: Contains settings related to dynamic media features.


- Caption: Users can provide additional information about the image.
- Get Caption from DAM: When checked, populates the image's caption with the value of the dc:title metadata in DAM.
- Display Caption as Pop-up: When checked, displays the caption as a pop-up when hovering over the image.
- Link Group: Settings for image links.

- Link: Allows users to specify a link for redirection of the image.
- Open Link in New Tab: If checked, the link will be opened in a new browser tab.
- Enable No Follow: Indicates that the link within the anchor tag must not be followed by search engines.

## Common Tab:
- Size: Allows users to specify the width and height of the image in pixels.

- ID: Users can specify an HTML ID attribute to apply to the component.

These fields provide a comprehensive set of options for configuring images within AEM, covering aspects such as accessibility, lazy loading, dynamic media, captions, links, and image dimensions.



## AOS (Animation of Scroll)
For Reference use this link :
https://docs.google.com/document/d/1bq5q2ofyR832DByGcpSdtTRf3krU7o-cHHOchl058uw/edit?usp=sharing


