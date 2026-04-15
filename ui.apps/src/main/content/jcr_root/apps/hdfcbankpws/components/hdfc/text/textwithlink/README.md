Extended Text
====
Extended Text component written in HTL that provides a section of rich text, text colour, background colour & Animation on scroll effect.

## Features

* In-place editing
* Rich text editor
* Styles
* Text colour & background colour 
* Text Animation 

### Use Object
The Title component uses the `com.adobe.cq.wcm.core.components.models.Text` & `com.hdfcbank.pws.core.models.CAConfigModel` Sling model as its Use-object. 

### Edit Dialog Properties
The current implementation reads the following resource properties:

1. `./text` - the actual text to be rendered
2. `./textIsRich` - flag determining if the rendered text is rich or not, useful for applying the correct HTL display context
3. `./id` - defines the component HTML ID attribute
4. `./textColor` - determines the color of the text
5. `./backgroundColor` - specifies the background color of the text
6. `./displayProp` - represents the display property of the text
7. `./aosEffect` - defines the animation effect when the component is scrolled
8. `./aosDuration` - specifies the duration of the animation when the component is scrolled
9. `./aosOffset` - determines the offset property for the animation when the component is scrolled
10. `./aosDelay` - specifies the delay for the animation when the component is scrolled
11. `./aosAnchor` - Anchor point for the animation
12. `./aosAnchorPlacement` - Placement of the anchor point


## Client Libraries
The component leverages `hdfcbankpws.extendedtext` editor client library category that includes CSS & JavaScript
handling for dialog interaction. It is already included by its edit and design dialogs.

## BEM Description
```
BLOCK cmp-text
    ELEMENT cmp-extended-text
        - ELEMENT cmp-extended-text__paragraph
```

## AOS (Animation of Scroll)
For Reference use this link :
https://docs.google.com/document/d/1bq5q2ofyR832DByGcpSdtTRf3krU7o-cHHOchl058uw/edit?usp=sharing