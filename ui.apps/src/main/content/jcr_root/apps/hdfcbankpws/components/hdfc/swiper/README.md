# Swiper Slider (v1)

Swiper Slider component written in HTL.

## Features

- Configurable layout type.
- Configurable background image and background color:
  - Background images and colors can be enabled through policy configuration.
  - Color swatches for background color can be defined through policy configuration.
  - Background color can be restricted to only allow swatches through policy configuration.
- Configurable HTML ID attribute.
- Allowed components can be configured through policy configuration.
- Style System support.

### Use Object

The Swiper Slider component uses the `com.hdfcbank.pws.core.models.SwiperModel` Sling model as its Use-object.


### Component Policy Configuration Properties

It is also possible to define the allowed components for the Container.

### Edit Dialog Properties

The following properties are written to JCR for this Slick slider component :

I **Add Component**
-- Helps to add the specific allowed components

II **Settings**
-- Allows to Modify the Behavioural Changes of Slick slider component

1.  Adaptive Height --> Enables adaptive height for single slide horizontal carousels.
2.  Speed --> Slide/Fade animation speed.
3.  Autoplay Speed --> Automatic transitions are previewed with the 'View as Published' page action.
4. Swiper Container Class --> Enter class name to initialise the slider.
5. Direction --> Can be 'horizontal' or 'vertical' (for vertical slider).
6. Slides PerView --> Number of slides per view (slides visible at the same time on slider's container).
7. Space Between --> Distance between slides in px.
8. Delay --> Automatic transitions are previewed with the 'View as Published' page action.
9. Speed --> Duration of transition between slides (in ms).
10. Centered Slides --> Enables centered slide to keep cards in center.
11. Infinite --> Enables infinite to duplicate last and first items to get loop illusion.
12. Disable On Interaction --> Set to false and autoplay will not be disabled after user interactions (swipes), it will be restarted every time after interaction.
13. Pause On Mouse Enter --> Enables autoplay in reverse direction
14. Stop OnLast Slide --> Enable this parameter and autoplay will be stopped when it reaches last slide (has no effect in loop mode).
15. Wait For Transition --> When enabled autoplay will wait for wrapper transition to continue. Can be disabled in case of using Virtual Translate when your slider may not have transition.


III **Navigation**
-- Allows to Modify the navigation settings i.e., prev/next arrows and dots.
---Dropdown navigation
    1. Mousewheel Controls:
      a. Force to axis --> Set to true to force mousewheel swipes to axis. So in horizontal mode mousewheel will work only with horizontal mousewheel scrolling, and only with vertical scrolling in vertical mode.
      b. Check for slide shadows --> Check for Outside Indicator.
      c. Offsets --> Main shadow offset in px.
      d. Shadow Scale --> shadow scale in px.

    2. Hash Navigation:
      a. Replace State --> Works in addition to hashnav to replace current url state with the new one instead of adding it to history.
      b. Slide shadow --> Set to true to enable also navigation through slides (when hashnav is enabled) by browser history or by setting directly hash on document location.

    3. History Navigation:
      a. Enabled --> Enables History plugins.
      b. Keep Query --> Keep query parameters when changing browser url.
      c. Key: Url key for slides.
      d. Replace state --> Works in addition to hashnav or history to replace current url state with the new one instead of adding it to history
      e. Root --> Swiper page root, useful to specify when you use Swiper history mode not on root website page.

     4. Controller:
      a. Control -->  Pass here another Swiper instance or array with Swiper instances that should be controlled by this Swiper. Also accepts string with CSS selector of Swiper element, or HTMLElement of Swiper element.
      b. Inverse --> Set to true and controlling will be in inverse direction.
      c. Offsets --> Main shadow offset in px.
      d. Shadow Scale --> shadow scale in px.
    5. Prev Arrow --> Allows you to select a node or customize the HTML for the Previous arrow.
    6. Next Arrow --> Allows you to select a node or customize the HTML for the Next arrow.   

  ---Effects:
    1. Cube Effect:
      a. Shadows --> Enables main slider shadow.
      b. Slide Shadows --> Check for Outside Indicator.
      c. Offsets --> Main shadow offset in px.
      d. Shadow Scale --> shadow scale in px.

    2. Card Effect:
      a. Rotate : Enables card rotation.
      b. Slide Shadows --> Check for Outside Indicator.
      c. Offsets --> Offset distance per slide (in px).
      d. Rotate Angle: Rotate angle per slide (in degrees).

    3. Creative Effect:
      a. Next --> Check for next slide transformation.
      b. Previous --> Check for previous slide transformation.
      c. Custom transforms required 3D transforms --> Enable this parameter if your custom transforms require 3D transformations (translateZ, rotateX, rotateY ).
      d. Splits shadow opacity per slide --> Splits shadow opacity per slide based on limitProgress (only if transformation     shadows enabled). E.g. setting limitProgress: 2 and enabling shadowPerProgress, will set shadow opacity to 0.5 and 1 on   two slides next to active. With this parameter disabled, all slides beside active will have shadow with 1 opacity.
      e. Limit progress/offset to amount of side slides --> Limit progress/offset to amount of side slides. If 1, then slides all slides after prev/next will have same state. If 2, then all slides after 2nd before/after active will have same state, etc.
      f. Multiply slides transformations --> Allows to multiply slides transformations and opacity.

    4. Flip Effect:
      a. Check for Limit Rotation --> Limit edge slides rotation.
      b. Check for slide Shadows --> Check for Outside Indicator.

    5. Fade Effect: 
      a. Check for Slide Shadow --> Check for Outside Indicator.

    6. Accessibility:
      a. Label --> Value of an aria-label attribute for the carousel, which describes the carousel content.
      b. Previous --> Value of an aria-label attribute for the carousel navigation's previous button label.
      c. Next --> Value of an aria-label attribute for the carousel navigation's next button label.
      d. Play --> Value of an aria-label attribute for the carousel navigation's play button label.
      e. Pause --> Value of an aria-label attribute for the carousel navigation's pause button label.
      f. Tablist --> Value of an aria-label attribute for the carousel navigation's list of items label.
      e. Sets carousel item's aria label to its title --> If checked, automatically sets carousel items title to its aria-label description.

    NOTE: If checkbox is checked for mobile than it will have same provision as desktop

IV **Responsive**
-- Allows you to change the settings according to the responsive breakpoints.
-- It consists of multifield which takes breakpoints as well as their settings
Note: It should be in descending order.


