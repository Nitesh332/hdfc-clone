Extended CTA Button
====
Extended CTA Button component written in HTL.

## Features
* Extended button (v2) Component.
* Linkable to content pages, external URLs or page anchors.
* Style System support.
* Authorable text colour, font size, backgound color, etc.
* Content Animation support.

### Use Object
The Extended CTA Button component uses the `com.hdfcbank.pws.core.models.CAConfigModel` Sling model as its Use-object.

### Edit Dialog Properties
The following properties are written to JCR for the Extended CTA Button component and are expected to be available as `Resource` properties :

1. `./jcr:title` - defines the button text
2. `./link` - defines the button link
3. `./icon` - defines an icon identifier for rendering an icon
4. `./accessibilityLabel` - defines an accessibility label for the button
5. `./id` - defines the component HTML ID attribute
6. `./fontsize` - sets the size of the button text
7. `./enableNofollow` - Indicates that the link within the anchor tag must not be followed by the search engines
7. `./classname` - Apply the given class to the button or anchor tag
8. `./backgroundColor` - specifies the background color of the button
9. `./textColor` - determines the color of the button text
10. `./checkForIconCode` - utilized for conditionally rendering a Unicode text field
11. `./unicode` - specifies an icon identifier for displaying an icon on the button
12. `./hoverbgcolor` - sets the background color of the button on hover
13. `./hovertextcolor` - sets the text color of the button on hover
14. `./iconImg` - specifies an image to be displayed on the button
15. `./alt` - provides alternative text for the image on the button
16. `./aosEffect` - defines the animation effect when the component is scrolled
17. `./aosDuration` - specifies the duration of the animation when the component is scrolled
18. `./aosOffset` - determines the offset property for the animation when the component is scrolled
19. `./aosDelay` - specifies the delay for the animation when the component is scrolled

## BEM Description
```
BLOCK cmp-button
    ELEMENT cmp-button-cta
        - ELEMENT cmp-button-cta__text
            -- ELEMENT cmp-button-cta__icon
```

## AOS (Animation of Scroll)
For Reference use this link :
https://docs.google.com/document/d/1bq5q2ofyR832DByGcpSdtTRf3krU7o-cHHOchl058uw/edit?usp=sharing
