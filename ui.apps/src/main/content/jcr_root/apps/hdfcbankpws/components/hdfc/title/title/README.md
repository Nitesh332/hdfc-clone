Title with AOS (v3)
====
Title with AOS component written in HTL, allowing to define a section heading as well as animation on scroll.

## Features

* In-place editing
* Automatic reading of the page title from the current page, if no title text is defined
* HTML element configuration (`h1` - `h6`)
* Linkable to content pages, external URLs or page anchors
* Styles
* Title/Text Animation 

### Use Object
The Title component uses the `com.adobe.cq.wcm.core.components.models.Title` & `com.hdfcbank.pws.core.models.CAConfigModel` Sling model as its Use-object.

### Component Policy Configuration Properties
The following configuration properties are used:

1. `./type` - defines the default HTML heading element type (`h1` - `h6`) this component will use for its rendering
2. `./linkDisabled` - defines whether or not the title link is disabled

### Edit Dialog Properties
The following properties are written to JCR for this Title component and are expected to be available as `Resource` properties:

1. `./jcr:title` - will store the text of the title to be rendered
2. `./type` - will store the HTML heading element type which will be used for rendering; if no value is defined, the component will fallback
to the value defined by the component's policy
3. `./linkURL` - will allow definition of a content page path, external URL or page anchor for linking the title.
4. `./id` - defines the component HTML ID attribute.
5. `./linkAccessibilityLabel` - defines an accessibility label for the the title's link.
6. `./linkTitleAttribute` - defines a title attribute for the the title's link.
7. `./aosEffect` - defines the animation effect when the component is scrolled
8. `./aosDuration` - specifies the duration of the animation when the component is scrolled
9. `./aosOffset` - determines the offset property for the animation when the component is scrolled
10. `./aosDelay` - specifies the delay for the animation when the component is scrolled
11. `./aosAnchor` - Anchor point for the animation
12. `./aosAnchorPlacement` - Placement of the anchor point

## Client Libraries
The component leverages `core.wcm.components.title.v2.editor` editor client library category that includes JavaScript
handling for dialog interaction. It is already included by its edit and design dialogs.

## BEM Description
```
BLOCK cmp-title
    ELEMENT cmp-title__text
    ELEMENT cmp-title__link
```

## AOS (Animation of Scroll)
For Reference use this link :
https://docs.google.com/document/d/1bq5q2ofyR832DByGcpSdtTRf3krU7o-cHHOchl058uw/edit?usp=sharing