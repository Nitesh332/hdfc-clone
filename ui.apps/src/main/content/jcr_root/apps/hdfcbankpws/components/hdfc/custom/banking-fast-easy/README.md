# Fast and Easy Banking Component

This component is designed to showcase fast and easy banking options with dynamic content.

## Description

The Fast and Easy Banking component is a part of the AEM (Adobe Experience Manager) system. It is designed to provide users with a visually appealing and interactive way to explore banking options. The component consists of two main sections: a left block containing dynamic images related to banking options, and a right block containing descriptive content and interactive elements such as buttons and links.

## Usage

To use this component in your AEM project, follow these steps:

1. **Component Installation**: Ensure that the component code is properly installed in your AEM project. You can integrate it into your project either manually or through a package installation.

2. **Component Inclusion**: Once the component is installed, you can include it in your AEM pages by dragging and dropping it from the component browser to the desired location on the page.

3. **Content Configuration**: Customize the content of the component by editing the associated AEM content nodes. You can add or remove banking options, update text content, and configure interactive elements such as buttons and links.

4. **Styling**: Customize the component's appearance and layout by applying CSS styles to the component's classes and IDs. This can be done either directly through AEM's style system or by linking external CSS files.


## Component Structure

- **HTML Structure**: The component is structured using HTML5 elements with dynamic content populated using AEM's Sightly templating language.

- **CSS Styling**: The component's styling is defined using CSS classes and IDs, allowing for easy customization and integration into different AEM projects.

- **JavaScript Interactivity**: The component includes JavaScript attributes for interactive animations and dynamic content loading using the AOS (Animate On Scroll) library.

### Edit Dialog Properties
The following properties are written to JCR for the Extended CTA Button component and are expected to be available as `Resource` properties :

- `description`: Main heading for the section as well as Subheading or additional text for the section in rte.
- `otherBtnLink`: Link for "Other Tabs" button.
- `otherBtnText`: Text for "Other Tabs" button.
- `otherTarget`: A checkbox to open URL in a new tab.

## Properties
The component utilizes the following properties related to `bankingOptions`:

- `bankingTab`: Text displayed on the banking tabs button.
- `targetToContent`: ID or selector of the content targeted by the button.
- `colorBadge`: CSS class indicating the color scheme of the badge.
- `activebadge`: A boolean indicating whether the badge should have "activeBadge" class (`true`) or not (`false`).

- `bankingId`: Unique identifier for the banking button tab.
- `hideClass`: A boolean indicating whether the banking tab should be hidden (`true`) or visible (`false`).


There is conditional blocks `mobileAnimation` for displaying mobile phone animation using dropdown:

- `checkforlottie`: a dropdown for specifying whether a Lottie player should be included.
- `checkForGif`: a drowdown option for specifying whether a GIF should be added.

When `checkForGif` is selected, the following GIF properties are used:
- `mobileGif`: The URL or path to the mobile GIF associated with the banking tab option.
- `gifAlt`:Alternative text for the image associated with the banking tab.
- `gifFileReference`: Source path for app GIF images.

When `checkforlottie` is selected, the following Lottie Player properties are used:
- `lottiePlayerSrc`: Source path for the Lottie animation file.
- `background`: Background color for the Lottie animation. By defualt - Transparent
- `speed`: Animation speed for the Lottie animation.
- `direction`: Direction of the Lottie animation. By defualt - forward
- `mode`: Mode of the Lottie animation (normal or bounce). By defualt normal, when checked - bounce
- `loop`: Loop behavior for the Lottie animation. By defualt - False
- `autoplay`: Autoplay behavior for the Lottie animation. By defualt - False


The component utilizes the following properties related to `bankingActions`:

- `contentId`: Unique identifier for the content tab block.
- `hideContent`: A boolean indicating whether the content block should be hidden (`true`) or visible (`false`).
- `description`: Description text for the content block.

Additionally, within the `bankingActions` section, there are conditional blocks `toggleBlocks` for displaying additional content using dropdown:

- `toggleAppBlock`: A dropdown indicating whether the app block should be displayed or hidden . This block typically contains links to app stores.
- `toggleBaankingCard`: A dropdown indicating whether the banking card block should be displayed or hidden. This block typically contains banking card information.

When the `toggleAppBlock` section is selected, the following properties are used:

- `appStoreRedirection`: The URL to redirect to when the user clicks on the app link.
- `gifFileReference`: The URL or path to the image representing the app.
- `appsAlt`: The alternative text for the app image.
- `appsTarget`: A checkbox to open URL in a new tab.

Within the `toggleBankingCard` section when checked, the following properties are used:

- `iconClassname`: The CSS class name for the icon associated with the banking card.
- `cardTitle`: The title or name of the banking card.
- `cardContent`: The content or description associated with the banking card.


## Dependencies

- **Adobe Experience Manager (AEM)**: This component is designed specifically for AEM and relies on AEM's functionality for content management and dynamic content rendering.

- **AOS Library**: The component utilizes the AOS (Animate On Scroll) library for smooth animations and dynamic content loading based on scroll events.

- **Lottie JS Library**: The component utilizes the Lottie JS library.

## BEM Description
```
BLOCK banking-fast-easy
    ELEMENT fast-easy
        - ELEMENT fast-easy-wrap
            -- ELEMENT left-block
                --- ELEMENT mob-img-wrap
        - ELEMENT right-block
            -- ELEMENT heading
            -- ELEMENT subheading
            -- ELEMENT badge-wrap
            -- ELEMENT badge-wrap
                --- BUTTON bfebadge
                --- ELEMENT badgeBtn
            -- ELEMENT fe-block-content
                --- ELEMENT desc
                --- ELEMENT app-block
                    ---- ELEMENT app-wrap
                    ---- ELEMENT baning-card-wrap
            
```

* **Documentation**: [https://docs.google.com/document/d/1n4in5INBdEQySw4DM6en2i3-Jnk2yFt1jVU89uzBxnc/edit#heading=h.i64y8npngcg9](https://docs.google.com/document/d/1n4in5INBdEQySw4DM6en2i3-Jnk2yFt1jVU89uzBxnc/edit#heading=h.i64y8npngcg9)

