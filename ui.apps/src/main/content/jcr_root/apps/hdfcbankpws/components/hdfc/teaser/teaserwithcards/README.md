Teaser With Cards
====
Teaser component written in HTL, allowing definition of an image, title, rich text description and actions/links.
Teaser variations can include some or all of these elements.

## Features
- Combines image, title, rich text description and actions/links.
- Allows disabling of teaser elements through policy configuration.
- Allows control over whether title and description should be inherited from a linked page.

### Use Object

This Teaser component uses the `com.hdfcbank.pws.core.models.CAConfigModel` Sling model as its Use-object.

### Extending the Teaser Component
When extending the Teaser component by using `sling:resourceSuperType`, developers need to define the `imageDelegate` property for
the proxy component and point it to the designated Image component.
For example:
```
imageDelegate="hdfcbankpws/components/hdfc/image/picture"
```
### Edit Dialog Properties

##  Actions Section
The Actions section of the dialog allows content authors to configure multiple call-to-action buttons for the teaser component. Each call-to-action button can have its own text, link, target behavior, and styling options.
# Call-to-actions Multifield
- The main container for configuring multiple call-to-action buttons. Content authors can add, remove, and rearrange individual call-to-action fields within this section.
# Call-to-action Fieldset
- Each call-to-action fieldset represents a single button configuration and includes the following options:
- Text: The text displayed on the button.
- Link: The destination URL the button will redirect to.
- Target: Specifies whether the link should open in a new browser tab.
- Enable No Follow: Indicates whether search engines should follow the link.
- Text Size: The font size of the button text.
- Text Color: The color of the button text.
- Background Color: The background color of the button.
- Border Color: The color of the button border.
- Icon Unicode: Optionally, an icon Unicode can be provided to add an icon to the button.
- Background Color on Hover: The background color of the button on hover.
- Hover Text Color: The text color of the button on hover.
- Classname: Additional CSS class name for the button.
# Action Class Container
- The Action Class Container field provides a selection of predefined class names for styling the container of call-to-action buttons. Content authors can choose between the following options:
    - btn-wrap
    - banner-btn

## Text Section
- Pretitle: A short text snippet that appears above the main title of the teaser.
- Title: The main headline or title for the teaser component.
- Default Type/Size: Select the default type or size for the title from options H1 to H6.
# Image:
- Image Upload: Upload an image file to accompany the teaser content.
- Alt Text: Alternative text for the image.
- Image Title: Title attribute for the image.
- Disable Lazy Loading: Option to disable lazy loading for the image.
# Size:
- Width: Width of the image.
- Height: Height of the image.
# Description
- A descriptive text or subheadline to complement the teaser content. T
- The description field includes a rich text editor, which provides various formatting options such as bold, italic, underline, alignment, lists, links, and more.
- Here Are Below Features Which can be used
    - Format: Allows formatting options such as bold, italic, and underline.
    - Justify: Enables alignment options like left, center, right, and justify.
    - Lists: Provides options for unordered (bulleted) and ordered (numbered) lists.
    - Paraformat: Allows setting paragraph styles such as headings (H1-H6) and paragraph alignment.
    - Links: Enables adding and modifying hyperlinks.
    - Image: Allows inserting and modifying images within the text.
    - Find/Replace: Provides functionality to find and replace specific text within the editor.
    - Subscript/Superscript: Enables formatting text as subscript or superscript.
    - Spellcheck: Checks the spelling of the text within the editor.
    - Special Characters: Provides access to special characters like copyright, trademark, etc.
    - Styles: Allows applying custom styles to text elements.
    - Table: Provides options for creating and formatting tables within the text.
# HTML ID
- HTML ID attribute to apply to the component.
## Asset
1. Source Image Field: Allows authors to upload the main image and configure its properties.
    - Media Query: Defines the condition for rendering the image based on screen width.
    - Breakpoint: Specifies the breakpoints where the image will change.
        ### NOTE. Please suffix breakpoint with (px).
    - URL: Defines the URL(s) for the image In case you want to author two images.
        ### NOTE. Please Provide Path seperated by comma (,) and space.
2. Alternative Text: Allows authors to provide alternative text for accessibility purposes.
3. Lazy Loading: Allows authors to enable/disable lazy loading for the image.
4. Title for Image: Allows authors to specify a title for the image.
5. Custom Width/Height: Allows authors to set custom width and height for the image.
### The Second Image Provision will only be available when (Check if you want to provide an second Image) is checked with similar settings.
6. Second Image: Allows authors to provide a second image with similar configuration options as the main image.


## Available Card Variants
- The following card variants are available for selection:
- Default: Standard card layout.
- Even Size Card: Cards with evenly distributed sizes.
- Uneven Size Card: Cards with uneven sizes.
- Card With Icon: Cards with an icon displayed.
- Card With Image: Cards with an image displayed.
##  Configuration Options:

# Even Size Card
- Card Number: Text to be displayed on the card number.
- Card Title: Text to be displayed on the card description.
- Card Count Format: Format for displaying the card count.
- Clip Text - If the Text is Longer than expected then use this. if checked the text will represented as clipped Text
# Uneven Size Card
- Card Number: Text to be displayed on the card number.
- Card Title: Text to be displayed on the card description.
- Card Symbol: Symbol to be displayed on the card.
- Clip Text - If the Text is Longer than expected then use this. if checked the text will represented as clipped Text
# Card With Icon
- Title: Title of the card.
- Icon Class: Class name of the icon to be displayed on the card.
- Link - Makes the Card Redirectable to Specified Path
- Target - If Checked Will Open in New Tab Otherwise will open in same tab
- Enable No Follow - indicates that the link within the anchor tag must not be followed by the search engines. 
# Card With Image
- Title: Title of the card.
- Light Theme Image: Image to be displayed in light theme.
- Dark Theme Image: Image to be displayed in light theme.
- Alternative text for accessibility (Light/Dark): Alternative text for accessibility for the light and dark theme images.
- Width/Height: Dimensions of the image. To set the Height and Width of the Image
- Disable lazy loading: Option to disable lazy loading for the image.
- Link - Makes the Card Redirectable to Specified Path
- Target - If Checked Will Open in New Tab Otherwise will open in same tab
- Enable No Follow - indicates that the link within the anchor tag must not be followed by the search engines. 

## Notes
- Certain fields may be required based on the selected card variant.
- Some options are only applicable to specific card variants and may be hidden unless selected.

## BEM Description
```
BLOCK cmp-teaser
    ELEMENt cmp-teaser__link
    ELEMENT cmp-teaser__image
    ELEMENT cmp-teaser__content
    ELEMENT cmp_teaser__image_desc
    ELEMENT cmp-teaser__pretitle
    ELEMENT cmp-teaser__title
    ELEMENT cmp-teaser__title-link
    ELEMENT cmp-teaser__description
    ELEMENT cmp-teaser__action-container
    ELEMENT cmp-teaser__action-link
    ELEMENT span
```
## AOS (Animation of Scroll)
For Reference use this link :
https://docs.google.com/document/d/1bq5q2ofyR832DByGcpSdtTRf3krU7o-cHHOchl058uw/edit?usp=sharing