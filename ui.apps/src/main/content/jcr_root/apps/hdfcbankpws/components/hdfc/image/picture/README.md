
Extended Image Component
====
The Extended Image component is a versatile image component written in HTL that renders an adaptive image with various features and options for customization.

## Features
* Native Lazy Loading: Enabled by default to improve page loading performance.
* Optimal Rendition: Automatically selects the best rendition for the client device.
* Image Metadata: Supports image title, description, accessibility text, and link.
* SVG Support: Allows the use of SVG images.
* Styles: Provides CSS styling for consistent appearance.
* Dynamic Media Integration: Supports Dynamic Media features, including Image Presets and Smart Crop.
* Multifield Support: Allows the addition of multiple source images and breakpoints.
* Animate On Scroll (AOS): Provides animation effects triggered by scrolling.
## Use Object
* The Image component uses the com.adobe.cq.wcm.core.components.models.Image and com.hdfcbank.pws.core.models.ExtendedImage Sling Models as its Use-object.

## Component Policy Configuration Properties
The following configuration properties are available:

- `./allowedRenditionWidths`: Defines the allowed renditions for the images.
- `./jpegQuality`: Sets the image quality for JPEGs.
- `./disableLazyLoading`: Disables native lazy loading of images.
- `./enableDmFeatures`: Enables Dynamic Media features.
- `./resizeWidth`: Defines a resize width for DAM assets.
- `./enableAssetDelivery`: Enables assets delivery through the Asset Delivery system.
- `./sizes`: Defines the sizes attribute for responsive image loading.
- `./imgClassname`: Defines the Classname for the image.

## Edit Dialog Properties
The following properties are available in the edit dialog:

- `./fileReference`: Stores a reference to the image file.
- `./alt`: Defines the value of the HTML alt attribute.
- `./altValueFromDAM`: Inherits HTML alt attribute from DAM metadata.
- `./imgURL`: Defines a URL for the image link.
- `./jcr:title`: Defines the value of the HTML title attribute or caption.
- `./displayPopupTitle`: Renders caption as pop-up if set to true.
- `./id`: Defines the component HTML ID attribute.
- `./dmPresetType`: Defines Dynamic Media image rendering type.
- `./imagePreset`: Defines the name for Dynamic Media Image Preset.
- `./smartCropRendition`: Defines Smart Crop image rendition.
- `./imageModifiers`: Defines additional Dynamic Media Image Serving commands.
- `./imageFromPageImage`: Inherits image from linked or current page.
- `./altValueFromPageImage`: Inherits HTML alt attribute from page image.
- `./disableLazyLoading`: Disables lazy loading of the image.
- `./sourceimagemf`: Multifield for adding multiple source images and breakpoints.

## AOS (Animate On Scroll) Properties
The following properties are available for configuring Animate On Scroll effects:

- `./aosEffect`: Specifies the scroll animation type.
- `./aosDuration`: Sets the animation duration.
- `./aosOffset`: Sets the animation offset.
- `./aosDelay`: Sets the animation delay.
- `./aosAnchor`: Sets the animation anchor value.
- `./aosAnchorPlacement`: Sets the animation anchor placement.

## Client Libraries
The component provides client libraries for CSS styling and dialog interaction.

## AOS (Animation of Scroll)
For Reference use this link :
https://docs.google.com/document/d/1bq5q2ofyR832DByGcpSdtTRf3krU7o-cHHOchl058uw/edit?usp=sharing